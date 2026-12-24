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
      className="relative isolate overflow-hidden pt-10 pb-10 sm:pt-14 sm:pb-12"
    >
      {/* VISIBLE Ambient Deep-Violet Background Layer (z-0, NOT -z-10!) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {/* Atmospheric Purple & Magenta Glows matching reference */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(48% 58% at 76% 42%, rgba(147, 51, 234, 0.34) 0%, rgba(5, 3, 15, 0) 72%), radial-gradient(42% 48% at 12% 62%, rgba(109, 40, 217, 0.24) 0%, rgba(5, 3, 15, 0) 72%), radial-gradient(65% 42% at 50% 102%, rgba(168, 85, 247, 0.22) 0%, rgba(5, 3, 15, 0) 72%)",
          }}
        />
        {/* Crisp Subtle Grid */}
        <div
          className="absolute inset-0 opacity-55"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(139, 92, 246, 0.11) 1px, transparent 1px), linear-gradient(to bottom, rgba(139, 92, 246, 0.11) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        {/* Delicate Geometric Circuit Trace Lines & Square Nodes matching reference */}
        <svg
          viewBox="0 0 1440 760"
          fill="none"
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="none"
        >
          {/* Top-left angle trace */}
          <path
            d="M0 34H86L116 4"
            stroke="rgba(168,85,247,0.45)"
            strokeWidth="1.2"
          />
          <path
            d="M0 64H42L64 42H104"
            stroke="rgba(168,85,247,0.28)"
            strokeWidth="1"
          />
          {/* Floating neon square accents */}
          <rect x="448" y="88" width="7" height="7" stroke="rgba(168,85,247,0.6)" strokeWidth="1.2" fill="rgba(168,85,247,0.18)" />
          <rect x="824" y="132" width="8" height="8" stroke="rgba(192,132,252,0.85)" strokeWidth="1.4" fill="rgba(168,85,247,0.3)" />
          <rect x="34" y="340" width="5" height="5" stroke="rgba(168,85,247,0.45)" />
          <rect x="1394" y="542" width="6" height="6" fill="rgba(192,132,252,0.65)" />
          <rect x="92" y="692" width="8" height="8" fill="rgba(192,132,252,0.85)" />
          {/* Bottom-left angled glow traces */}
          <path
            d="M0 622L92 710H150L188 680H265"
            stroke="rgba(168,85,247,0.38)"
            strokeWidth="1.4"
          />
          <path
            d="M0 676L62 738H144"
            stroke="rgba(217,70,239,0.32)"
            strokeWidth="1.2"
          />
          {/* Bottom-right angled glow traces */}
          <path
            d="M1440 606L1342 702H1210L1168 672"
            stroke="rgba(168,85,247,0.42)"
            strokeWidth="1.4"
          />
          <path
            d="M1440 662L1358 742H1216"
            stroke="rgba(217,70,239,0.36)"
            strokeWidth="1.3"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left Hero Nameplate Column — Compact, Minimal & Dynamic */}
          <motion.div
            className="lg:col-span-7"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            {/* Status Pill: B.Sc. in ICE • BAUET _ */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-cyan-400/35 bg-[#0C0820]/90 px-4 py-1.5 font-mono text-xs font-medium text-slate-100 shadow-[0_0_16px_-6px_rgba(34,211,238,0.35)]">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]" />
              <span>{PROFILE_DATA.badgeText}</span>
              <span className="animate-cursor-blink text-slate-300">_</span>
            </div>

            {/* Refined Nameplate Headline */}
            <h1 className="mt-6 font-mono text-3xl font-bold tracking-tight text-white sm:text-[2.75rem] lg:text-[3.1rem] lg:leading-[1.18]">
              <span className="block">{PROFILE_DATA.headlineTop}</span>
              <span className="mt-1.5 inline-flex items-center">
                <span className="bg-gradient-to-r from-[#8B5CF6] via-[#C084FC] to-[#EC4899] bg-clip-text pr-1 text-transparent">
                  {PROFILE_DATA.headlineGradient}
                </span>
                <span
                  aria-hidden="true"
                  className="animate-cursor-blink ml-2 inline-block h-[0.88em] w-[3px] rounded-full bg-[#EC4899] shadow-[0_0_14px_rgba(236,72,153,0.95)]"
                />
              </span>
            </h1>

            {/* Prompt Subtitle */}
            <p className="mt-4 font-mono text-sm text-slate-200/90 sm:text-base lg:text-[1.08rem]">
              <span className="mr-2 text-[#A855F7]">&gt;</span>
              {PROFILE_DATA.subtitle}
              <span className="animate-cursor-blink ml-1.5 text-slate-200">_</span>
            </p>

            {/* Primary CTA, View CV, Vertical Divider, Social Icons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] via-[#A855F7] to-[#EC4899] px-5 py-2.5 font-mono text-xs font-semibold text-white shadow-[0_0_24px_-2px_rgba(217,70,239,0.78)] transition duration-200 hover:-translate-y-0.5 hover:brightness-110 sm:text-[13px]"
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

          {/* Right Column: Terminal Portrait Window matching reference proportions */}
          <motion.div
            className="relative mx-auto flex w-full max-w-[430px] items-center justify-center lg:col-span-5 lg:justify-end"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
          >
            {/* Left-side delicate geometric connector traces */}
            <svg
              aria-hidden="true"
              viewBox="0 0 110 100"
              className="pointer-events-none absolute top-[54%] -left-16 hidden h-24 w-24 -translate-y-1/2 lg:block"
              fill="none"
            >
              <path d="M18 36H88L102 22V2" stroke="rgba(168,85,247,0.48)" strokeWidth="1.2" />
              <path d="M0 48H92" stroke="rgba(168,85,247,0.34)" strokeWidth="1" />
              <path d="M26 60H82L104 82" stroke="rgba(217,70,239,0.42)" strokeWidth="1.2" />
            </svg>

            {/* Right vertical micro dots */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-[-14px] bottom-14 hidden flex-col gap-1.5 lg:flex"
            >
              <span className="h-1 w-1 rounded-full bg-purple-400/70" />
              <span className="h-1 w-1 rounded-full bg-purple-400/50" />
              <span className="h-1 w-1 rounded-full bg-pink-400/60" />
            </div>

            {/* Double-bevel neon terminal frame */}
            <div className="relative w-full max-w-[420px] drop-shadow-[0_0_32px_rgba(168,85,247,0.38)]">
              {/* Outer chamfered glow container */}
              <div
                className="relative overflow-hidden bg-[#0E0724]/95"
                style={{
                  clipPath:
                    "polygon(16px 0, calc(100% - 16px) 0, 100% 16px, 100% calc(100% - 28px), calc(100% - 28px) 100%, 28px 100%, 0 calc(100% - 28px), 0 16px)",
                }}
              >
                {/* Internal subtle cyber grid */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-80"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(168, 85, 247, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(168, 85, 247, 0.14) 1px, transparent 1px)",
                    backgroundSize: "30px 30px",
                  }}
                />
                {/* Inner purple glow behind portrait */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle at 52% 66%, rgba(168, 85, 247, 0.44) 0%, rgba(124, 58, 237, 0.12) 48%, rgba(14, 7, 36, 0.15) 75%)",
                  }}
                />

                {/* Window Title Bar */}
                <div className="relative z-10 flex items-center justify-between border-b border-purple-500/40 bg-[#140B31]/80 px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-[#A855F7]" />
                    <span className="h-3 w-3 rounded-full bg-[#EC4899]" />
                    <span className="h-3 w-3 rounded-full bg-[#38BDF8]" />
                  </div>
                  <span className="font-mono text-xs font-bold text-purple-200/80">
                    &gt;_
                  </span>
                </div>

                {/* Tight, well-framed actual portrait filling window nicely */}
                <div className="relative z-10 flex h-[300px] items-end justify-center overflow-hidden sm:h-[320px]">
                  <picture className="flex h-full items-end justify-center">
                    <source srcSet={PROFILE_DATA.portraitWebp} type="image/webp" />
                    <img
                      src={PROFILE_DATA.portraitCutoutPng}
                      alt="Atia Sanjida (Oishi) — B.Sc. in ICE Student at BAUET"
                      width={380}
                      height={475}
                      className="h-[348px] w-auto translate-y-4 object-contain drop-shadow-[0_12px_26px_rgba(6,3,18,0.85)] sm:h-[372px] sm:translate-y-5"
                    />
                  </picture>
                </div>
              </div>

              {/* Crisp Outer Neon Border SVG matching exact chamfered shape */}
              <svg
                aria-hidden="true"
                viewBox="0 0 420 364"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 z-20 h-full w-full"
                fill="none"
              >
                <defs>
                  <linearGradient id="frameNeonGrad" x1="0" y1="0" x2="420" y2="364" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#A855F7" stopOpacity="0.95" />
                    <stop offset="50%" stopColor="#7C3AED" stopOpacity="0.65" />
                    <stop offset="100%" stopColor="#EC4899" stopOpacity="0.92" />
                  </linearGradient>
                </defs>
                <polygon
                  points="16,1 404,1 419,16 419,336 392,363 28,363 1,336 1,16"
                  stroke="url(#frameNeonGrad)"
                  strokeWidth="1.6"
                />
                {/* Bottom accent bevel highlight */}
                <path
                  d="M110 363H310"
                  stroke="#E879F9"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  opacity="0.7"
                />
              </svg>
            </div>
          </motion.div>
        </div>

        {/* 3 Bottom Highlight Cards — Clean Purple Borders (NO white border bug!) */}
        <motion.div
          className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.14, ease: "easeOut" }}
        >
          <a
            href="#experience"
            className="flex items-center gap-4 rounded-2xl border border-purple-500/35 bg-[#0C071E]/85 px-6 py-4 backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:border-purple-400/70 hover:bg-[#130B2E]/90"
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
            className="flex items-center gap-4 rounded-2xl border border-purple-500/35 bg-[#0C071E]/85 px-6 py-4 backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:border-purple-400/70 hover:bg-[#130B2E]/90"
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
            className="flex items-center gap-4 rounded-2xl border border-purple-500/35 bg-[#0C071E]/85 px-6 py-4 backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:border-purple-400/70 hover:bg-[#130B2E]/90"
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

        {/* Scroll to Explore flanked by sleek purple hairline dividers */}
        <div className="mt-10 flex items-center justify-center gap-4">
          <div className="hidden h-[1.5px] flex-1 max-w-[360px] bg-gradient-to-r from-transparent via-purple-500/55 to-purple-400/80 sm:block" />
          <a
            href="#about"
            className="group inline-flex flex-col items-center gap-1.5 text-xs font-medium text-slate-300 transition hover:text-white"
          >
            <Mouse className="h-6 w-6 text-[#C084FC] transition-transform duration-200 group-hover:translate-y-0.5" />
            <span>Scroll to explore</span>
          </a>
          <div className="hidden h-[1.5px] flex-1 max-w-[360px] bg-gradient-to-l from-transparent via-purple-500/55 to-purple-400/80 sm:block" />
        </div>
      </div>
    </section>
  );
}
