"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Briefcase, ExternalLink, GitMerge, GraduationCap, Terminal } from "lucide-react";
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
  const [prFilter, setPrFilter] = useState<"all" | "merged" | "open" | "closed">("all");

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
        <div className="mt-16">
          {/* Editorial Section Header */}
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-portfolio-lavender">
                <span className="h-1.5 w-1.5 bg-portfolio-primary" />
                <span>Open Source</span>
              </div>
              <h3 className="mt-2 font-heading text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Maintainer &amp; Upstream Work
              </h3>
            </div>

            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-portfolio-muted">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.75)] animate-pulse" />
              <span>Live GitHub Sync</span>
            </div>
          </div>

          {/* Asymmetric 2-Column Editorial Bento */}
          <div className="mt-6 grid gap-5 lg:grid-cols-12">
            {/* Left: Flagship Maintained Project Card */}
            <motion.a
              href="https://github.com/AtiaAbk/repo-ready"
              target="_blank"
              rel="noopener noreferrer"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="surface-card group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 hover:-translate-y-1 lg:col-span-7"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-portfolio-primary/15 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-portfolio-lavender">
                    Maintainer · v0.1.0
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-portfolio-muted transition-colors group-hover:text-white">
                    <span>AtiaAbk/repo-ready</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>

                <h4 className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-white sm:text-[1.75rem]">
                  repo-ready
                </h4>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-portfolio-muted">
                  Zero-dependency Python CLI and local web UI auditing AI agent configs, secrets, and open-source repository readiness.
                </p>
              </div>

              <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-3 pt-4">
                <div className="inline-flex items-center gap-2 rounded-xl bg-[#121416] px-3.5 py-2 font-mono text-xs text-[#d6dbe0] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                  <Terminal className="h-3.5 w-3.5 text-portfolio-primary" />
                  <span>$ repo-ready --audit .</span>
                </div>

                <div className="flex items-center gap-3 font-mono text-[11px] text-portfolio-muted">
                  <span className="text-emerald-400">PR #13 Merged</span>
                  <span className="text-white/15">/</span>
                  <span className="text-portfolio-sky">ToolIndex #696</span>
                </div>
              </div>
            </motion.a>

            {/* Right: Live Impact Metrics & Filter Console */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="surface-card flex flex-col justify-between rounded-2xl p-6 lg:col-span-5"
            >
              <div>
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <div className="font-heading text-3xl font-extrabold tracking-tight text-emerald-400">
                      {OPEN_SOURCE_CONTRIBUTIONS.filter((c) => (liveStatuses[c.id] ?? c.status).startsWith("Merged")).length}
                    </div>
                    <div className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-portfolio-muted">
                      Merged
                    </div>
                  </div>
                  <div>
                    <div className="font-heading text-3xl font-extrabold tracking-tight text-amber-300">
                      {OPEN_SOURCE_CONTRIBUTIONS.filter((c) => (liveStatuses[c.id] ?? c.status).startsWith("Open")).length}
                    </div>
                    <div className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-portfolio-muted">
                      Open
                    </div>
                  </div>
                  <div>
                    <div className="font-heading text-3xl font-extrabold tracking-tight text-white">
                      {OPEN_SOURCE_CONTRIBUTIONS.length}
                    </div>
                    <div className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-portfolio-muted">
                      Total PRs
                    </div>
                  </div>
                </div>

                {/* Featured Organizations */}
                <div className="mt-5 flex items-center gap-2">
                  {(["google", "owasp", "ibm", "apple", "intel"] as const).map((orgKey) => (
                    <OrgLogo key={orgKey} org={orgKey} label={orgKey.toUpperCase()} />
                  ))}
                  <span className="ml-1 font-mono text-[11px] text-portfolio-muted">
                    +6 repos
                  </span>
                </div>
              </div>

              {/* Interactive Status Filter */}
              <div className="mt-6 flex flex-wrap items-center gap-1.5 rounded-xl bg-[#141719] p-1">
                {(
                  [
                    { id: "all", label: "All" },
                    { id: "merged", label: "Merged" },
                    { id: "open", label: "Open" },
                    { id: "closed", label: "Closed" },
                  ] as const
                ).map((tab) => {
                  const active = prFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setPrFilter(tab.id)}
                      className={`flex-1 rounded-lg px-2.5 py-2 font-mono text-[11px] font-semibold transition-all duration-200 ${
                        active
                          ? "bg-portfolio-primary text-white shadow-[0_8px_20px_-6px_rgba(214,62,56,0.7)]"
                          : "text-portfolio-muted hover:text-white"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Animated Open Source PR Table */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.46, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="surface-card mt-5 overflow-hidden rounded-2xl"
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
                  {OPEN_SOURCE_CONTRIBUTIONS.filter((item) => {
                    if (prFilter === "all") return true;
                    const st = (liveStatuses[item.id] ?? item.status).toLowerCase();
                    if (prFilter === "merged") return st.startsWith("merged");
                    if (prFilter === "open") return st.startsWith("open") || st === "approved";
                    return st.includes("closed");
                  }).map((item, idx) => {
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
