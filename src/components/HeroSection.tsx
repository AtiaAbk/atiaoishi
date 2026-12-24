"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  BrainCircuit,
  Cpu,
  FileText,
  Github,
  Linkedin,
  Mail,
  Mouse,
  ShieldCheck,
} from "lucide-react";
import { PROFILE_DATA } from "@/data/profile";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden pt-24 pb-4 sm:pt-28 sm:pb-5"
    >
      {/* Full-viewport Calm, Eye-Soothing Slate-Navy Grid & Subtle Traces */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {/* Soft, low-contrast indigo & slate ambient lighting */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(50% 58% at 75% 42%, rgba(116, 104, 232, 0.14) 0%, rgba(17, 24, 42, 0.08) 45%, rgba(11, 16, 32, 0) 75%), radial-gradient(40% 50% at 6% 24%, rgba(97, 185, 232, 0.09) 0%, rgba(11, 16, 32, 0) 70%), radial-gradient(46% 50% at 50% 100%, rgba(116, 104, 232, 0.1) 0%, rgba(11, 16, 32, 0) 72%)",
          }}
        />
        {/* Gentle subtle grid */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(139, 145, 232, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(139, 145, 232, 0.08) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
          }}
        />

        {/* Minimal, muted corner circuit traces */}
        <svg
          viewBox="0 0 1440 820"
          fill="none"
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="none"
        >
          <path d="M0 112H62L92 82" stroke="rgba(139,145,232,0.16)" strokeWidth="1.1" />
          <path d="M0 148H82L108 122H165" stroke="rgba(139,145,232,0.1)" strokeWidth="1" />
          <path d="M1440 120H1360L1330 90" stroke="rgba(139,145,232,0.14)" strokeWidth="1" />
          <path d="M0 676L98 762H180L215 732H300" stroke="rgba(139,145,232,0.16)" strokeWidth="1.1" />
          <path d="M0 726L72 790H176" stroke="rgba(97,185,232,0.1)" strokeWidth="1" />
          <path d="M1440 658L1338 752H1212L1168 720" stroke="rgba(139,145,232,0.16)" strokeWidth="1.1" />
          <path d="M1440 714L1354 794H1208" stroke="rgba(97,185,232,0.1)" strokeWidth="1" />

          {/* Subtle slow light pulses along 2 corner traces */}
          <path d="M0 676L98 762H180L215 732H300" stroke="rgba(139,145,232,0.42)" strokeWidth="1.2" strokeLinecap="round" className="animate-trace-pulse" />
          <path d="M1440 658L1338 752H1212L1168 720" stroke="rgba(97,185,232,0.38)" strokeWidth="1.2" strokeLinecap="round" className="animate-trace-pulse-delay" />

          {/* Subtle square accents */}
          <rect x="448" y="156" width="7" height="7" stroke="rgba(139,145,232,0.28)" strokeWidth="1" fill="rgba(116,104,232,0.08)" />
          <rect x="822" y="198" width="7" height="7" stroke="rgba(139,145,232,0.28)" strokeWidth="1" fill="rgba(116,104,232,0.08)" />
        </svg>
      </div>

      {/* Main Content Container vertically centered as a cohesive profile cover */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-[1180px] flex-col justify-center px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Hero Nameplate Column — Staggered smooth entrance */}
          <div className="order-2 text-center lg:order-1 lg:col-span-7 lg:text-left">
            {/* Status Pill */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.04, ease: "easeOut" }}
              className="inline-flex items-center gap-2 rounded-full border border-portfolio-border/80 bg-portfolio-secondary/85 px-3.5 py-1 font-mono text-[11px] font-medium text-portfolio-text"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400/90" />
              <span>{PROFILE_DATA.badgeText}</span>
              <span className="animate-cursor-blink text-portfolio-muted">_</span>
            </motion.div>

            {/* Refined Nameplate Headline */}
            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.1, ease: "easeOut" }}
              className="mt-4 font-mono text-3xl font-bold tracking-tight text-portfolio-text sm:text-[2.6rem] lg:text-[2.95rem] lg:leading-[1.15]"
            >
              <span className="block">{PROFILE_DATA.headlineTop}</span>
              <span className="mt-1 inline-flex items-center">
                <span className="bg-gradient-to-r from-[#A5B4FC] via-[#8B91E8] to-[#61B9E8] bg-clip-text pr-1 text-transparent">
                  {PROFILE_DATA.headlineGradient}
                </span>
                <span
                  aria-hidden="true"
                  className="animate-cursor-blink ml-2 inline-block h-[0.86em] w-[3px] rounded-full bg-portfolio-lavender"
                />
              </span>
            </motion.h1>

            {/* Terminal Subtitle */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: 0.16, ease: "easeOut" }}
              className="mt-3 font-mono text-sm text-portfolio-muted sm:text-[15px]"
            >
              <span className="mr-2 text-portfolio-lavender">&gt;</span>
              {PROFILE_DATA.subtitle}
              <span className="animate-cursor-blink ml-1.5 text-portfolio-muted">_</span>
            </motion.p>

            {/* Primary CTA, View CV, Divider, Social Icons */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: 0.22, ease: "easeOut" }}
              className="mt-6 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start"
            >
              <a
                href="#projects"
                className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-portfolio-primary px-4 py-2 font-mono text-xs font-semibold text-white shadow-[0_6px_18px_-6px_rgba(116,104,232,0.45)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#665BE0] hover:shadow-[0_10px_24px_-6px_rgba(116,104,232,0.65)]"
              >
                <span className="text-indigo-100">&gt;_</span>
                <span>Explore My Work</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <a
                href={PROFILE_DATA.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-portfolio-border bg-portfolio-secondary/85 px-4 py-2 font-mono text-xs font-semibold text-portfolio-text transition duration-200 hover:-translate-y-0.5 hover:border-portfolio-lavender/60 hover:bg-portfolio-card hover:shadow-[0_6px_18px_-6px_rgba(116,104,232,0.3)]"
              >
                <FileText className="h-3.5 w-3.5 text-portfolio-sky" />
                <span>View CV</span>
              </a>

              <span
                aria-hidden="true"
                className="mx-1 hidden h-6 w-[1px] bg-portfolio-border sm:inline-block"
              />

              <div className="flex items-center gap-2">
                <a
                  href={PROFILE_DATA.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-portfolio-border bg-portfolio-secondary/85 text-portfolio-sky transition duration-200 hover:-translate-y-0.5 hover:border-portfolio-lavender/60 hover:text-white hover:shadow-[0_4px_14px_-4px_rgba(97,185,232,0.4)]"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PROFILE_DATA.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-portfolio-border bg-portfolio-secondary/85 text-portfolio-text transition duration-200 hover:-translate-y-0.5 hover:border-portfolio-lavender/60 hover:text-white hover:shadow-[0_4px_14px_-4px_rgba(139,145,232,0.4)]"
                >
                  <Github className="h-3.5 w-3.5" />
                </a>
                <a
                  href={`mailto:${PROFILE_DATA.email}`}
                  aria-label="Email"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-portfolio-border bg-portfolio-secondary/85 text-portfolio-lavender transition duration-200 hover:-translate-y-0.5 hover:border-portfolio-lavender/60 hover:text-white hover:shadow-[0_4px_14px_-4px_rgba(116,104,232,0.4)]"
                >
                  <Mail className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>

            {/* 3 Sleek Focus Pills anchored cleanly to the left column */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.28, ease: "easeOut" }}
              className="mt-7 flex flex-wrap items-center justify-center gap-2.5 border-t border-portfolio-border/50 pt-5 lg:justify-start"
            >
              <a
                href="#research"
                className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-portfolio-border/80 bg-portfolio-secondary/75 py-1.5 pr-3.5 pl-2 backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:border-portfolio-lavender/60 hover:bg-portfolio-card hover:shadow-[0_8px_20px_-8px_rgba(116,104,232,0.45)]"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-portfolio-primary/15 text-portfolio-lavender transition duration-200 group-hover:scale-105 group-hover:bg-portfolio-primary/25">
                  <BrainCircuit className="h-3.5 w-3.5" />
                </span>
                <span className="font-mono text-xs font-semibold tracking-wide text-portfolio-text">
                  AI / ML
                </span>
              </a>

              <a
                href="#certificates"
                className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-portfolio-border/80 bg-portfolio-secondary/75 py-1.5 pr-3.5 pl-2 backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:border-portfolio-lavender/60 hover:bg-portfolio-card hover:shadow-[0_8px_20px_-8px_rgba(116,104,232,0.45)]"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-portfolio-primary/15 text-portfolio-lavender transition duration-200 group-hover:scale-105 group-hover:bg-portfolio-primary/25">
                  <ShieldCheck className="h-3.5 w-3.5" />
                </span>
                <span className="font-mono text-xs font-semibold tracking-wide text-portfolio-text">
                  Cyber Security
                </span>
              </a>

              <a
                href="#about"
                className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-portfolio-border/80 bg-portfolio-secondary/75 py-1.5 pr-3.5 pl-2 backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:border-portfolio-lavender/60 hover:bg-portfolio-card hover:shadow-[0_8px_20px_-8px_rgba(116,104,232,0.45)]"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-portfolio-primary/15 text-portfolio-lavender transition duration-200 group-hover:scale-105 group-hover:bg-portfolio-primary/25">
                  <Cpu className="h-3.5 w-3.5" />
                </span>
                <span className="font-mono text-xs font-semibold tracking-wide text-portfolio-text">
                  System Engineering
                </span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Circular Profile Picture Frame — Gentle reveal + breathing aura */}
          <motion.div
            className="order-1 relative mx-auto flex w-full max-w-[390px] items-center justify-center lg:order-2 lg:col-span-5 lg:justify-end"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.12, ease: "easeOut" }}
          >
            <div className="group relative w-[240px] sm:w-[300px] lg:w-[390px]">
              {/* Subtle breathing ambient indigo halo */}
              <motion.div
                aria-hidden="true"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { scale: [1, 1.04, 1], opacity: [0.5, 0.72, 0.5] }
                }
                transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute -inset-4 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle at 50% 50%, rgba(116, 104, 232, 0.22) 0%, rgba(97, 185, 232, 0.08) 52%, rgba(11, 16, 32, 0) 76%)",
                  filter: "blur(20px)",
                }}
              />

              {/* Circular profile picture frame */}
              <div className="relative rounded-full border border-portfolio-border/85 bg-portfolio-secondary/75 p-1.5 shadow-[0_20px_50px_-16px_rgba(116,104,232,0.3)] backdrop-blur-sm transition duration-300 group-hover:border-portfolio-lavender/55 group-hover:shadow-[0_22px_56px_-14px_rgba(116,104,232,0.45)]">
                <div className="relative aspect-square w-full overflow-hidden rounded-full ring-1 ring-white/10">
                  <img
                    src={PROFILE_DATA.heroPhoto}
                    alt="Atia Sanjida (Oishi) working at her desk"
                    width={2000}
                    height={1331}
                    className="h-full w-full object-cover object-[62%_35%] transition duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-t from-[#0B1020]/15 via-transparent to-transparent"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll to Explore — smooth entrance + gentle float */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.36, ease: "easeOut" }}
        className="relative z-10 mx-auto mt-4 flex w-full max-w-[1180px] items-center justify-center gap-5 px-4 pb-1 sm:px-6 lg:px-8"
      >
        <div className="hidden h-[1px] w-full max-w-[260px] rounded-full bg-gradient-to-r from-transparent via-portfolio-border to-portfolio-lavender/45 sm:block" />
        <button
          type="button"
          onClick={() => {
            const aboutEl = document.getElementById("about");
            if (aboutEl) {
              aboutEl.scrollIntoView({
                behavior: prefersReducedMotion ? "auto" : "smooth",
              });
            }
          }}
          aria-label="Scroll to About section"
          className="group inline-flex shrink-0 cursor-pointer flex-col items-center gap-1 rounded-xl px-2 py-1 text-xs font-medium text-portfolio-muted transition hover:text-portfolio-text focus:outline-none focus-visible:ring-2 focus-visible:ring-portfolio-lavender focus-visible:ring-offset-2 focus-visible:ring-offset-portfolio-bg"
        >
          <Mouse className="animate-chevron-float h-5 w-5 text-portfolio-lavender transition-colors duration-200 group-hover:text-portfolio-sky" />
          <span>Scroll to explore</span>
        </button>
        <div className="hidden h-[1px] w-full max-w-[260px] rounded-full bg-gradient-to-l from-transparent via-portfolio-border to-portfolio-lavender/45 sm:block" />
      </motion.div>
    </section>
  );
}
