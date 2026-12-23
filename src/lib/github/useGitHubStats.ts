"use client";

import { useEffect, useState } from "react";
import { VERIFIED_GITHUB_SNAPSHOT } from "@/data/githubSnapshot";
import type { GitHubLivePayload, GitHubLiveRepoStats } from "@/types/portfolio";

const CLIENT_CACHE_KEY = "atia_portfolio_github_v1";
const CLIENT_CACHE_TTL_MS = 15 * 60 * 1000;

export function useGitHubStats() {
  const [data, setData] = useState<GitHubLivePayload>(VERIFIED_GITHUB_SNAPSHOT);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const cachedRaw = window.localStorage.getItem(CLIENT_CACHE_KEY);
        if (cachedRaw) {
          const parsed = JSON.parse(cachedRaw) as {
            ts: number;
            payload: GitHubLivePayload;
          };
          if (parsed?.payload && Date.now() - parsed.ts < CLIENT_CACHE_TTL_MS) {
            if (active) {
              setData(parsed.payload);
              setLoading(false);
            }
            return;
          }
        }
      } catch {
        // Ignore storage read errors
      }

      try {
        // Primary: server-side cached Next.js route
        const res = await fetch("/api/github", { cache: "no-store" });
        if (res.ok) {
          const json = (await res.json()) as GitHubLivePayload;
          if (active && json?.profile) {
            setData(json);
            setLoading(false);
            try {
              window.localStorage.setItem(
                CLIENT_CACHE_KEY,
                JSON.stringify({ ts: Date.now(), payload: json })
              );
            } catch {
              // Ignore quota errors
            }
            return;
          }
        }
      } catch {
        // Fallback for static-only hosting (e.g. Cloudflare Pages static export)
      }

      try {
        const [uRes, rRes] = await Promise.all([
          fetch("https://api.github.com/users/AtiaAbk"),
          fetch("https://api.github.com/users/AtiaAbk/repos?per_page=100&sort=updated"),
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
              followers: uJson.followers ?? VERIFIED_GITHUB_SNAPSHOT.profile.followers,
              following: uJson.following ?? VERIFIED_GITHUB_SNAPSHOT.profile.following,
              bio: uJson.bio ?? VERIFIED_GITHUB_SNAPSHOT.profile.bio,
            },
            languageTotals: VERIFIED_GITHUB_SNAPSHOT.languageTotals,
            repos: reposMap,
          };
          if (active) {
            setData(payload);
            try {
              window.localStorage.setItem(
                CLIENT_CACHE_KEY,
                JSON.stringify({ ts: Date.now(), payload: payload })
              );
            } catch {
              // Ignore
            }
          }
        }
      } catch {
        // Keep VERIFIED_GITHUB_SNAPSHOT
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, []);

  return { data, loading };
}
