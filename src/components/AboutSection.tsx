"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  BookOpen,
  Code2,
  Cpu,
  ExternalLink,
  Globe2,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { PROFILE_DATA } from "@/data/profile";
import { SectionHeader } from "@/components/SectionHeader";

const PILLAR_ICONS = [BookOpen, Cpu, Code2, ShieldCheck];

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative border-t border-portfolio-border/60 bg-portfolio-secondary/35 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="First-Principles Engineering Across AI, Software & Security"
          subtitle="Grounded in Information & Communication Engineering at BAUET, I combine practical software development with applied computer vision research and defensive security awareness."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Narrative & Key Metadata Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="surface-card flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="flex items-center gap-4">
                <img
                  src={PROFILE_DATA.portraitOriginal}
                  alt={PROFILE_DATA.fullName}
                  width={72}
                  height={72}
                  className="h-16 w-16 rounded-2xl border border-portfolio-border object-cover object-top"
                />
                <div>
                  <h3 className="font-heading text-xl font-bold text-portfolio-text">
                    {PROFILE_DATA.fullName}
                  </h3>
                  <p className="text-sm text-portfolio-lavender">{PROFILE_DATA.degree}</p>
                  <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs text-portfolio-muted">
                    <MapPin className="h-3.5 w-3.5 text-portfolio-sky" />
                    {PROFILE_DATA.location}
                  </p>
                </div>
              </div>

              <p className="mt-6 text-sm leading-relaxed text-portfolio-muted sm:text-base">
                {PROFILE_DATA.careerObjective}
              </p>

              {/* Foxbat Intelligence Initiative Callout */}
              <div className="mt-6 rounded-xl border border-portfolio-border bg-portfolio-bg/65 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold tracking-wider text-portfolio-sky uppercase">
                    Startup Initiative
                  </span>
                  <a
                    href={PROFILE_DATA.socials.foxbat}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-portfolio-lavender transition hover:text-portfolio-text"
                  >
                    foxbatintelligence.pages.dev
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
                <p className="mt-1.5 font-heading text-sm font-bold text-portfolio-text">
                  Co-Founder — Foxbat Intelligence
                </p>
                <p className="mt-1 text-xs leading-relaxed text-portfolio-muted">
                  Providing free security consultation, vulnerability assessment, and malware removal assistance.
                </p>
              </div>
            </div>

            {/* Spoken & Written Languages */}
            <div className="mt-6 border-t border-portfolio-border pt-5">
              <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-portfolio-muted uppercase">
                <Globe2 className="h-3.5 w-3.5 text-portfolio-lavender" />
                Language Proficiency
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-2">
                {PROFILE_DATA.languages.map((lang) => (
                  <div
                    key={lang.language}
                    className="rounded-xl border border-portfolio-border/70 bg-portfolio-bg/50 px-3 py-2"
                  >
                    <p className="text-xs font-semibold text-portfolio-text">
                      {lang.language}
                    </p>
                    <p className="text-[11px] text-portfolio-muted">{lang.speaking}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* 4 Engineering Focus Pillars */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {PROFILE_DATA.aboutPillars.map((pillar, index) => {
              const Icon = PILLAR_ICONS[index % PILLAR_ICONS.length];
              return (
                <motion.div
                  key={pillar.title}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.4,
                    delay: prefersReducedMotion ? 0 : index * 0.06,
                    ease: "easeOut",
                  }}
                  className="surface-card rounded-2xl p-6 transition duration-200 hover:-translate-y-1 hover:border-portfolio-primary/50"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-portfolio-primary/15 text-portfolio-lavender">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-portfolio-text">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-portfolio-muted">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
