"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { Cpu, ShieldCheck, Terminal, Wrench } from "lucide-react";
import { PROFILE_DATA } from "@/data/profile";
import { SectionHeader } from "@/components/SectionHeader";

const SPEC_ICONS = [Terminal, ShieldCheck, Cpu, Wrench];

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative border-t border-portfolio-border/60 bg-portfolio-secondary/35 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About"
          title="Profile Overview"
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Concise Profile Summary strictly from AtiaAbk/AtiaAbk system-spec-v5.svg */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4 }}
            className="surface-card flex flex-col justify-between rounded-2xl p-6 lg:col-span-5"
          >
            <div>
              <div className="flex items-center gap-4">
                <img
                  src={PROFILE_DATA.portraitOriginal}
                  alt={PROFILE_DATA.fullName}
                  width={64}
                  height={64}
                  className="h-16 w-16 rounded-2xl border border-portfolio-border object-cover object-top"
                />
                <div>
                  <h3 className="font-heading text-lg font-bold text-portfolio-text sm:text-xl">
                    {PROFILE_DATA.fullName}
                  </h3>
                  <p className="text-xs font-medium text-portfolio-lavender sm:text-sm">
                    B.Sc. in ICE, Undergrad
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-portfolio-text/95">
                Independent Systems Engineering Learner &amp; Security Researcher
              </p>
              <p className="mt-2 text-sm leading-relaxed text-portfolio-muted">
                B.Sc. in Information &amp; Communication Engineering (ICE)
              </p>
            </div>

            <div className="mt-6 rounded-xl border border-portfolio-border bg-portfolio-bg/60 p-4">
              <p className="font-mono text-xs text-portfolio-sky">Methodology</p>
              <p className="mt-1 text-xs leading-relaxed text-portfolio-muted sm:text-sm">
                {PROFILE_DATA.methodologyQuote}
              </p>
            </div>
          </motion.div>

          {/* 4 Concise Spec Cards strictly matching system-spec-v5.svg */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {PROFILE_DATA.aboutSpecs.map((spec, index) => {
              const Icon = SPEC_ICONS[index % SPEC_ICONS.length];
              return (
                <motion.div
                  key={spec.label}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.38,
                    delay: prefersReducedMotion ? 0 : index * 0.05,
                  }}
                  className="surface-card rounded-2xl p-5 transition duration-200 hover:-translate-y-0.5 hover:border-portfolio-primary/50"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-portfolio-primary/15 text-portfolio-lavender">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3.5 font-heading text-base font-bold text-portfolio-text">
                    {spec.label}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-portfolio-muted">
                    {spec.value}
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
