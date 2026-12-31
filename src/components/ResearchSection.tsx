"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { Calendar, CheckCircle2, Database, ExternalLink, FlaskConical, Microscope } from "lucide-react";
import { RESEARCH_PROJECTS } from "@/data/experience";
import { SectionHeader } from "@/components/SectionHeader";
import { OpenSourceShowcase } from "@/components/OpenSourceShowcase";

const SUMMARY_STATS = [
  {
    value: "18,913",
    label: "Total Research Images Curated & Annotated",
    context: "Medical Endoscopy, PPE, Child & Public Safety",
  },
  {
    value: "38,115",
    label: "Precision Bounding-Box & Anatomical Labels",
    context: "Across BAUET & LezyLabs Computer Vision Datasets",
  },
  {
    value: "7,695",
    label: "Clinical Patient Records Audited",
    context: "Across 135 Patient Batches at BAUET",
  },
  {
    value: "4,824",
    label: "Clinical Data Issues Resolved",
    context: "Systematic Medical Dataset QA & Verification",
  },
];

export function ResearchSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="research"
      className="relative pt-8 pb-16 sm:pt-10 sm:pb-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Open Source Contributions & Maintainer Work (Top of Achievements) */}
        <OpenSourceShowcase className="mb-16" />

        <SectionHeader
          eyebrow="Research"
          title="Research Contributions"
        />

        {/* Minimal Contextualized Research Metrics */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SUMMARY_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.45,
                delay: prefersReducedMotion ? 0 : idx * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="surface-card rounded-2xl p-5 hover:-translate-y-1"
            >
              <p className="font-heading text-3xl font-extrabold text-portfolio-text">
                {stat.value}
              </p>
              <p className="mt-1.5 text-xs font-semibold text-portfolio-lavender sm:text-sm">
                {stat.label}
              </p>
              <p className="mt-1 text-xs text-portfolio-muted">{stat.context}</p>
            </motion.div>
          ))}
        </div>

        {/* Detailed Research Cards */}
        <div className="mt-8 grid gap-7 lg:grid-cols-2">
          {RESEARCH_PROJECTS.map((item, idx) => {
            const Icon = idx === 0 ? Microscope : FlaskConical;
            return (
              <motion.article
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.48,
                  delay: prefersReducedMotion ? 0 : idx * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="surface-card group flex flex-col justify-between rounded-2xl p-6 hover:-translate-y-1.5 sm:p-7"
              >
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#26191a] text-portfolio-lavender shadow-[0_8px_18px_-4px_rgba(0,0,0,0.82)]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-heading text-xl font-bold text-portfolio-text">
                          {item.role}
                        </h3>
                        <p className="text-sm font-medium text-portfolio-sky">
                          {item.organization}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#141719] px-3 py-1 font-mono text-xs text-portfolio-muted shadow-[0_8px_18px_-6px_rgba(0,0,0,0.82)]">
                      <Calendar className="h-3.5 w-3.5 text-portfolio-lavender" />
                      {item.period}
                    </span>
                  </div>

                  <p className="mt-4 text-xs font-semibold tracking-wider text-portfolio-muted uppercase">
                    {item.domain}
                  </p>

                  {/* Sub-Metrics Pills */}
                  <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
                    {item.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl bg-[#141719] p-3 shadow-[0_10px_22px_-8px_rgba(0,0,0,0.84)]"
                      >
                        <p className="flex items-center gap-1 text-[11px] font-medium text-portfolio-muted">
                          <Database className="h-3 w-3 text-portfolio-sky" />
                          {m.label}
                        </p>
                        <p className="mt-1 font-mono text-xs font-semibold text-portfolio-text">
                          {m.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Verified Contributions */}
                  <ul className="mt-5 space-y-2.5">
                    {item.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-portfolio-muted"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-portfolio-lavender" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {item.workSamples && item.workSamples.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2.5 pt-2">
                      {item.workSamples.map((sample) => (
                        <a
                          key={sample.url}
                          href={sample.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#2a191a] px-3.5 py-2 text-xs font-semibold text-white shadow-[0_10px_22px_-6px_rgba(0,0,0,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-portfolio-primary hover:shadow-[0_14px_28px_-6px_rgba(214,62,56,0.72)]"
                        >
                          <ExternalLink className="h-3.5 w-3.5 text-portfolio-lavender" />
                          <span>{sample.label}</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
