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

        {/* Corner Circuit Traces with Animated Traveling Light Pulses */}
        <svg
          viewBox="0 0 1440 820"
          fill="none"
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="none"
        >
          <defs>
            <filter id="neonLineGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2.8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <linearGradient id="pulsePinkPurple" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="50%" stopColor="#E879F9" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>

          {/* Base static traces */}
          <path d="M0 112H62L92 82" stroke="rgba(168,85,247,0.42)" strokeWidth="1.2" />
          <path d="M0 148H82L108 122H165" stroke="rgba(168,85,247,0.28)" strokeWidth="1" />
          <path d="M1440 120H1360L1330 90" stroke="rgba(168,85,247,0.34)" strokeWidth="1.1" />
          <path d="M0 676L98 762H180L215 732H300" stroke="rgba(168,85,247,0.44)" strokeWidth="1.5" />
          <path d="M0 726L72 790H176" stroke="rgba(217,70,239,0.36)" strokeWidth="1.3" />
          <path d="M1440 658L1338 752H1212L1168 720" stroke="rgba(168,85,247,0.48)" strokeWidth="1.5" />
          <path d="M1440 714L1354 794H1208" stroke="rgba(217,70,239,0.38)" strokeWidth="1.3" />

          {/* Traveling light pulse overlays */}
          <g filter="url(#neonLineGlow)">
            <path d="M0 112H62L92 82" stroke="url(#pulsePinkPurple)" strokeWidth="2" strokeLinecap="round" className="animate-trace-pulse" />
            <path d="M1440 120H1360L1330 90" stroke="url(#pulsePinkPurple)" strokeWidth="1.8" strokeLinecap="round" className="animate-trace-pulse-delay" />
            <path d="M0 676L98 762H180L215 732H300" stroke="url(#pulsePinkPurple)" strokeWidth="2.2" strokeLinecap="round" className="animate-trace-pulse-slow" />
            <path d="M0 726L72 790H176" stroke="#E879F9" strokeWidth="1.8" strokeLinecap="round" className="animate-trace-pulse-delay" />
            <path d="M1440 658L1338 752H1212L1168 720" stroke="url(#pulsePinkPurple)" strokeWidth="2.2" strokeLinecap="round" className="animate-trace-pulse" />
            <path d="M1440 714L1354 794H1208" stroke="#E879F9" strokeWidth="1.8" strokeLinecap="round" className="animate-trace-pulse-slow" />
          </g>

          {/* Floating glowing square nodes */}
          <g filter="url(#neonLineGlow)">
            <rect x="448" y="156" width="8" height="8" stroke="rgba(192,132,252,0.8)" strokeWidth="1.2" fill="rgba(168,85,247,0.28)" />
            <rect x="822" y="198" width="9" height="9" stroke="rgba(232,121,249,0.95)" strokeWidth="1.4" fill="rgba(168,85,247,0.45)" />
            <rect x="18" y="420" width="6" height="6" stroke="rgba(168,85,247,0.6)" />
            <rect x="1392" y="610" width="6" height="6" fill="rgba(232,121,249,0.85)" />
            <rect x="92" y="716" width="9" height="9" fill="rgba(232,121,249,0.95)" />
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
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] via-[#A855F7] to-[#EC4899] px-5 py-2.5 font-mono text-xs font-semibold text-white shadow-[0_0_26px_-2px_rgba(217,70,239,0.82)] transition duration-200 hover:-translate-y-0.5 hover:brightness-110 sm:text-[13px]"
              >
                <span className="text-purple-100">&gt;_</span>
                <span>Explore My Work</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <a
                href={PROFILE_DATA.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-purple-500/45 bg-[#0D0721]/90 px-4 py-2.5 font-mono text-xs font-semibold text-slate-100 transition duration-200 hover:-translate-y-0.5 hover:border-purple-400 hover:bg-[#190F3A] sm:text-[13px]"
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
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-purple-500/45 bg-[#0D0721]/90 text-sky-400 transition duration-200 hover:-translate-y-0.5 hover:border-purple-400 hover:text-white"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE_DATA.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-purple-500/45 bg-[#0D0721]/90 text-slate-100 transition duration-200 hover:-translate-y-0.5 hover:border-purple-400 hover:text-white"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${PROFILE_DATA.email}`}
                  aria-label="Email"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-purple-500/45 bg-[#0D0721]/90 text-[#E879F9] transition duration-200 hover:-translate-y-0.5 hover:border-purple-400 hover:text-white"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Exact Terminal Portrait Window matching zoomed reference */}
          <motion.div
            className="relative mx-auto flex w-full max-w-[445px] items-center justify-center lg:col-span-5 lg:justify-end"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
          >
            {/* Outer wrapper giving room for the HUD brackets, outer offset rails & breathing neon aura */}
            <div className="relative aspect-[448/392] w-full max-w-[448px]">
              {/* Soft Breathing Ambient Terminal Aura */}
              <div
                aria-hidden="true"
                className="animate-terminal-aura pointer-events-none absolute -inset-7 rounded-[36px]"
                style={{
                  background:
                    "radial-gradient(circle at 52% 55%, rgba(168, 85, 247, 0.42) 0%, rgba(192, 38, 211, 0.18) 45%, rgba(5, 3, 15, 0) 72%)",
                  filter: "blur(26px)",
                }}
              />
              {/* Left-side Detailed HUD Connector Graphic (vertical bracket + dashed bar + 3 horizontal lines + hollow squares) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 130 220"
                className="pointer-events-none absolute top-[18%] -left-[98px] hidden h-[210px] w-[124px] lg:block"
                fill="none"
              >
                {/* Floating hollow square upper-left */}
                <rect x="34" y="6" width="8" height="8" rx="1" stroke="#A855F7" strokeWidth="1.5" fill="rgba(168,85,247,0.12)" />
                {/* Angled vertical outer rail */}
                <path
                  d="M96 52L108 40V146"
                  stroke="rgba(168,85,247,0.75)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                {/* Inner dashed vertical line beside rail */}
                <path
                  d="M115 62V138"
                  stroke="rgba(192,132,252,0.55)"
                  strokeWidth="1.3"
                  strokeDasharray="6 4"
                />
                {/* 3 Crisp horizontal parallel lines extending left + animated pulse */}
                <circle cx="8" cy="152" r="1.4" fill="#E879F9" />
                <circle cx="14" cy="152" r="1.4" fill="#E879F9" />
                <line x1="22" y1="152" x2="106" y2="152" stroke="url(#leftHudLine)" strokeWidth="1.5" />
                <line x1="22" y1="152" x2="106" y2="152" stroke="#F0ABFC" strokeWidth="2.2" strokeLinecap="round" className="animate-trace-pulse" />
                <line x1="46" y1="162" x2="112" y2="162" stroke="rgba(168,85,247,0.45)" strokeWidth="1.2" />
                <line x1="36" y1="170" x2="98" y2="170" stroke="rgba(168,85,247,0.28)" strokeWidth="1" />
                {/* Tiny hollow square near bottom of connector */}
                <rect x="106" y="171" width="9" height="6" rx="1" stroke="rgba(168,85,247,0.45)" strokeWidth="1" />
                <defs>
                  <linearGradient id="leftHudLine" x1="22" y1="152" x2="106" y2="152" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#E879F9" />
                    <stop offset="65%" stopColor="#A855F7" />
                    <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.2" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Main Terminal Window Body (Smooth ROUNDED top corners + 45° CHAMFERED bottom corners + Premium Neon Glow) */}
              <div
                className="relative h-full w-full overflow-hidden bg-[#0A051D]/95 shadow-[0_0_52px_-4px_rgba(168,85,247,0.58)]"
                style={{
                  borderTopLeftRadius: "18px",
                  borderTopRightRadius: "18px",
                  clipPath:
                    "polygon(0 0, 100% 0, 100% calc(100% - 34px), calc(100% - 34px) 100%, 34px 100%, 0 calc(100% - 34px))",
                }}
              >
                {/* Internal crisp purple cyber grid */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-85"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(168, 85, 247, 0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(168, 85, 247, 0.16) 1px, transparent 1px)",
                    backgroundSize: "38px 38px",
                  }}
                />
                {/* Vertical-ellipse violet/magenta core glow behind portrait */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(ellipse 62% 68% at 54% 64%, rgba(168, 85, 247, 0.46) 0%, rgba(126, 34, 206, 0.2) 45%, rgba(10, 5, 29, 0.08) 76%)",
                  }}
                />

                {/* Top Window Title Bar */}
                <div className="relative z-10 flex items-center justify-between border-b border-purple-500/50 bg-[#12092E]/88 px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <span className="h-3.5 w-3.5 rounded-full bg-[#9333EA] shadow-[0_0_8px_rgba(147,51,234,0.8)]" />
                    <span className="h-3.5 w-3.5 rounded-full bg-[#EC4899] shadow-[0_0_8px_rgba(236,72,153,0.8)]" />
                    <span className="h-3.5 w-3.5 rounded-full bg-[#60A5FA] shadow-[0_0_8px_rgba(96,165,250,0.8)]" />
                  </div>
                  <span className="font-mono text-xs font-bold tracking-wider text-purple-200/85">
                    &gt;_
                  </span>
                </div>

                {/* Actual Portrait cleanly framed from below title bar down to bottom border */}
                <div className="relative z-10 flex h-[calc(100%-44px)] items-end justify-center overflow-hidden">
                  <picture className="flex h-full items-end justify-center">
                    <source srcSet={PROFILE_DATA.portraitWebp} type="image/webp" />
                    <img
                      src={PROFILE_DATA.portraitCutoutPng}
                      alt="Atia Sanjida (Oishi) — B.Sc. in ICE Student at BAUET"
                      width={390}
                      height={488}
                      className="h-[104%] w-auto translate-y-2 object-contain drop-shadow-[0_10px_24px_rgba(6,3,18,0.85)]"
                    />
                  </picture>
                </div>
              </div>

              {/* Exact Asymmetric Rounded-Top + Chamfered-Bottom Neon Border + Double Outer Rail Bracket */}
              <svg
                aria-hidden="true"
                viewBox="-14 -6 476 416"
                preserveAspectRatio="none"
                className="pointer-events-none absolute -top-[6px] -right-[14px] -bottom-[18px] -left-[14px] z-20 h-[calc(100%+24px)] w-[calc(100%+28px)]"
                fill="none"
              >
                <defs>
                  <linearGradient id="exactTermBorder" x1="0" y1="0" x2="448" y2="392" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#A855F7" stopOpacity="0.95" />
                    <stop offset="50%" stopColor="#7C3AED" stopOpacity="0.72" />
                    <stop offset="100%" stopColor="#C026D3" stopOpacity="0.95" />
                  </linearGradient>
                  <linearGradient id="outerRailGrad" x1="0" y1="360" x2="462" y2="250" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#A855F7" stopOpacity="0.85" />
                    <stop offset="55%" stopColor="#D946EF" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#9333EA" stopOpacity="0.75" />
                  </linearGradient>
                </defs>

                {/* Primary Frame: Smooth rounded top corners (r=18) + 45° chamfered bottom corners */}
                <path
                  d="M 18 1 H 430 A 17 17 0 0 1 447 18 V 358 L 414 391 H 34 L 1 358 V 18 A 17 17 0 0 1 18 1 Z"
                  stroke="url(#exactTermBorder)"
                  strokeWidth="1.8"
                />

                {/* Bottom-Left Offset Outer Rail + Light Pulse */}
                <path
                  d="M -9 316 V 364 L 28 401 H 152"
                  stroke="#9333EA"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  opacity="0.78"
                />
                <path
                  d="M -9 316 V 364 L 28 401 H 152"
                  stroke="#F0ABFC"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  className="animate-trace-pulse-delay"
                />

                {/* Bottom-Right Offset Outer Glowing Rail + Light Pulse */}
                <path
                  d="M 272 401 H 420 L 457 364 V 230"
                  stroke="url(#outerRailGrad)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <path
                  d="M 272 401 H 420 L 457 364 V 230"
                  stroke="#F0ABFC"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  className="animate-trace-pulse"
                />

                {/* Primary Frame Subtle Light Pulse */}
                <path
                  d="M 18 1 H 430 A 17 17 0 0 1 447 18 V 358 L 414 391 H 34 L 1 358 V 18 A 17 17 0 0 1 18 1 Z"
                  stroke="#E879F9"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  className="animate-trace-pulse-slow"
                  opacity="0.85"
                />

                {/* 3 Vertical Glowing Micro Dots on Right Outer Edge */}
                <circle cx="457" cy="300" r="2" fill="#E879F9" />
                <circle cx="457" cy="310" r="2" fill="#A855F7" />
                <circle cx="457" cy="320" r="2" fill="#C084FC" />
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
            className="flex min-h-[76px] items-center gap-4 rounded-2xl border border-purple-500/35 bg-[#0C071E]/85 px-6 py-4 backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:border-purple-400/75 hover:bg-[#130B2E]/90"
          >
            <GraduationCap className="h-8 w-8 shrink-0 text-[#A855F7]" />
            <div>
              <p className="font-mono text-sm font-semibold text-white">
                {PROFILE_DATA.academicStatus}
              </p>
              <p className="mt-0.5 font-mono text-xs text-slate-400">
                B.Sc. in ICE, BAUET
              </p>
            </div>
          </a>

          <a
            href="#certificates"
            className="flex min-h-[76px] items-center gap-4 rounded-2xl border border-purple-500/35 bg-[#0C071E]/85 px-6 py-4 backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:border-purple-400/75 hover:bg-[#130B2E]/90"
          >
            <ShieldCheck className="h-8 w-8 shrink-0 text-[#A855F7]" />
            <div>
              <p className="font-mono text-sm font-semibold text-white">
                Cybersecurity
              </p>
              <p className="mt-0.5 font-mono text-xs text-slate-400">
                Security Research &amp; Learning
              </p>
            </div>
          </a>

          <a
            href="#research"
            className="flex min-h-[76px] items-center gap-4 rounded-2xl border border-purple-500/35 bg-[#0C071E]/85 px-6 py-4 backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:border-purple-400/75 hover:bg-[#130B2E]/90"
          >
            <FlaskConical className="h-8 w-8 shrink-0 text-[#A855F7]" />
            <div>
              <p className="font-mono text-sm font-semibold text-white">
                Research
              </p>
              <p className="mt-0.5 font-mono text-xs text-slate-400">
                BAUET &amp; LezyLabs
              </p>
            </div>
          </a>
        </motion.div>
      </div>

      {/* Bottom Scroll to Explore matching uploaded bottom reference with animated light glide */}
      <div className="relative z-10 mx-auto mt-10 flex w-full max-w-[1320px] items-center justify-center gap-5 px-4 sm:mt-12 sm:px-6 lg:px-8">
        <div className="relative hidden h-[1.5px] w-full max-w-[260px] overflow-hidden rounded-full bg-gradient-to-r from-transparent via-purple-500/45 to-purple-400/80 sm:block">
          <span
            aria-hidden="true"
            className="animate-line-glide-left absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-[#E879F9] to-transparent"
          />
        </div>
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
          className="group inline-flex shrink-0 flex-col items-center gap-1.5 rounded-xl px-2 py-1 text-xs font-medium text-slate-300 transition hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c084fc] focus-visible:ring-offset-2 focus-visible:ring-offset-[#05030F]"
        >
          <Mouse className="animate-chevron-float h-6 w-6 text-[#C084FC]" />
          <span>Scroll to explore</span>
        </button>
        <div className="relative hidden h-[1.5px] w-full max-w-[260px] overflow-hidden rounded-full bg-gradient-to-l from-transparent via-purple-500/45 to-purple-400/80 sm:block">
          <span
            aria-hidden="true"
            className="animate-line-glide-right absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-[#E879F9] to-transparent"
          />
        </div>
      </div>
    </section>
  );
}
