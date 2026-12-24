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

          {/* Subtle square accents */}
          <rect x="448" y="156" width="7" height="7" stroke="rgba(139,145,232,0.28)" strokeWidth="1" fill="rgba(116,104,232,0.08)" />
          <rect x="822" y="198" width="7" height="7" stroke="rgba(139,145,232,0.28)" strokeWidth="1" fill="rgba(116,104,232,0.08)" />
        </svg>
      </div>

      {/* Main Content Container vertically centered between navbar and bottom scroll button */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-[1320px] flex-col justify-center px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Hero Nameplate Column — Compact, Clean & Eye-Soothing */}
          <motion.div
            className="lg:col-span-7"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-portfolio-border bg-portfolio-secondary/90 px-4 py-1.5 font-mono text-xs font-medium text-portfolio-text">
              <span className="h-2 w-2 rounded-full bg-emerald-400/90" />
              <span>{PROFILE_DATA.badgeText}</span>
              <span className="animate-cursor-blink text-portfolio-muted">_</span>
            </div>

            {/* Refined Nameplate Headline with calm indigo-to-sky gradient */}
            <h1 className="mt-6 font-mono text-3xl font-bold tracking-tight text-portfolio-text sm:text-[2.8rem] lg:text-[3.2rem] lg:leading-[1.16]">
              <span className="block">{PROFILE_DATA.headlineTop}</span>
              <span className="mt-1.5 inline-flex items-center">
                <span className="bg-gradient-to-r from-[#A5B4FC] via-[#8B91E8] to-[#61B9E8] bg-clip-text pr-1 text-transparent">
                  {PROFILE_DATA.headlineGradient}
                </span>
                <span
                  aria-hidden="true"
                  className="animate-cursor-blink ml-2 inline-block h-[0.88em] w-[3px] rounded-full bg-portfolio-lavender"
                />
              </span>
            </h1>

            {/* Terminal Subtitle */}
            <p className="mt-4 font-mono text-sm text-portfolio-muted sm:text-base lg:text-[1.12rem]">
              <span className="mr-2 text-portfolio-lavender">&gt;</span>
              {PROFILE_DATA.subtitle}
              <span className="animate-cursor-blink ml-1.5 text-portfolio-muted">_</span>
            </p>

            {/* Primary CTA, View CV, Divider, Social Icons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-portfolio-primary px-5 py-2.5 font-mono text-xs font-semibold text-white shadow-[0_6px_20px_-6px_rgba(116,104,232,0.5)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#665BE0] sm:text-[13px]"
              >
                <span className="text-indigo-100">&gt;_</span>
                <span>Explore My Work</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <a
                href={PROFILE_DATA.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-portfolio-border bg-portfolio-secondary/85 px-4 py-2.5 font-mono text-xs font-semibold text-portfolio-text transition duration-200 hover:-translate-y-0.5 hover:border-portfolio-lavender/50 hover:bg-portfolio-card sm:text-[13px]"
              >
                <FileText className="h-3.5 w-3.5 text-portfolio-sky" />
                <span>View CV</span>
              </a>

              <span
                aria-hidden="true"
                className="mx-1 hidden h-7 w-[1px] bg-portfolio-border sm:inline-block"
              />

              <div className="flex items-center gap-2.5">
                <a
                  href={PROFILE_DATA.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-portfolio-border bg-portfolio-secondary/85 text-portfolio-sky transition duration-200 hover:-translate-y-0.5 hover:border-portfolio-lavender/50 hover:text-white"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE_DATA.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-portfolio-border bg-portfolio-secondary/85 text-portfolio-text transition duration-200 hover:-translate-y-0.5 hover:border-portfolio-lavender/50 hover:text-white"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${PROFILE_DATA.email}`}
                  aria-label="Email"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-portfolio-border bg-portfolio-secondary/85 text-portfolio-lavender transition duration-200 hover:-translate-y-0.5 hover:border-portfolio-lavender/50 hover:text-white"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Circular Profile Picture Frame */}
          <motion.div
            className="relative mx-auto flex w-full max-w-[380px] items-center justify-center lg:col-span-5 lg:justify-end"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
          >
            <div className="group relative w-[290px] sm:w-[340px] lg:w-[380px]">
              {/* Subtle ambient indigo glow behind circular frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-full opacity-65"
                style={{
                  background:
                    "radial-gradient(circle at 50% 50%, rgba(116, 104, 232, 0.22) 0%, rgba(97, 185, 232, 0.08) 52%, rgba(11, 16, 32, 0) 76%)",
                  filter: "blur(22px)",
                }}
              />

              {/* Circular profile picture frame */}
              <div className="relative rounded-full border border-portfolio-border bg-portfolio-secondary/80 p-2 shadow-card backdrop-blur-sm transition duration-300 group-hover:border-portfolio-lavender/50">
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
                    className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-t from-[#0B1020]/20 via-transparent to-transparent"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 3 Compact Focus Pills — clean, neutral, eye-soothing */}
        <motion.div
          className="mt-10 flex flex-wrap items-center justify-center gap-4 lg:mt-12"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.14, ease: "easeOut" }}
        >
          <a
            href="#research"
            className="group inline-flex cursor-pointer items-center gap-3.5 rounded-full border border-portfolio-border bg-portfolio-secondary/80 py-2.5 pr-5 pl-3 backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:border-portfolio-lavender/50 hover:bg-portfolio-card"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-portfolio-primary/15 text-portfolio-lavender transition duration-200 group-hover:bg-portfolio-primary/25">
              <BrainCircuit className="h-5 w-5" />
            </span>
            <span className="font-mono text-sm font-semibold tracking-wide text-portfolio-text">
              AI / ML
            </span>
          </a>

          <a
            href="#certificates"
            className="group inline-flex cursor-pointer items-center gap-3.5 rounded-full border border-portfolio-border bg-portfolio-secondary/80 py-2.5 pr-5 pl-3 backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:border-portfolio-lavender/50 hover:bg-portfolio-card"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-portfolio-primary/15 text-portfolio-lavender transition duration-200 group-hover:bg-portfolio-primary/25">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <span className="font-mono text-sm font-semibold tracking-wide text-portfolio-text">
              Cyber Security
            </span>
          </a>

          <a
            href="#about"
            className="group inline-flex cursor-pointer items-center gap-3.5 rounded-full border border-portfolio-border bg-portfolio-secondary/80 py-2.5 pr-5 pl-3 backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:border-portfolio-lavender/50 hover:bg-portfolio-card"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-portfolio-primary/15 text-portfolio-lavender transition duration-200 group-hover:bg-portfolio-primary/25">
              <Cpu className="h-5 w-5" />
            </span>
            <span className="font-mono text-sm font-semibold tracking-wide text-portfolio-text">
              System Engineering
            </span>
          </a>
        </motion.div>
      </div>

      {/* Bottom Scroll to Explore — positioned lower near bottom edge */}
      <div className="relative z-10 mx-auto mt-6 flex w-full max-w-[1320px] items-center justify-center gap-5 px-4 pb-1 sm:px-6 lg:px-8">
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
      </div>
    </section>
  );
}
