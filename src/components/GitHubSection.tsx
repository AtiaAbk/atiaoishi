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
import { GITHUB_ACHIEVEMENTS } from "@/data/experience";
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
      className="relative py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow="GitHub"
            title="Live GitHub Activity"
          />

          <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#1c2023] px-3.5 py-1.5 text-xs text-portfolio-muted shadow-[0_10px_22px_-6px_rgba(0,0,0,0.85)]">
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
                className="solid-pill-btn inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium disabled:opacity-60"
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

            {/* GitHub Profile Achievements (centered in card middle space) */}
            <div className="my-5 rounded-xl bg-[#141719]/80 px-4 py-3 shadow-[0_10px_24px_-10px_rgba(0,0,0,0.85)]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <a
                  href="https://github.com/AtiaAbk?tab=achievements"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold tracking-wider text-portfolio-muted uppercase transition-colors hover:text-white"
                >
                  GitHub Achievements
                </a>
                <div className="flex flex-wrap items-center gap-3">
                  {GITHUB_ACHIEVEMENTS.map((ach, idx) => (
                    <motion.a
                      key={ach.id}
                      href={ach.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`GitHub Achievement: ${ach.name}`}
                      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{
                        duration: 0.3,
                        delay: prefersReducedMotion ? 0 : idx * 0.04,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="group relative inline-flex h-11 w-11 items-center justify-center rounded-full transition-transform duration-200 hover:-translate-y-0.5 hover:scale-110"
                    >
                      <img
                        src={ach.image}
                        alt={`Achievement: ${ach.name}`}
                        width={44}
                        height={44}
                        loading="lazy"
                        className="h-11 w-11 rounded-full object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.65)]"
                      />
                      {ach.multiplier && (
                        <span className="pointer-events-none absolute -right-1 bottom-0 rounded-full bg-[#F9BFA7] px-1.5 py-[1px] font-mono text-[9.5px] leading-tight font-bold text-[#3B1708] shadow-[0_2px_6px_rgba(0,0,0,0.6)]">
                          {ach.multiplier}
                        </span>
                      )}
                      <span
                        role="tooltip"
                        className="pointer-events-none absolute -top-8 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#121416] px-2 py-1 font-mono text-[10.5px] font-medium text-white opacity-0 shadow-[0_8px_20px_rgba(0,0,0,0.8)] transition-opacity duration-150 group-hover:opacity-100"
                      >
                        {ach.name}
                      </span>
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>

            {/* Authentic Contribution Graph SVG from AtiaAbk profile repo */}
            <div className="pt-1">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold tracking-wider text-portfolio-muted uppercase">
                  Recent Contribution Activity Graph
                </p>
                <a
                  href={github.profile.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-portfolio-lavender transition-colors hover:text-white"
                >
                  @AtiaAbk
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <div className="mt-3 overflow-hidden rounded-xl bg-[#141719] p-3 shadow-[0_14px_30px_-10px_rgba(0,0,0,0.88)]">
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
                    className="block rounded-xl bg-[#141719] p-3.5 shadow-[0_10px_24px_-8px_rgba(0,0,0,0.82)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1d2125] hover:shadow-[0_16px_32px_-8px_rgba(0,0,0,0.92),0_0_20px_-6px_rgba(214,62,56,0.42)]"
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
