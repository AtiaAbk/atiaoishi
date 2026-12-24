"use client";

import React, { useState } from "react";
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
  const [spot, setSpot] = useState({ x: 52, y: 62, hovered: false });

  function handleWindowMove(e: React.MouseEvent<HTMLDivElement>) {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(10, Math.min(90, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(10, Math.min(90, ((e.clientY - rect.top) / rect.height) * 100));
    setSpot({ x, y, hovered: true });
  }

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
                {/* 3 Crisp horizontal parallel lines extending left */}
                <circle cx="8" cy="152" r="1.4" fill="#E879F9" />
                <circle cx="14" cy="152" r="1.4" fill="#E879F9" />
                <line x1="22" y1="152" x2="106" y2="152" stroke="url(#leftHudLine)" strokeWidth="1.5" />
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

              {/* Main Terminal Window Body (Smooth ROUNDED top corners + 45° CHAMFERED bottom corners + Interactive Background) */}
              <div
                onMouseMove={handleWindowMove}
                onMouseLeave={() => setSpot({ x: 52, y: 62, hovered: false })}
                className="group/term relative h-full w-full overflow-hidden bg-[#0A051D]/95 shadow-[0_0_52px_-4px_rgba(168,85,247,0.58)]"
                style={{
                  borderTopLeftRadius: "18px",
                  borderTopRightRadius: "18px",
                  clipPath:
                    "polygon(0 0, 100% 0, 100% calc(100% - 34px), calc(100% - 34px) 100%, 34px 100%, 0 calc(100% - 34px))",
                }}
              >
                {/* Internal crisp purple cyber grid with subtle cursor parallax */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 opacity-85 transition-transform duration-300 ease-out"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(168, 85, 247, 0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(168, 85, 247, 0.16) 1px, transparent 1px)",
                    backgroundSize: "38px 38px",
                    transform: prefersReducedMotion
                      ? undefined
                      : `translate3d(${(spot.x - 52) * -0.14}px, ${(spot.y - 62) * -0.14}px, 0)`,
                  }}
                />

                {/* Cursor-Reactive Interactive Violet/Magenta Spotlight behind portrait */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                  style={{
                    background: `radial-gradient(${spot.hovered ? "250px" : "220px"} circle at ${spot.x}% ${spot.y}%, rgba(192, 132, 252, ${spot.hovered ? "0.46" : "0.34"}) 0%, rgba(236, 72, 153, ${spot.hovered ? "0.2" : "0.12"}) 42%, rgba(10, 5, 29, 0.08) 76%)`,
                  }}
                />

                {/* Interactive Augmented-Glass Identity Detection HUD around portrait */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 420 350"
                  className="pointer-events-none absolute inset-0 z-[15] h-full w-full transition-transform duration-300 ease-out"
                  fill="none"
                  style={{
                    transform: prefersReducedMotion
                      ? undefined
                      : `translate3d(${(spot.x - 52) * 0.08}px, ${(spot.y - 62) * 0.08}px, 0)`,
                  }}
                >
                  {/* Subtle concentric orbital ring behind portrait */}
                  <g transform="translate(216, 198)">
                    <circle
                      r="128"
                      stroke={spot.hovered ? "rgba(192, 132, 252, 0.3)" : "rgba(168, 85, 247, 0.18)"}
                      strokeWidth="1"
                      strokeDasharray="5 9"
                      className="animate-slow-spin origin-center transition-colors duration-300"
                    />
                  </g>

                  {/* Face / Subject Detection Corner Reticle Brackets (cleanly framing head without touching face) */}
                  <g
                    stroke={spot.hovered ? "#38BDF8" : "rgba(56, 189, 248, 0.62)"}
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    className="transition-all duration-300"
                    style={{
                      transformOrigin: "216px 142px",
                      transform: spot.hovered && !prefersReducedMotion ? "scale(0.97)" : "scale(1)",
                    }}
                  >
                    {/* Top-Left Bracket */}
                    <path d="M 148 82 V 68 H 164" />
                    {/* Top-Right Bracket */}
                    <path d="M 268 68 H 284 V 82" />
                    {/* Bottom-Left Bracket */}
                    <path d="M 148 192 V 206 H 164" />
                    {/* Bottom-Right Bracket */}
                    <path d="M 268 206 H 284 V 192" />
                  </g>

                  {/* Thin HUD Leader Lines connecting reticle to Identity Tags */}
                  <path
                    d="M 148 76 L 122 76 L 110 88"
                    stroke={spot.hovered ? "rgba(232, 121, 249, 0.8)" : "rgba(168, 85, 247, 0.48)"}
                    strokeWidth="1"
                  />
                  <circle cx="148" cy="76" r="2" fill="#38BDF8" />

                  <path
                    d="M 284 76 L 306 76 L 316 88"
                    stroke={spot.hovered ? "rgba(56, 189, 248, 0.85)" : "rgba(56, 189, 248, 0.48)"}
                    strokeWidth="1"
                  />
                  <circle cx="284" cy="76" r="2" fill="#38BDF8" />

                  <path
                    d="M 148 198 L 118 198 L 106 210"
                    stroke={spot.hovered ? "rgba(232, 121, 249, 0.78)" : "rgba(168, 85, 247, 0.45)"}
                    strokeWidth="1"
                  />
                  <circle cx="148" cy="198" r="2" fill="#E879F9" />
                </svg>

                {/* Augmented-Glass Highlighted Identity Readout Tags inside Terminal Screen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-3 top-14 bottom-4 z-20 hidden sm:block"
                >
                  {/* Top-Left Detected Identity Tag */}
                  <div
                    className={`absolute top-2 left-1 rounded-lg border px-2.5 py-1.5 font-mono backdrop-blur-md transition duration-300 ${
                      spot.hovered
                        ? "border-purple-400/75 bg-[#160B35]/90 shadow-[0_0_16px_-2px_rgba(168,85,247,0.75)]"
                        : "border-purple-500/45 bg-[#100826]/80 shadow-[0_0_12px_-4px_rgba(168,85,247,0.45)]"
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-[9px] font-semibold tracking-wider text-sky-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.95)]" />
                      <span>ID_MATCH</span>
                    </div>
                    <p className="mt-0.5 text-[10px] font-bold text-white">
                      Atia Sanjida
                    </p>
                    <p className="text-[9px] text-[#E879F9]">
                      ICE • BAUET
                    </p>
                  </div>

                  {/* Top-Right System Detection Status Tag */}
                  <div
                    className={`absolute top-2 right-1 rounded-lg border px-2.5 py-1.5 text-right font-mono backdrop-blur-md transition duration-300 ${
                      spot.hovered
                        ? "border-sky-400/75 bg-[#160B35]/90 shadow-[0_0_16px_-2px_rgba(56,189,248,0.65)]"
                        : "border-sky-400/40 bg-[#100826]/80 shadow-[0_0_12px_-4px_rgba(56,189,248,0.35)]"
                    }`}
                  >
                    <p className="text-[9px] font-semibold tracking-wider text-sky-300">
                      SYS // DETECT
                    </p>
                    <p className="mt-0.5 text-[10px] font-bold text-white">
                      Sec &amp; AI/ML
                    </p>
                  </div>

                  {/* Mid-Left Role Highlight Tag */}
                  <div
                    className={`absolute top-[132px] left-1 rounded-lg border px-2.5 py-1 font-mono backdrop-blur-md transition duration-300 ${
                      spot.hovered
                        ? "border-pink-400/75 bg-[#160B35]/90 shadow-[0_0_16px_-2px_rgba(236,72,153,0.65)]"
                        : "border-purple-500/40 bg-[#100826]/80"
                    }`}
                  >
                    <p className="text-[9px] font-semibold text-purple-200">
                      &gt; <span className="text-[#F0ABFC]">Systems Learner</span>
                    </p>
                  </div>
                </div>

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

                {/* Actual Portrait — slightly larger and prominently framed */}
                <div className="relative z-10 flex h-[calc(100%-44px)] items-end justify-center overflow-hidden">
                  <picture className="flex h-full items-end justify-center">
                    <source srcSet={PROFILE_DATA.portraitWebp} type="image/webp" />
                    <img
                      src={PROFILE_DATA.portraitCutoutPng}
                      alt="Atia Sanjida (Oishi) — B.Sc. in ICE Student at BAUET"
                      width={420}
                      height={525}
                      className="h-[112%] w-auto translate-y-4 scale-[1.06] object-contain drop-shadow-[0_10px_24px_rgba(6,3,18,0.85)]"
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

                {/* Bottom-Left Offset Outer Rail */}
                <path
                  d="M -9 316 V 364 L 28 401 H 152"
                  stroke="#9333EA"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  opacity="0.78"
                />

                {/* Bottom-Right Offset Outer Glowing Rail */}
                <path
                  d="M 272 401 H 420 L 457 364 V 230"
                  stroke="url(#outerRailGrad)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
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
