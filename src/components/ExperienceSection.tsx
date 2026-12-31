"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Briefcase, ExternalLink, GitMerge, GitPullRequest, GraduationCap, ShieldCheck } from "lucide-react";
import { PROFILE_DATA } from "@/data/profile";
import {
  EXPERIENCE_TIMELINE,
  OPEN_SOURCE_CONTRIBUTIONS,
  type OpenSourceContribution,
} from "@/data/experience";
import { SectionHeader } from "@/components/SectionHeader";

function OrgLogo({ org, label }: { org: OpenSourceContribution["org"]; label: string }) {
  if (org === "google") {
    return (
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1c2128] text-xs font-bold text-[#4285F4] shadow-[0_6px_14px_-4px_rgba(0,0,0,0.85)]" title={label}>
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <path fill="#4285F4" d="M21.8 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.5c-.2 1.2-1 2.3-2.1 3v2.5h3.4c2-1.8 3-4.5 3-7.3z" />
          <path fill="#34A853" d="M12 22c2.7 0 5-.9 6.7-2.5l-3.4-2.5c-.9.6-2 1-3.3 1-2.5 0-4.7-1.7-5.5-4H3v2.6C4.7 19.9 8.1 22 12 22z" />
          <path fill="#FBBC05" d="M6.5 14c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V7.4H3C2.4 8.8 2 10.3 2 12s.4 3.2 1 4.6L6.5 14z" />
          <path fill="#EA4335" d="M12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9C17 3 14.7 2 12 2 8.1 2 4.7 4.1 3 7.4L6.5 10c.8-2.3 3-4 5.5-4z" />
        </svg>
      </span>
    );
  }
  if (org === "ibm") {
    return (
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0f2957] font-mono text-[10px] font-extrabold tracking-tighter text-white shadow-[0_6px_14px_-4px_rgba(0,0,0,0.85)]" title={label}>
        IBM
      </span>
    );
  }
  if (org === "apple") {
    return (
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1c1f22] text-white shadow-[0_6px_14px_-4px_rgba(0,0,0,0.85)]" title={label}>
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
        </svg>
      </span>
    );
  }
  if (org === "intel") {
    return (
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0d2d4a] font-mono text-[10px] font-bold text-[#61B9E8] shadow-[0_6px_14px_-4px_rgba(0,0,0,0.85)]" title={label}>
        intel
      </span>
    );
  }
  if (org === "owasp") {
    return (
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#26191a] font-mono text-[9px] font-bold text-portfolio-lavender shadow-[0_6px_14px_-4px_rgba(0,0,0,0.85)]" title={label}>
        OWASP
      </span>
    );
  }
  const initials = label.slice(0, 2).toUpperCase();
  return (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1c2023] font-mono text-[11px] font-bold text-portfolio-sky shadow-[0_6px_14px_-4px_rgba(0,0,0,0.85)]" title={label}>
      {initials}
    </span>
  );
}

export function ExperienceSection() {
  const prefersReducedMotion = useReducedMotion();
  const [liveStatuses, setLiveStatuses] = useState<
    Record<string, OpenSourceContribution["status"]>
  >({});

  useEffect(() => {
    let active = true;
    Promise.all(
      OPEN_SOURCE_CONTRIBUTIONS.map(async (item) => {
        try {
          const res = await fetch(
            `https://api.github.com/repos/${item.repo}/pulls/${item.pullNumber}`,
            { headers: { Accept: "application/vnd.github+json" } }
          );
          if (!res.ok) return null;
          const data = await res.json();
          const status: OpenSourceContribution["status"] = data.merged
            ? "Merged"
            : data.state === "open"
              ? item.status === "Approved" || item.status === "Open · Verified"
                ? item.status
                : "Open"
              : "Closed";
          return [item.id, status] as const;
        } catch {
          return null;
        }
      })
    ).then((results) => {
      if (!active) return;
      const next: Record<string, OpenSourceContribution["status"]> = {};
      for (const entry of results) {
        if (entry) next[entry[0]] = entry[1];
      }
      if (Object.keys(next).length > 0) {
        setLiveStatuses(next);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="experience"
      className="relative pt-8 pb-14 sm:pt-10 sm:pb-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Timeline"
          title="Experience & Education"
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          {/* Experience Column */}
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#26191a] text-portfolio-lavender shadow-[0_10px_22px_-6px_rgba(0,0,0,0.85),0_0_20px_-6px_rgba(214,62,56,0.5)]">
                <Briefcase className="h-4 w-4" />
              </div>
              <h3 className="font-heading text-xl font-bold text-portfolio-text">
                Experience
              </h3>
            </div>

            <div className="relative mt-6 space-y-5 pl-7">
              {/* Soft ambient gradient timeline rail aligned cleanly from first dot to last dot */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-7 bottom-7 left-[6px] w-[2px] rounded-full bg-gradient-to-b from-portfolio-primary/70 via-white/10 to-transparent"
              />
              {EXPERIENCE_TIMELINE.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.48,
                    delay: prefersReducedMotion ? 0 : idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="surface-card group relative rounded-2xl p-5 hover:-translate-y-1.5"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute top-6 -left-[28px] h-3.5 w-3.5 rounded-full bg-portfolio-primary shadow-[0_0_14px_rgba(214,62,56,0.8)] transition-transform duration-200 group-hover:scale-125 ${
                      idx === 0 ? "animate-pulse-glow" : ""
                    }`}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#26191a] px-2.5 py-0.5 text-[11px] font-semibold text-portfolio-lavender shadow-[0_6px_14px_-4px_rgba(0,0,0,0.8)]">
                      {item.type}
                    </span>
                    <span className="font-mono text-xs text-portfolio-muted">
                      {item.period}
                    </span>
                  </div>

                  <h4 className="mt-2.5 font-heading text-lg font-bold text-portfolio-text transition-colors duration-200 group-hover:text-white">
                    {item.role}
                  </h4>
                  <div className="mt-0.5 flex flex-wrap items-center gap-2">
                    <p className="text-sm font-medium text-portfolio-sky">
                      {item.organization}
                    </p>
                    {item.url && (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-portfolio-lavender transition hover:text-white"
                      >
                        <span>Website</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>

                  <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-portfolio-muted sm:text-sm">
                    {item.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-portfolio-primary/80" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education Column */}
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#241b19] text-portfolio-sky shadow-[0_10px_22px_-6px_rgba(0,0,0,0.85)]">
                <GraduationCap className="h-4 w-4" />
              </div>
              <h3 className="font-heading text-xl font-bold text-portfolio-text">
                Education
              </h3>
            </div>

            <div className="relative mt-6 space-y-5 pl-7">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-7 bottom-7 left-[6px] w-[2px] rounded-full bg-gradient-to-b from-portfolio-sky/75 via-white/10 to-transparent"
              />
              {PROFILE_DATA.education.map((edu, idx) => (
                <motion.div
                  key={edu.degree}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.48,
                    delay: prefersReducedMotion ? 0 : idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="surface-card group relative rounded-2xl p-5 hover:-translate-y-1.5"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-6 -left-[28px] h-3.5 w-3.5 rounded-full bg-portfolio-sky shadow-[0_0_14px_rgba(232,92,63,0.75)] transition-transform duration-200 group-hover:scale-125"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-portfolio-muted">
                      {edu.period}
                    </span>
                    <span className="rounded-full bg-[#241b19] px-3 py-0.5 font-mono text-xs font-semibold text-portfolio-sky shadow-[0_6px_14px_-4px_rgba(0,0,0,0.8)]">
                      {edu.result}
                    </span>
                  </div>

                  <h4 className="mt-2.5 font-heading text-lg font-bold text-portfolio-text transition-colors duration-200 group-hover:text-white">
                    {edu.degree}
                  </h4>
                  <p className="mt-0.5 text-sm font-medium text-portfolio-lavender">
                    {edu.institution}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Open Source Contributions Showcase */}
        <div className="mt-12">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#26191a] text-portfolio-lavender shadow-[0_10px_22px_-6px_rgba(0,0,0,0.85),0_0_20px_-6px_rgba(214,62,56,0.5)]">
                <GitPullRequest className="h-4 w-4" />
              </div>
              <div>
                <h3 className="font-heading text-xl font-bold text-portfolio-text">
                  Open Source &amp; Maintainer Work
                </h3>
                <p className="text-xs text-portfolio-muted">
                  Live-synced contributions across Google, OWASP, IBM, Apple, Intel &amp; self-maintained OSS
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 font-semibold text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                {OPEN_SOURCE_CONTRIBUTIONS.filter((c) => (liveStatuses[c.id] ?? c.status).startsWith("Merged")).length} Merged
              </span>
              <span className="rounded-full bg-amber-500/10 px-2.5 py-1 font-semibold text-amber-300">
                {OPEN_SOURCE_CONTRIBUTIONS.filter((c) => (liveStatuses[c.id] ?? c.status).startsWith("Open")).length} Open
              </span>
              <span className="rounded-full bg-[#1e2225] px-2.5 py-1 font-semibold text-[#cfd4d8]">
                {OPEN_SOURCE_CONTRIBUTIONS.length} PRs
              </span>
            </div>
          </div>

          {/* Sleek Maintainer Strip */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="surface-card group relative mt-5 overflow-hidden rounded-2xl px-4 py-3.5 sm:px-5"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-portfolio-primary via-[#e8643c] to-transparent opacity-85"
            />

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#26191a] text-portfolio-lavender shadow-[0_8px_18px_-4px_rgba(0,0,0,0.85)] transition-transform duration-300 group-hover:scale-105">
                  <ShieldCheck className="h-4 w-4 animate-cursor-blink" />
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-sm font-bold text-white">
                      AtiaAbk/repo-ready
                    </span>
                    <span className="rounded-full bg-[#26191a] px-2 py-0.5 text-[10.5px] font-semibold text-portfolio-lavender">
                      Maintainer · v0.1.0
                    </span>
                    <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10.5px] font-semibold text-emerald-400">
                      PR #13 Merged
                    </span>
                    <span className="rounded-full bg-[#16191b] px-2 py-0.5 font-mono text-[10.5px] text-portfolio-sky">
                      ToolIndex #696
                    </span>
                  </div>

                  <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-xs text-portfolio-muted">
                    <span>Zero-dependency Python CLI &amp; Web UI for AI agent security &amp; OSS readiness</span>
                    <span className="hidden text-white/20 md:inline">•</span>
                    <div className="flex flex-wrap items-center gap-1 font-mono text-[10.5px] text-[#cfd4d8]">
                      {["AGENTS.md", "CLAUDE.md", "SKILL.md", "mcp.json"].map((cfg) => (
                        <span
                          key={cfg}
                          className="rounded bg-[#16191b] px-1.5 py-0.5 text-[10px] text-[#cfd4d8]"
                        >
                          {cfg}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <a
                href="https://github.com/AtiaAbk/repo-ready"
                target="_blank"
                rel="noopener noreferrer"
                className="solid-pill-btn inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 self-start rounded-xl px-3.5 py-1.5 text-xs font-semibold text-portfolio-lavender sm:self-center"
              >
                <span>Repository</span>
                <ExternalLink className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </motion.div>

          {/* Animated Open Source PR Table */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.46, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="surface-card mt-4 overflow-hidden rounded-2xl"
          >
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-xs sm:text-sm">
                <thead className="bg-[#16191b]/75 text-[10.5px] font-semibold uppercase tracking-wider text-portfolio-muted">
                  <tr>
                    <th className="px-4 py-3">Organization / Repo</th>
                    <th className="px-4 py-3">Pull Request</th>
                    <th className="px-4 py-3">Stack</th>
                    <th className="px-4 py-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.04]">
                  {OPEN_SOURCE_CONTRIBUTIONS.map((item, idx) => {
                    const currentStatus = liveStatuses[item.id] ?? item.status;
                    const statusStyle =
                      currentStatus.startsWith("Merged")
                        ? "bg-emerald-500/10 text-emerald-400"
                        : currentStatus.startsWith("Approved")
                          ? "bg-sky-500/10 text-sky-400"
                          : currentStatus.startsWith("Closed")
                            ? "bg-rose-500/10 text-rose-400"
                            : "bg-amber-500/10 text-amber-300";

                    return (
                      <motion.tr
                        key={item.id}
                        initial={prefersReducedMotion ? false : { opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: "some" }}
                        transition={{
                          duration: 0.32,
                          delay: prefersReducedMotion ? 0 : Math.min(idx * 0.03, 0.35),
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="group/row transition-colors duration-200 hover:bg-white/[0.025]"
                      >
                        <td className="px-4 py-2.5">
                          <div className="flex items-center gap-2.5">
                            <div className="transition-transform duration-200 group-hover/row:scale-105">
                              <OrgLogo org={item.org} label={item.orgLabel} />
                            </div>
                            <div>
                              <div className="flex items-center gap-1.5">
                                <span className="text-xs font-semibold text-white">
                                  {item.orgLabel}
                                </span>
                                {item.role === "Maintainer" && (
                                  <span className="rounded bg-[#26191a] px-1.5 py-0.5 text-[10px] font-semibold text-portfolio-lavender">
                                    Maintainer
                                  </span>
                                )}
                              </div>
                              <div className="font-mono text-[11px] text-portfolio-sky">
                                {item.repo}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-2.5">
                          <a
                            href={item.prUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/link inline-flex items-start gap-1.5 text-portfolio-text transition hover:text-white"
                          >
                            <span className="font-mono text-xs font-semibold text-portfolio-lavender">
                              {item.prNumber}
                            </span>
                            <span className="text-xs leading-snug text-[#cfd4d8] transition-colors group-hover/link:text-white">
                              {item.summary}
                            </span>
                            <ExternalLink className="mt-0.5 h-3 w-3 shrink-0 opacity-50 transition-all duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-hover/link:opacity-100" />
                          </a>
                        </td>
                        <td className="px-4 py-2.5">
                          <span className="inline-block whitespace-nowrap rounded-md bg-[#16191b] px-2 py-0.5 font-mono text-[10.5px] text-[#cfd4d8]">
                            {item.area}
                          </span>
                        </td>
                        <td className="px-4 py-2.5 text-right">
                          <span
                            className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${statusStyle}`}
                          >
                            <GitMerge className="h-3 w-3" />
                            {currentStatus}
                          </span>
                        </td>
                      </motion.tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
