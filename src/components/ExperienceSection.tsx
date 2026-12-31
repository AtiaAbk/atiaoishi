"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { Briefcase, ExternalLink, GraduationCap } from "lucide-react";
import { PROFILE_DATA } from "@/data/profile";
import { EXPERIENCE_TIMELINE } from "@/data/experience";
import { SectionHeader } from "@/components/SectionHeader";
import { OpenSourceShowcase } from "@/components/OpenSourceShowcase";

export function ExperienceSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className="relative pt-8 pb-14 sm:pt-10 sm:pb-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Open Source Contributions Showcase (Top of Experience) */}
        <OpenSourceShowcase className="mb-16" />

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
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#241b19] text-portfolio-sky shadow-[0_10px_22px_-6px_rgba(0,0,0,0.85),0_0_20px_-6px_rgba(232,92,63,0.45)]">
                <GraduationCap className="h-4 w-4" />
              </div>
              <h3 className="font-heading text-xl font-bold text-portfolio-text">
                Education
              </h3>
            </div>

            <div className="relative mt-6 space-y-5 pl-7">
              {/* Soft ambient gradient timeline rail aligned cleanly from first dot to last dot */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-7 bottom-7 left-[6px] w-[2px] rounded-full bg-gradient-to-b from-portfolio-sky/70 via-white/10 to-transparent"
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
      </div>
    </section>
  );
}
