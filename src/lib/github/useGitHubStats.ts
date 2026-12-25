"use client";

import { useCallback, useEffect, useState } from "react";
import { VERIFIED_GITHUB_SNAPSHOT } from "@/data/githubSnapshot";
import type { GitHubLivePayload, GitHubLiveRepoStats } from "@/types/portfolio";

const CLIENT_CACHE_KEY = "atia_portfolio_github_v2";
const CLIENT_CACHE_TTL_MS = 15 * 60 * 1000;
const GITHUB_USERNAME = "AtiaAbk";
const CONTRIBUTIONS_API = `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`;

const LANG_COLORS: Record<string, string> = {
  Python: "#3572A5",
  Java: "#B07219",
  TypeScript: "#3178C6",
  JavaScript: "#F1E05A",
  "Jupyter Notebook": "#DA5B0B",
  "C++": "#F34B7D",
  C: "#555555",
  HTML: "#E34C26",
  CSS: "#563D7C",
  Shell: "#89E051",
  PHP: "#4F5D95",
};

function computeLanguageTotals(repos: GitHubLiveRepoStats[]) {
  const counts: Record<string, number> = {};
  let total = 0;
  for (const r of repos) {
    if (!r || !r.language) continue;
    counts[r.language] = (counts[r.language] ?? 0) + 1;
    total += 1;
  }
  if (total === 0) return VERIFIED_GITHUB_SNAPSHOT.languageTotals;
  const sorted = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);
  const topSum = sorted.reduce((acc, [, c]) => acc + c, 0);
  return sorted.map(([language, count]) => ({
    language,
    bytes: count,
    percentage: Number(((count / topSum) * 100).toFixed(1)),
    color: LANG_COLORS[language] ?? "#b5b9bb",
  }));
}

export function useGitHubStats() {
  const [data, setData] = useState<GitHubLivePayload>(VERIFIED_GITHUB_SNAPSHOT);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchLive = useCallback(async (bypassCache: boolean) => {
    if (!bypassCache) {
      try {
        const cachedRaw = window.localStorage.getItem(CLIENT_CACHE_KEY);
        if (cachedRaw) {
          const parsed = JSON.parse(cachedRaw) as {
            ts: number;
            payload: GitHubLivePayload;
          };
          if (
            parsed?.payload?.source === "github-live-api" &&
            Date.now() - parsed.ts < CLIENT_CACHE_TTL_MS
          ) {
            setData(parsed.payload);
            setLoading(false);
            return;
          }
        }
      } catch {
        // Ignore storage read errors
      }
    }

    setLoading(true);
    let liveContributions = VERIFIED_GITHUB_SNAPSHOT.profile.totalContributions;
    let contribLiveOk = false;

    // 1. Always try unauthenticated public Contributions API (no GitHub rate limit)
    try {
      const cRes = await fetch(CONTRIBUTIONS_API, { cache: "no-store" });
      if (cRes.ok) {
        const cJson = (await cRes.json()) as {
          total?: { lastYear?: number };
        };
        const lastYear = cJson?.total?.lastYear;
        if (typeof lastYear === "number" && lastYear > 0) {
          liveContributions = Math.max(lastYear, liveContributions);
          contribLiveOk = true;
        }
      }
    } catch {
      // Continue with fallback baseline
    }

    // 2. Try server-side /api/github only if it returns a fresh live payload
    try {
      const res = await fetch("/api/github", { cache: "no-store" });
      if (res.ok) {
        const json = (await res.json()) as GitHubLivePayload;
        const ageMs = Date.now() - new Date(json?.fetchedAt || 0).getTime();
        if (
          json?.source === "github-live-api" &&
          json?.profile &&
          ageMs < CLIENT_CACHE_TTL_MS
        ) {
          const merged: GitHubLivePayload = {
            ...json,
            profile: {
              ...json.profile,
              totalContributions: Math.max(
                json.profile.totalContributions ?? 0,
                liveContributions
              ),
              totalCommits: Math.max(
                json.profile.totalCommits ?? 0,
                VERIFIED_GITHUB_SNAPSHOT.profile.totalCommits
              ),
              totalPullRequests: Math.max(
                json.profile.totalPullRequests ?? 0,
                VERIFIED_GITHUB_SNAPSHOT.profile.totalPullRequests
              ),
            },
          };
          setData(merged);
          setLoading(false);
          try {
            window.localStorage.setItem(
              CLIENT_CACHE_KEY,
              JSON.stringify({ ts: Date.now(), payload: merged })
            );
          } catch {
            // Ignore quota errors
          }
          return;
        }
      }
    } catch {
      // Static-only hosting fallback continues below
    }

    // 3. Direct browser fetch from public GitHub REST API
    try {
      const [uRes, rRes] = await Promise.all([
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
          cache: "no-store",
        }),
        fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=pushed`,
          { cache: "no-store" }
        ),
      ]);

      if (uRes.ok && rRes.ok) {
        const uJson = await uRes.json();
        const rJson = (await rRes.json()) as GitHubLiveRepoStats[];
        const reposMap: Record<string, GitHubLiveRepoStats> = {
          ...VERIFIED_GITHUB_SNAPSHOT.repos,
        };
        for (const repo of rJson) {
          if (repo?.name) {
            reposMap[repo.name] = repo;
          }
        }
        const payload: GitHubLivePayload = {
          source: "github-live-api",
          fetchedAt: new Date().toISOString(),
          profile: {
            ...VERIFIED_GITHUB_SNAPSHOT.profile,
            public_repos: Math.max(
              uJson.public_repos ?? 0,
              VERIFIED_GITHUB_SNAPSHOT.profile.public_repos
            ),
            followers:
              uJson.followers ?? VERIFIED_GITHUB_SNAPSHOT.profile.followers,
            following:
              uJson.following ?? VERIFIED_GITHUB_SNAPSHOT.profile.following,
            bio: uJson.bio ?? VERIFIED_GITHUB_SNAPSHOT.profile.bio,
            totalContributions: liveContributions,
          },
          languageTotals:
            rJson.length > 0
              ? computeLanguageTotals(rJson)
              : VERIFIED_GITHUB_SNAPSHOT.languageTotals,
          repos: reposMap,
        };
        setData(payload);
        try {
          window.localStorage.setItem(
            CLIENT_CACHE_KEY,
            JSON.stringify({ ts: Date.now(), payload })
          );
        } catch {
          // Ignore quota errors
        }
        setLoading(false);
        return;
      }
    } catch {
      // Fall through cleanly
    }

    // 4. If GitHub REST hit unauthenticated rate limit (403) but Contributions API succeeded,
    //    still show the fresh live contributions count & mark live connection
    if (contribLiveOk) {
      setData({
        ...VERIFIED_GITHUB_SNAPSHOT,
        source: "github-live-api",
        fetchedAt: new Date().toISOString(),
        profile: {
          ...VERIFIED_GITHUB_SNAPSHOT.profile,
          totalContributions: liveContributions,
        },
      });
    } else {
      setData(VERIFIED_GITHUB_SNAPSHOT);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchLive(false);
  }, [fetchLive]);

  const refresh = useCallback(() => {
    fetchLive(true);
  }, [fetchLive]);

  return { data, loading, refresh };
}
