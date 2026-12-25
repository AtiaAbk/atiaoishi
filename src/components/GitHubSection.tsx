"use client";

import React, { useMemo } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Activity,
  Clock,
  ExternalLink,
  FolderGit2,
  GitCommitHorizontal,
  GitPullRequest,
  Github,
  RefreshCw,
  Users,
} from "lucide-react";
import type { GitHubLivePayload } from "@/types/portfolio";
import { SectionHeader } from "@/components/SectionHeader";

interface GitHubSectionProps {
  github: GitHubLivePayload;
  loading?: boolean;
  onRefresh?: () => void;
}

export function GitHubSection({ github, loading = false, onRefresh }: GitHubSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  const recentRepos = useMemo(() => {
    return Object.values(github.repos)
      .filter((r) => r && r.name && r.name !== "Portfolio")
      .sort(
        (a, b) =>
          new Date(b.pushed_at || b.updated_at).getTime() -
          new Date(a.pushed_at || a.updated_at).getTime()
      )
      .slice(0, 6);
  }, [github.repos]);

  return (
    <section
      id="github"
      aria-label="GitHub Analytics and Live Activity"
      className="relative border-t border-portfolio-border/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow="GitHub"
            title="Live GitHub Activity"
            subtitle="Live activity and metrics automatically updated from GitHub contributions."
          />

          <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
            <div className="inline-flex items-center gap-2 rounded-full border border-portfolio-border bg-portfolio-secondary px-3.5 py-1.5 text-xs text-portfolio-muted">
              <span
                className={`h-2 w-2 rounded-full ${
                  github.source === "github-live-api"
                    ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.75)]"
                    : "bg-portfolio-primary"
                }`}
              />
              <span>
                {github.source === "github-live-api"
                  ? "Live GitHub API Connected"
                  : "Verified GitHub Snapshot"}
              </span>
            </div>
            {onRefresh && (
              <button
                type="button"
                onClick={onRefresh}
                disabled={loading}
                aria-label="Refresh live GitHub stats"
                className="inline-flex items-center gap-1.5 rounded-full border border-portfolio-border bg-portfolio-secondary px-3 py-1.5 text-xs text-portfolio-muted transition-all duration-200 hover:border-portfolio-primary/60 hover:text-white disabled:opacity-60"
              >
                <RefreshCw className={`h-3 w-3 ${loading ? "animate-spin" : ""}`} />
                <span>{loading ? "Syncing..." : "Refresh"}</span>
              </button>
            )}
          </div>
        </div>

        {/* Top KPI Stat Cards */}
        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="surface-card rounded-2xl p-5">
            <div className="flex items-center gap-2.5 text-portfolio-lavender">
              <FolderGit2 className="h-5 w-5" />
              <span className="text-xs font-semibold tracking-wider uppercase">
                Public Repositories
              </span>
            </div>
            <p className="mt-3 font-heading text-3xl font-extrabold text-portfolio-text">
              {github.profile.public_repos}
            </p>
            <p className="mt-1 text-xs text-portfolio-muted">
              AI, Systems, 3D &amp; Security Labs
            </p>
          </div>

          <div className="surface-card rounded-2xl p-5">
            <div className="flex items-center gap-2.5 text-portfolio-sky">
              <Activity className="h-5 w-5" />
              <span className="text-xs font-semibold tracking-wider uppercase">
                Contributions
              </span>
            </div>
            <p className="mt-3 font-heading text-3xl font-extrabold text-portfolio-text">
              {github.profile.totalContributions.toLocaleString()}
            </p>
            <p className="mt-1 text-xs text-portfolio-muted">
              Verified GitHub contribution graph
            </p>
          </div>

          <div className="surface-card rounded-2xl p-5">
            <div className="flex items-center gap-2.5 text-portfolio-lavender">
              <GitCommitHorizontal className="h-5 w-5" />
              <span className="text-xs font-semibold tracking-wider uppercase">
                Commits &amp; PRs
              </span>
            </div>
            <p className="mt-3 font-heading text-3xl font-extrabold text-portfolio-text">
              {github.profile.totalCommits.toLocaleString()}
            </p>
            <p className="mt-1 inline-flex items-center gap-1 text-xs text-portfolio-muted">
              <GitPullRequest className="h-3.5 w-3.5 text-portfolio-sky" />
              {github.profile.totalPullRequests} Pull Requests authored
            </p>
          </div>

          <div className="surface-card rounded-2xl p-5">
            <div className="flex items-center gap-2.5 text-portfolio-sky">
              <Users className="h-5 w-5" />
              <span className="text-xs font-semibold tracking-wider uppercase">
                Community
              </span>
            </div>
            <p className="mt-3 font-heading text-3xl font-extrabold text-portfolio-text">
              {github.profile.followers}
            </p>
            <p className="mt-1 text-xs text-portfolio-muted">
              Followers on @AtiaAbk
            </p>
          </div>
        </div>

        {/* Language Distribution + Recent Activity */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Programming Languages & Contribution Graph */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4 }}
            className="surface-card flex flex-col justify-between rounded-2xl p-6 lg:col-span-7"
          >
            <div>
              <h3 className="font-heading text-lg font-bold text-portfolio-text">
                Codebase Language Distribution
              </h3>
              <p className="mt-1 text-xs text-portfolio-muted">
                Byte-weighted distribution across selected engineering repositories
              </p>

              {/* Stacked Progress Bar */}
              <div className="mt-4 flex h-3 w-full overflow-hidden rounded-full bg-portfolio-bg">
                {github.languageTotals.map((item) => (
                  <div
                    key={item.language}
                    style={{
                      width: `${item.percentage}%`,
                      backgroundColor: item.color,
                    }}
                    title={`${item.language}: ${item.percentage}%`}
                  />
                ))}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {github.languageTotals.map((item) => (
                  <div key={item.language} className="flex items-center gap-2 text-xs">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="font-medium text-portfolio-text">{item.language}</span>
                    <span className="font-mono text-portfolio-muted">
                      {item.percentage}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Authentic Contribution Graph SVG from AtiaAbk profile repo */}
            <div className="mt-6 border-t border-portfolio-border pt-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold tracking-wider text-portfolio-muted uppercase">
                  Recent Contribution Activity Graph
                </p>
                <a
                  href={github.profile.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-portfolio-lavender hover:text-portfolio-text"
                >
                  @AtiaAbk
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <div className="mt-3 overflow-hidden rounded-xl border border-portfolio-border bg-portfolio-secondary p-2">
                <img
                  src="/images/github/contribution-graph.svg"
                  alt="AtiaAbk recent GitHub contribution activity graph"
                  loading="lazy"
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>
          </motion.div>

          {/* Recent Public Repository Updates */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: prefersReducedMotion ? 0 : 0.08 }}
            className="surface-card rounded-2xl p-6 lg:col-span-5"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-lg font-bold text-portfolio-text">
                Recent Repository Updates
              </h3>
              <Github className="h-4 w-4 text-portfolio-muted" />
            </div>

            <div className="mt-4 space-y-3">
              {recentRepos.map((repo) => {
                const dateStr = new Date(
                  repo.pushed_at || repo.updated_at
                ).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                });
                return (
                  <a
                    key={repo.name}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-xl border border-portfolio-border/80 bg-portfolio-bg/55 p-3.5 transition hover:border-portfolio-primary/55 hover:bg-portfolio-bg"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-mono text-xs font-semibold text-portfolio-lavender sm:text-sm">
                        {repo.name}
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1 text-[11px] text-portfolio-muted">
                        <Clock className="h-3 w-3" />
                        {dateStr}
                      </span>
                    </div>
                    {repo.description && (
                      <p className="mt-1 line-clamp-1 text-xs text-portfolio-muted">
                        {repo.description}
                      </p>
                    )}
                    {repo.language && (
                      <span className="mt-2 inline-block rounded bg-portfolio-card px-2 py-0.5 font-mono text-[10px] text-portfolio-sky">
                        {repo.language}
                      </span>
                    )}
                  </a>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
