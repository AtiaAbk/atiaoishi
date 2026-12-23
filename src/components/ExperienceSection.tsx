"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { Briefcase, ExternalLink, GraduationCap } from "lucide-react";
import { PROFILE_DATA } from "@/data/profile";
import { EXPERIENCE_TIMELINE } from "@/data/experience";
import { SectionHeader } from "@/components/SectionHeader";

export function ExperienceSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className="relative border-t border-portfolio-border/60 bg-portfolio-secondary/35 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Background & Milestones"
          title="Experience & Academic Timeline"
          subtitle="Verified startup leadership, university and applied AI research roles, and academic credentials."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          {/* Professional & Research Experience Column */}
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-portfolio-primary/15 text-portfolio-lavender">
                <Briefcase className="h-4 w-4" />
              </div>
              <h3 className="font-heading text-xl font-bold text-portfolio-text">
                Research &amp; Startup Experience
              </h3>
            </div>

            <div className="relative mt-6 space-y-6 border-l border-portfolio-border pl-6">
              {EXPERIENCE_TIMELINE.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{
                    duration: 0.4,
                    delay: prefersReducedMotion ? 0 : idx * 0.07,
                  }}
                  className="surface-card relative rounded-2xl p-6"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-7 -left-[31px] h-3.5 w-3.5 rounded-full border-2 border-portfolio-primary bg-portfolio-bg"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-portfolio-primary/15 px-2.5 py-0.5 text-[11px] font-semibold text-portfolio-lavender">
                      {item.type}
                    </span>
                    <span className="font-mono text-xs text-portfolio-muted">
                      {item.period}
                    </span>
                  </div>

                  <h4 className="mt-3 font-heading text-lg font-bold text-portfolio-text">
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
                        className="inline-flex items-center gap-1 text-xs text-portfolio-lavender hover:text-portfolio-text"
                      >
                        <span>Website</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-portfolio-muted">
                    {item.summary}
                  </p>

                  <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-portfolio-text/90 sm:text-sm">
                    {item.bullets.map((b) => (
                      <li key={b}>• {b}</li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education Timeline Column */}
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-portfolio-sky/15 text-portfolio-sky">
                <GraduationCap className="h-4 w-4" />
              </div>
              <h3 className="font-heading text-xl font-bold text-portfolio-text">
                Education
              </h3>
            </div>

            <div className="relative mt-6 space-y-6 border-l border-portfolio-border pl-6">
              {PROFILE_DATA.education.map((edu, idx) => (
                <motion.div
                  key={edu.degree}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{
                    duration: 0.4,
                    delay: prefersReducedMotion ? 0 : idx * 0.07,
                  }}
                  className="surface-card relative rounded-2xl p-6"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-7 -left-[31px] h-3.5 w-3.5 rounded-full border-2 border-portfolio-sky bg-portfolio-bg"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-portfolio-muted">
                      {edu.period}
                    </span>
                    <span className="rounded-full border border-portfolio-sky/35 bg-portfolio-sky/10 px-3 py-0.5 font-mono text-xs font-semibold text-portfolio-sky">
                      {edu.result}
                    </span>
                  </div>

                  <h4 className="mt-3 font-heading text-lg font-bold text-portfolio-text">
                    {edu.degree}
                  </h4>
                  <p className="mt-0.5 text-sm font-medium text-portfolio-lavender">
                    {edu.institution}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-portfolio-muted">
                    {edu.summary}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
