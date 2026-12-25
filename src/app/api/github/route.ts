import { NextResponse } from "next/server";
import { VERIFIED_GITHUB_SNAPSHOT } from "@/data/githubSnapshot";
import type { GitHubLivePayload, GitHubLiveRepoStats } from "@/types/portfolio";

export const dynamic = "force-static";
export const revalidate = 900;

const GITHUB_USERNAME = "AtiaAbk";
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes server-side memory cache

let cachedPayload: GitHubLivePayload | null = null;
let cachedTimestamp = 0;

function buildHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "AtiaSanjida-Portfolio-App",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  // Optional server-only token; NEVER exposed to client responses
  const token = process.env.GITHUB_TOKEN;
  if (token && token.trim().length > 0) {
    headers.Authorization = `Bearer ${token.trim()}`;
  }
  return headers;
}

export async function GET() {
  const now = Date.now();
  if (cachedPayload && now - cachedTimestamp < CACHE_TTL_MS) {
    return NextResponse.json(cachedPayload, {
      headers: {
        "Cache-Control": "public, s-maxage=900, stale-while-revalidate=3600",
        "X-Portfolio-Cache": "HIT",
      },
    });
  }

  try {
    const headers = buildHeaders();
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
        headers,
        next: { revalidate: 900 },
      }),
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`, {
        headers,
        next: { revalidate: 900 },
      }),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      // Rate limit (403/429) or transient network issue -> return verified snapshot gracefully
      return NextResponse.json(cachedPayload ?? VERIFIED_GITHUB_SNAPSHOT, {
        headers: {
          "Cache-Control": "public, s-maxage=300, stale-while-revalidate=1800",
          "X-Portfolio-Cache": "FALLBACK",
        },
      });
    }

    const userJson = await userRes.json();
    const reposJson = (await reposRes.json()) as GitHubLiveRepoStats[];

    const repoMap: Record<string, GitHubLiveRepoStats> = {
      ...VERIFIED_GITHUB_SNAPSHOT.repos,
    };

    for (const r of reposJson) {
      if (!r || !r.name) continue;
      repoMap[r.name] = {
        name: r.name,
        full_name: r.full_name,
        description: r.description,
        html_url: r.html_url,
        homepage: r.homepage,
        stargazers_count: r.stargazers_count ?? 0,
        forks_count: r.forks_count ?? 0,
        language: r.language,
        updated_at: r.updated_at,
        pushed_at: r.pushed_at,
        topics: r.topics ?? [],
      };
    }

    // Fetch live public contribution count (no token required) as baseline enrichment
    let totalContributions = VERIFIED_GITHUB_SNAPSHOT.profile.totalContributions;
    let totalCommits = VERIFIED_GITHUB_SNAPSHOT.profile.totalCommits;
    let totalPullRequests = VERIFIED_GITHUB_SNAPSHOT.profile.totalPullRequests;

    try {
      const cRes = await fetch(
        `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`,
        { next: { revalidate: 900 } }
      );
      if (cRes.ok) {
        const cJson = (await cRes.json()) as { total?: { lastYear?: number } };
        if (typeof cJson?.total?.lastYear === "number") {
          totalContributions = Math.max(cJson.total.lastYear, totalContributions);
        }
      }
    } catch {
      // Keep verified baseline contribution count
    }

    if (process.env.GITHUB_TOKEN) {
      try {
        const gqlRes = await fetch("https://api.github.com/graphql", {
          method: "POST",
          headers: {
            ...headers,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            query: `query($login: String!) {
              user(login: $login) {
                contributionsCollection {
                  totalCommitContributions
                  totalPullRequestContributions
                  contributionCalendar { totalContributions }
                }
              }
            }`,
            variables: { login: GITHUB_USERNAME },
          }),
        });
        if (gqlRes.ok) {
          const gqlData = await gqlRes.json();
          const cc = gqlData?.data?.user?.contributionsCollection;
          if (cc) {
            totalCommits = cc.totalCommitContributions ?? totalCommits;
            totalPullRequests = cc.totalPullRequestContributions ?? totalPullRequests;
            totalContributions = cc.contributionCalendar?.totalContributions ?? totalContributions;
          }
        }
      } catch {
        // Keep verified baseline contribution totals if GraphQL fails
      }
    }

    const livePayload: GitHubLivePayload = {
      source: "github-live-api",
      fetchedAt: new Date().toISOString(),
      profile: {
        login: userJson.login ?? VERIFIED_GITHUB_SNAPSHOT.profile.login,
        html_url: userJson.html_url ?? VERIFIED_GITHUB_SNAPSHOT.profile.html_url,
        avatar_url: userJson.avatar_url ?? VERIFIED_GITHUB_SNAPSHOT.profile.avatar_url,
        bio: userJson.bio ?? VERIFIED_GITHUB_SNAPSHOT.profile.bio,
        public_repos:
          typeof userJson.public_repos === "number"
            ? Math.max(userJson.public_repos, VERIFIED_GITHUB_SNAPSHOT.profile.public_repos)
            : VERIFIED_GITHUB_SNAPSHOT.profile.public_repos,
        followers: userJson.followers ?? VERIFIED_GITHUB_SNAPSHOT.profile.followers,
        following: userJson.following ?? VERIFIED_GITHUB_SNAPSHOT.profile.following,
        totalContributions,
        totalCommits,
        totalPullRequests,
      },
      languageTotals: VERIFIED_GITHUB_SNAPSHOT.languageTotals,
      repos: repoMap,
    };

    cachedPayload = livePayload;
    cachedTimestamp = now;

    return NextResponse.json(livePayload, {
      headers: {
        "Cache-Control": "public, s-maxage=900, stale-while-revalidate=3600",
        "X-Portfolio-Cache": "MISS",
      },
    });
  } catch {
    return NextResponse.json(cachedPayload ?? VERIFIED_GITHUB_SNAPSHOT, {
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=1800",
        "X-Portfolio-Cache": "ERROR-FALLBACK",
      },
    });
  }
}
