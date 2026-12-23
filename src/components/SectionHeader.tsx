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
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-portfolio-border bg-portfolio-secondary px-3.5 py-1 text-xs font-semibold tracking-wider text-portfolio-lavender uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-portfolio-primary" />
        {eyebrow}
      </span>
      <h2 className="mt-3.5 font-heading text-3xl font-extrabold tracking-tight text-portfolio-text sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-portfolio-muted sm:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
