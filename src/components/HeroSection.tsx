"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  FileText,
  FlaskConical,
  Github,
  GraduationCap,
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
      className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden pt-24 pb-8 sm:pt-28 sm:pb-10"
    >
      {/* Full-viewport Atmospheric Deep Violet-Black Grid & Glowing Traces (starts at top:0 behind fixed Navbar) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {/* Multi-layer rich violet/magenta ambient lighting */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(52% 62% at 76% 45%, rgba(168, 85, 247, 0.48) 0%, rgba(107, 33, 168, 0.24) 40%, rgba(5, 3, 15, 0) 75%), radial-gradient(42% 54% at 2% 24%, rgba(139, 92, 246, 0.4) 0%, rgba(5, 3, 15, 0) 70%), radial-gradient(46% 52% at 4% 92%, rgba(168, 85, 247, 0.36) 0%, rgba(5, 3, 15, 0) 72%), radial-gradient(46% 52% at 96% 92%, rgba(192, 38, 211, 0.36) 0%, rgba(5, 3, 15, 0) 72%), radial-gradient(60% 30% at 50% 100%, rgba(217, 70, 239, 0.28) 0%, rgba(5, 3, 15, 0) 72%)",
          }}
        />
        {/* Full-canvas subtle grid */}
        <div
          className="absolute inset-0 opacity-65"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(139, 92, 246, 0.13) 1px, transparent 1px), linear-gradient(to bottom, rgba(139, 92, 246, 0.13) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
          }}
        />

        {/* Corner Circuit Traces with Minimal, Calm Violet Light Pulses */}
        <svg
          viewBox="0 0 1440 820"
          fill="none"
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="none"
        >
          <defs>
            <filter id="neonLineGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Base static traces */}
          <path d="M0 112H62L92 82" stroke="rgba(168,85,247,0.38)" strokeWidth="1.2" />
          <path d="M0 148H82L108 122H165" stroke="rgba(168,85,247,0.24)" strokeWidth="1" />
          <path d="M1440 120H1360L1330 90" stroke="rgba(168,85,247,0.3)" strokeWidth="1.1" />
          <path d="M0 676L98 762H180L215 732H300" stroke="rgba(168,85,247,0.38)" strokeWidth="1.4" />
          <path d="M0 726L72 790H176" stroke="rgba(217,70,239,0.28)" strokeWidth="1.2" />
          <path d="M1440 658L1338 752H1212L1168 720" stroke="rgba(168,85,247,0.4)" strokeWidth="1.4" />
          <path d="M1440 714L1354 794H1208" stroke="rgba(217,70,239,0.3)" strokeWidth="1.2" />

          {/* Minimal, soft outer-to-inner light pulses (only 2 subtle corner paths) */}
          <g filter="url(#neonLineGlow)">
            <path d="M0 676L98 762H180L215 732H300" stroke="#C084FC" strokeWidth="1.4" strokeLinecap="round" className="animate-trace-pulse" />
            <path d="M1440 658L1338 752H1212L1168 720" stroke="#C084FC" strokeWidth="1.4" strokeLinecap="round" className="animate-trace-pulse-delay" />
          </g>

          {/* Floating glowing square nodes */}
          <g filter="url(#neonLineGlow)">
            <rect x="448" y="156" width="8" height="8" stroke="rgba(192,132,252,0.7)" strokeWidth="1.2" fill="rgba(168,85,247,0.22)" />
            <rect x="822" y="198" width="9" height="9" stroke="rgba(232,121,249,0.85)" strokeWidth="1.4" fill="rgba(168,85,247,0.32)" />
            <rect x="18" y="420" width="6" height="6" stroke="rgba(168,85,247,0.5)" />
            <rect x="1392" y="610" width="6" height="6" fill="rgba(232,121,249,0.7)" />
            <rect x="92" y="716" width="9" height="9" fill="rgba(232,121,249,0.85)" />
          </g>
        </svg>
      </div>

      {/* Main Content Container spanning comfortably like the Navbar */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-col justify-center px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Hero Nameplate Column — Compact, Clean & Minimal */}
          <motion.div
            className="lg:col-span-7"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-cyan-400/35 bg-[#0C0820]/90 px-4 py-1.5 font-mono text-xs font-medium text-slate-100 shadow-[0_0_16px_-6px_rgba(34,211,238,0.4)]">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]" />
              <span>{PROFILE_DATA.badgeText}</span>
              <span className="animate-cursor-blink text-slate-300">_</span>
            </div>

            {/* Slightly smaller, refined Nameplate Headline */}
            <h1 className="mt-6 font-mono text-3xl font-bold tracking-tight text-white sm:text-[2.8rem] lg:text-[3.2rem] lg:leading-[1.16]">
              <span className="block">{PROFILE_DATA.headlineTop}</span>
              <span className="mt-1.5 inline-flex items-center">
                <span className="bg-gradient-to-r from-[#8B5CF6] via-[#C084FC] to-[#EC4899] bg-clip-text pr-1 text-transparent">
                  {PROFILE_DATA.headlineGradient}
                </span>
                <span
                  aria-hidden="true"
                  className="animate-cursor-blink ml-2 inline-block h-[0.88em] w-[3px] rounded-full bg-[#EC4899] shadow-[0_0_14px_rgba(236,72,153,1)]"
                />
              </span>
            </h1>

            {/* Terminal Subtitle */}
            <p className="mt-4 font-mono text-sm text-slate-200/95 sm:text-base lg:text-[1.12rem]">
              <span className="mr-2 text-[#A855F7]">&gt;</span>
              {PROFILE_DATA.subtitle}
              <span className="animate-cursor-blink ml-1.5 text-slate-200">_</span>
            </p>

            {/* Primary CTA, View CV, Divider, Social Icons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] via-[#A855F7] to-[#EC4899] px-5 py-2.5 font-mono text-xs font-semibold text-white shadow-[0_0_24px_-2px_rgba(217,70,239,0.75)] transition duration-200 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_0_32px_0px_rgba(236,72,153,0.92)] sm:text-[13px]"
              >
                <span className="text-purple-100">&gt;_</span>
                <span>Explore My Work</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <a
                href={PROFILE_DATA.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-purple-500/45 bg-[#0D0721]/90 px-4 py-2.5 font-mono text-xs font-semibold text-slate-100 transition duration-200 hover:-translate-y-0.5 hover:border-purple-400 hover:bg-[#190F3A] hover:shadow-[0_0_18px_-4px_rgba(168,85,247,0.65)] sm:text-[13px]"
              >
                <FileText className="h-3.5 w-3.5 text-sky-400" />
                <span>View CV</span>
              </a>

              <span
                aria-hidden="true"
                className="mx-1 hidden h-7 w-[1px] bg-purple-500/45 sm:inline-block"
              />

              <div className="flex items-center gap-2.5">
                <a
                  href={PROFILE_DATA.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-purple-500/45 bg-[#0D0721]/90 text-sky-400 transition duration-200 hover:-translate-y-0.5 hover:border-purple-400 hover:text-white hover:shadow-[0_0_16px_-2px_rgba(168,85,247,0.65)]"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE_DATA.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-purple-500/45 bg-[#0D0721]/90 text-slate-100 transition duration-200 hover:-translate-y-0.5 hover:border-purple-400 hover:text-white hover:shadow-[0_0_16px_-2px_rgba(168,85,247,0.65)]"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${PROFILE_DATA.email}`}
                  aria-label="Email"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-purple-500/45 bg-[#0D0721]/90 text-[#E879F9] transition duration-200 hover:-translate-y-0.5 hover:border-purple-400 hover:text-white hover:shadow-[0_0_16px_-2px_rgba(236,72,153,0.65)]"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Exact Terminal Portrait Window matching reference proportions, distances & lighting */}
          <motion.div
            className="relative mx-auto flex w-full max-w-[460px] items-center justify-center lg:col-span-5 lg:justify-end"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
          >
            {/* Outer wrapper matching exact aspect & HUD spacing */}
            <div className="relative aspect-[450/392] w-full max-w-[450px]">
              {/* Soft Breathing Ambient Terminal Aura */}
              <div
                aria-hidden="true"
                className="animate-terminal-aura pointer-events-none absolute -inset-6 rounded-[32px]"
                style={{
                  background:
                    "radial-gradient(circle at 52% 58%, rgba(147, 51, 234, 0.38) 0%, rgba(192, 38, 211, 0.14) 48%, rgba(5, 3, 15, 0) 74%)",
                  filter: "blur(24px)",
                }}
              />

              {/* Left-side Detailed HUD Connector Graphic — exact height, distance & lines from reference */}
              <svg
                aria-hidden="true"
                viewBox="0 0 180 260"
                className="pointer-events-none absolute top-[6%] -left-[150px] hidden h-[250px] w-[172px] lg:block"
                fill="none"
              >
                <defs>
                  <linearGradient id="leftHudLine" x1="26" y1="186" x2="152" y2="186" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#E879F9" />
                    <stop offset="55%" stopColor="#A855F7" />
                    <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.25" />
                  </linearGradient>
                </defs>
                {/* Floating hollow square upper-left */}
                <rect x="64" y="12" width="9" height="9" rx="1" stroke="#A855F7" strokeWidth="1.5" fill="rgba(168,85,247,0.16)" />
                {/* Tall angled vertical outer rail aligned to upper-mid left of terminal */}
                <path
                  d="M 138 72 L 154 56 V 176"
                  stroke="rgba(168,85,247,0.8)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                {/* Dashed inner vertical line beside rail */}
                <path
                  d="M 161 78 V 168"
                  stroke="rgba(192,132,252,0.55)"
                  strokeWidth="1.3"
                  strokeDasharray="6 4"
                />
                {/* 3 Crisp horizontal parallel lines extending left with •• dots */}
                <circle cx="14" cy="186" r="1.4" fill="#E879F9" />
                <circle cx="20" cy="186" r="1.4" fill="#E879F9" />
                <line x1="28" y1="186" x2="156" y2="186" stroke="url(#leftHudLine)" strokeWidth="1.6" />
                <line x1="66" y1="196" x2="158" y2="196" stroke="rgba(168,85,247,0.48)" strokeWidth="1.2" />
                <line x1="52" y1="204" x2="136" y2="204" stroke="rgba(168,85,247,0.28)" strokeWidth="1" />
                {/* Tiny hollow rectangle near bottom-right of connector */}
                <rect x="148" y="206" width="10" height="6" rx="1" stroke="rgba(168,85,247,0.48)" strokeWidth="1" />
              </svg>

              {/* Main Terminal Window Body (Smooth ROUNDED top corners + 45° CHAMFERED bottom corners) */}
              <div
                className="relative h-full w-full overflow-hidden bg-[#08041A]/95 shadow-[0_0_46px_-6px_rgba(147,51,234,0.52)]"
                style={{
                  borderTopLeftRadius: "18px",
                  borderTopRightRadius: "18px",
                  clipPath:
                    "polygon(0 0, 100% 0, 100% calc(100% - 34px), calc(100% - 34px) 100%, 34px 100%, 0 calc(100% - 34px))",
                }}
              >
                {/* Clean crisp purple cyber grid */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-90"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(168, 85, 247, 0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(168, 85, 247, 0.16) 1px, transparent 1px)",
                    backgroundSize: "42px 42px",
                  }}
                />
                {/* Rich purple-magenta radial lighting behind portrait */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(ellipse 68% 64% at 54% 72%, rgba(168, 85, 247, 0.52) 0%, rgba(147, 51, 234, 0.22) 48%, rgba(8, 4, 26, 0.08) 76%)",
                  }}
                />

                {/* Top Window Title Bar */}
                <div className="relative z-10 flex items-center justify-between border-b border-purple-500/50 bg-[#12092E]/88 px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <span className="h-3.5 w-3.5 rounded-full bg-[#9333EA] shadow-[0_0_8px_rgba(147,51,234,0.85)]" />
                    <span className="h-3.5 w-3.5 rounded-full bg-[#EC4899] shadow-[0_0_8px_rgba(236,72,153,0.85)]" />
                    <span className="h-3.5 w-3.5 rounded-full bg-[#60A5FA] shadow-[0_0_8px_rgba(96,165,250,0.85)]" />
                  </div>
                  <span className="font-mono text-xs font-bold tracking-wider text-purple-200/85">
                    &gt;_
                  </span>
                </div>

                {/* Actual Portrait — clean, prominent, flush to bottom border */}
                <div className="relative z-10 flex h-[calc(100%-44px)] items-end justify-center overflow-hidden">
                  <picture className="flex h-full items-end justify-center">
                    <source srcSet={PROFILE_DATA.portraitWebp} type="image/webp" />
                    <img
                      src={PROFILE_DATA.portraitCutoutPng}
                      alt="Atia Sanjida (Oishi) — B.Sc. in ICE Student at BAUET"
                      width={420}
                      height={525}
                      className="h-[108%] w-auto translate-y-3 scale-[1.03] object-contain drop-shadow-[0_10px_24px_rgba(6,3,18,0.85)]"
                    />
                  </picture>
                </div>
              </div>

              {/* Exact Asymmetric Rounded-Top + Chamfered-Bottom Neon Border + Exact Outer Offset Rails */}
              <svg
                aria-hidden="true"
                viewBox="-14 -6 478 418"
                preserveAspectRatio="none"
                className="pointer-events-none absolute -top-[6px] -right-[14px] -bottom-[20px] -left-[14px] z-20 h-[calc(100%+26px)] w-[calc(100%+28px)]"
                fill="none"
              >
                <defs>
                  <linearGradient id="exactTermBorder" x1="0" y1="0" x2="450" y2="392" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#A855F7" stopOpacity="0.95" />
                    <stop offset="50%" stopColor="#7C3AED" stopOpacity="0.72" />
                    <stop offset="100%" stopColor="#C026D3" stopOpacity="0.95" />
                  </linearGradient>
                  <linearGradient id="outerRailGrad" x1="230" y1="402" x2="460" y2="210" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#A855F7" stopOpacity="0.85" />
                    <stop offset="55%" stopColor="#D946EF" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#9333EA" stopOpacity="0.75" />
                  </linearGradient>
                </defs>

                {/* Primary Frame: Smooth rounded top corners (r=18) + 45° chamfered bottom corners */}
                <path
                  d="M 18 1 H 432 A 17 17 0 0 1 449 18 V 358 L 416 391 H 34 L 1 358 V 18 A 17 17 0 0 1 18 1 Z"
                  stroke="url(#exactTermBorder)"
                  strokeWidth="1.8"
                />

                {/* Bottom-Left Offset Outer Rail — close ~9px gap hugging side & chamfer */}
                <path
                  d="M -9 248 V 363 L 30 402 H 158"
                  stroke="#9333EA"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  opacity="0.78"
                />

                {/* Bottom-Right Offset Outer Glowing Rail with vertical break for 3 micro dots */}
                <path
                  d="M 244 402 H 421 L 459 364 V 334"
                  stroke="url(#outerRailGrad)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <circle cx="459" cy="316" r="1.8" fill="#E879F9" />
                <circle cx="459" cy="322" r="1.8" fill="#C084FC" />
                <circle cx="459" cy="328" r="1.8" fill="#A855F7" />
                <path
                  d="M 459 306 V 206"
                  stroke="url(#outerRailGrad)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  opacity="0.85"
                />
              </svg>
            </div>
          </motion.div>
        </div>

        {/* 3 Bottom Highlight Cards aligned with navbar width */}
        <motion.div
          className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3 lg:mt-14"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.14, ease: "easeOut" }}
        >
          <a
            href="#experience"
            className="group flex min-h-[76px] cursor-pointer items-center gap-4 rounded-2xl border border-purple-500/35 bg-[#0C071E]/85 px-6 py-4 backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:border-purple-400/80 hover:bg-[#140B33]/90 hover:shadow-[0_10px_28px_-8px_rgba(168,85,247,0.48)]"
          >
            <GraduationCap className="h-8 w-8 shrink-0 text-[#A855F7] transition duration-200 group-hover:scale-110 group-hover:text-[#C084FC]" />
            <div>
              <p className="font-mono text-sm font-semibold text-white">
                {PROFILE_DATA.academicStatus}
              </p>
              <p className="mt-0.5 font-mono text-xs text-slate-400 group-hover:text-slate-300">
                B.Sc. in ICE, BAUET
              </p>
            </div>
          </a>

          <a
            href="#certificates"
            className="group flex min-h-[76px] cursor-pointer items-center gap-4 rounded-2xl border border-purple-500/35 bg-[#0C071E]/85 px-6 py-4 backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:border-purple-400/80 hover:bg-[#140B33]/90 hover:shadow-[0_10px_28px_-8px_rgba(168,85,247,0.48)]"
          >
            <ShieldCheck className="h-8 w-8 shrink-0 text-[#A855F7] transition duration-200 group-hover:scale-110 group-hover:text-[#C084FC]" />
            <div>
              <p className="font-mono text-sm font-semibold text-white">
                Cybersecurity
              </p>
              <p className="mt-0.5 font-mono text-xs text-slate-400 group-hover:text-slate-300">
                Security Research &amp; Learning
              </p>
            </div>
          </a>

          <a
            href="#research"
            className="group flex min-h-[76px] cursor-pointer items-center gap-4 rounded-2xl border border-purple-500/35 bg-[#0C071E]/85 px-6 py-4 backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:border-purple-400/80 hover:bg-[#140B33]/90 hover:shadow-[0_10px_28px_-8px_rgba(168,85,247,0.48)]"
          >
            <FlaskConical className="h-8 w-8 shrink-0 text-[#A855F7] transition duration-200 group-hover:scale-110 group-hover:text-[#C084FC]" />
            <div>
              <p className="font-mono text-sm font-semibold text-white">
                Research
              </p>
              <p className="mt-0.5 font-mono text-xs text-slate-400 group-hover:text-slate-300">
                BAUET &amp; LezyLabs
              </p>
            </div>
          </a>
        </motion.div>
      </div>

      {/* Bottom Scroll to Explore matching uploaded bottom reference cleanly */}
      <div className="relative z-10 mx-auto mt-10 flex w-full max-w-[1320px] items-center justify-center gap-5 px-4 sm:mt-12 sm:px-6 lg:px-8">
        <div className="hidden h-[1.5px] w-full max-w-[260px] rounded-full bg-gradient-to-r from-transparent via-purple-500/40 to-purple-400/75 sm:block" />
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
          className="group inline-flex shrink-0 cursor-pointer flex-col items-center gap-1.5 rounded-xl px-2 py-1 text-xs font-medium text-slate-300 transition hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c084fc] focus-visible:ring-offset-2 focus-visible:ring-offset-[#05030F]"
        >
          <Mouse className="animate-chevron-float h-6 w-6 text-[#C084FC] transition-colors duration-200 group-hover:text-[#E879F9]" />
          <span>Scroll to explore</span>
        </button>
        <div className="hidden h-[1.5px] w-full max-w-[260px] rounded-full bg-gradient-to-l from-transparent via-purple-500/40 to-purple-400/75 sm:block" />
      </div>
    </section>
  );
}
