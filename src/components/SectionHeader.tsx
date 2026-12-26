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
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`relative ${align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}
    >
      {/* Subtle dynamic ambient glow behind section title */}
      <motion.span
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className={`pointer-events-none absolute -top-6 h-24 w-56 rounded-full bg-portfolio-primary/[0.11] blur-3xl ${
          align === "center" ? "left-1/2 -translate-x-1/2" : "-left-6"
        }`}
      />

      <span className="relative inline-flex items-center gap-2 rounded-full bg-[#1e2225] px-3.5 py-1 text-[11px] font-semibold tracking-[0.14em] text-portfolio-lavender uppercase shadow-[0_10px_24px_-8px_rgba(0,0,0,0.85)]">
        <span className="h-1.5 w-1.5 rounded-full bg-portfolio-primary animate-pulse-glow" />
        {eyebrow}
      </span>

      <motion.h2
        initial={
          prefersReducedMotion
            ? false
            : { opacity: 0, y: 12, filter: "blur(5px)" }
        }
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
        className="relative mt-3.5 font-heading text-3xl font-extrabold tracking-tight text-portfolio-text sm:text-4xl"
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.48, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-3 text-base leading-relaxed text-portfolio-muted sm:text-lg"
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
