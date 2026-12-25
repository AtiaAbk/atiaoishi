"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
}: SectionHeaderProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-portfolio-border/90 bg-portfolio-secondary/90 px-3.5 py-1 text-[11px] font-semibold tracking-[0.12em] text-portfolio-lavender uppercase shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
        <span className="h-1.5 w-1.5 rounded-full bg-portfolio-primary animate-pulse-glow" />
        {eyebrow}
      </span>
      <h2 className="mt-3.5 font-heading text-3xl font-extrabold tracking-tight text-portfolio-text sm:text-4xl">
        {title}
      </h2>
      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className={`mt-3 h-[2px] w-16 origin-left rounded-full bg-gradient-to-r from-portfolio-primary via-portfolio-lavender to-transparent ${
          align === "center" ? "mx-auto origin-center" : ""
        }`}
      />
      {subtitle && (
        <p className="mt-3.5 text-base leading-relaxed text-portfolio-muted sm:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
