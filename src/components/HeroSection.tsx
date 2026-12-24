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
      className="relative overflow-hidden pt-10 pb-12 sm:pt-14 sm:pb-16"
    >
      {/* Minimal Deep Violet-Indigo Background with Subtle Grid & Trace Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(50% 50% at 75% 44%, rgba(168, 85, 247, 0.22) 0%, rgba(7, 4, 20, 0) 72%), radial-gradient(42% 42% at 18% 58%, rgba(124, 58, 237, 0.14) 0%, rgba(7, 4, 20, 0) 70%), radial-gradient(60% 35% at 50% 100%, rgba(192, 38, 211, 0.14) 0%, rgba(7, 4, 20, 0) 70%)",
          }}
        />
        <div className="bg-cyber-grid absolute inset-0 opacity-55" />

        <svg
          viewBox="0 0 1440 820"
          fill="none"
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 78H110L138 50H230"
            stroke="rgba(168,85,247,0.32)"
            strokeWidth="1.2"
          />
          <rect x="448" y="132" width="5" height="5" stroke="rgba(168,85,247,0.55)" />
          <rect x="816" y="160" width="5" height="5" fill="rgba(168,85,247,0.65)" />
          <rect x="52" y="548" width="5" height="5" stroke="rgba(168,85,247,0.45)" />
          <rect x="1392" y="610" width="5" height="5" fill="rgba(236,72,153,0.55)" />
          <path
            d="M0 790L90 760H250L280 780H560"
            stroke="rgba(168,85,247,0.4)"
            strokeWidth="1.4"
          />
          <path
            d="M880 780H1160L1210 745H1360L1440 770"
            stroke="rgba(168,85,247,0.4)"
            strokeWidth="1.4"
          />
        </svg>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left Hero Nameplate Column — Compact, Minimal, Balanced */}
          <motion.div
            className="lg:col-span-7"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: "easeOut" }}
          >
            {/* Compact Status Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/35 bg-[#120A2A]/90 px-3.5 py-1 font-mono text-[11px] font-medium text-slate-200 sm:text-xs">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]" />
              <span>{PROFILE_DATA.badgeText}</span>
              <span className="animate-cursor-blink text-purple-400">_</span>
            </div>

            {/* Refined, Slightly Smaller Nameplate Headline */}
            <h1 className="mt-5 font-mono text-3xl font-bold tracking-tight text-white sm:text-[2.65rem] lg:text-[2.95rem] lg:leading-[1.15]">
              <span className="block">{PROFILE_DATA.headlineTop}</span>
              <span className="mt-1.5 inline-flex items-center gap-2.5 bg-gradient-to-r from-[#8B5CF6] via-[#C084FC] to-[#EC4899] bg-clip-text text-transparent">
                <span>{PROFILE_DATA.headlineGradient}</span>
                <span
                  aria-hidden="true"
                  className="animate-cursor-blink inline-block h-[0.88em] w-[3px] rounded-full bg-[#EC4899] shadow-[0_0_10px_rgba(236,72,153,0.85)]"
                />
              </span>
            </h1>

            {/* Minimal Terminal Subtitle */}
            <p className="mt-3.5 font-mono text-sm text-slate-300/95 sm:text-base lg:text-[1.06rem]">
              <span className="mr-2 text-[#A855F7]">&gt;</span>
              {PROFILE_DATA.subtitle}
              <span className="animate-cursor-blink ml-1.5 text-[#EC4899]">_</span>
            </p>

            {/* Sleek Action Row */}
            <div className="mt-7 flex flex-wrap items-center gap-2.5 sm:gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] via-[#A855F7] to-[#EC4899] px-5 py-2.5 font-mono text-xs font-semibold text-white shadow-[0_0_24px_-4px_rgba(217,70,239,0.65)] transition duration-200 hover:-translate-y-0.5 hover:brightness-110 sm:text-[13px]"
              >
                <span className="text-purple-100">&gt;_</span>
                <span>Explore My Work</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <a
                href={PROFILE_DATA.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-purple-500/35 bg-[#120A2A]/90 px-4 py-2.5 font-mono text-xs font-semibold text-slate-100 transition duration-200 hover:-translate-y-0.5 hover:border-purple-400/70 hover:bg-[#1B103D] sm:text-[13px]"
              >
                <FileText className="h-3.5 w-3.5 text-sky-400" />
                <span>View CV</span>
              </a>

              <span
                aria-hidden="true"
                className="mx-0.5 hidden h-6 w-[1px] bg-purple-500/35 sm:inline-block"
              />

              <div className="flex items-center gap-2">
                <a
                  href={PROFILE_DATA.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-purple-500/35 bg-[#120A2A]/90 text-sky-400 transition duration-200 hover:-translate-y-0.5 hover:border-purple-400 hover:text-white"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE_DATA.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-purple-500/35 bg-[#120A2A]/90 text-slate-100 transition duration-200 hover:-translate-y-0.5 hover:border-purple-400 hover:text-white"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${PROFILE_DATA.email}`}
                  aria-label="Email"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-purple-500/35 bg-[#120A2A]/90 text-[#E879F9] transition duration-200 hover:-translate-y-0.5 hover:border-purple-400 hover:text-white"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Terminal Window Portrait Frame with Crisp Chamfered Border */}
          <motion.div
            className="relative mx-auto flex w-full max-w-[390px] items-center justify-center lg:col-span-5 lg:justify-end"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.48, delay: 0.08, ease: "easeOut" }}
          >
            {/* Left-side subtle geometric connector lines */}
            <svg
              aria-hidden="true"
              viewBox="0 0 90 120"
              className="pointer-events-none absolute top-1/2 -left-16 hidden h-24 w-20 -translate-y-1/2 lg:block"
              fill="none"
            >
              <path d="M0 40H78L90 52" stroke="rgba(168,85,247,0.4)" strokeWidth="1.2" />
              <path d="M18 55H84" stroke="rgba(168,85,247,0.28)" strokeWidth="1" />
              <path d="M8 70H72L88 84" stroke="rgba(236,72,153,0.35)" strokeWidth="1" />
            </svg>

            {/* Outer glow container */}
            <div className="relative w-full max-w-[376px] drop-shadow-[0_0_26px_rgba(168,85,247,0.32)]">
              {/* Inner clipped terminal card */}
              <div
                className="relative overflow-hidden bg-[#0E0724]/95"
                style={{
                  clipPath:
                    "polygon(14px 0, calc(100% - 14px) 0, 100% 14px, 100% calc(100% - 26px), calc(100% - 26px) 100%, 26px 100%, 0 calc(100% - 26px), 0 14px)",
                }}
              >
                <div
                  aria-hidden="true"
                  className="bg-cyber-grid pointer-events-none absolute inset-0 opacity-75"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle at 52% 60%, rgba(168, 85, 247, 0.36) 0%, rgba(14, 7, 36, 0.1) 68%)",
                  }}
                />

                {/* Window Top Bar */}
                <div className="relative z-10 flex items-center justify-between border-b border-purple-500/35 bg-[#140B31]/85 px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#A855F7]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#EC4899]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#38BDF8]" />
                  </div>
                  <span className="font-mono text-[11px] font-bold text-purple-300/80">
                    &gt;_
                  </span>
                </div>

                {/* Atia Sanjida's Actual Portrait */}
                <div className="relative z-10 flex h-[325px] items-end justify-center pt-3 sm:h-[350px]">
                  <picture className="flex h-full items-end justify-center">
                    <source srcSet={PROFILE_DATA.portraitWebp} type="image/webp" />
                    <img
                      src={PROFILE_DATA.portraitCutoutPng}
                      alt="Atia Sanjida (Oishi) — B.Sc. in ICE Student at BAUET"
                      width={380}
                      height={475}
                      className="h-[312px] w-auto object-contain drop-shadow-[0_12px_28px_rgba(7,4,20,0.85)] sm:h-[336px]"
                    />
                  </picture>
                </div>
              </div>

              {/* Crisp SVG chamfered outline matching exact shape */}
              <svg
                aria-hidden="true"
                viewBox="0 0 376 392"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 z-20 h-full w-full"
                fill="none"
              >
                <defs>
                  <linearGradient id="frameBorderGrad" x1="0" y1="0" x2="376" y2="392" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#A855F7" stopOpacity="0.85" />
                    <stop offset="50%" stopColor="#7C3AED" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#EC4899" stopOpacity="0.85" />
                  </linearGradient>
                </defs>
                <polygon
                  points="14,1 362,1 375,14 375,366 350,391 26,391 1,366 1,14"
                  stroke="url(#frameBorderGrad)"
                  strokeWidth="1.5"
                />
              </svg>
            </div>
          </motion.div>
        </div>

        {/* 3 Clean Highlight Cards */}
        <motion.div
          className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.14, ease: "easeOut" }}
        >
          <a
            href="#experience"
            className="flex items-center gap-3.5 rounded-2xl border border-purple-500/28 bg-[#120A2A]/85 px-5 py-3.5 shadow-[0_8px_24px_-12px_rgba(168,85,247,0.28)] transition duration-200 hover:-translate-y-0.5 hover:border-purple-400/60"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-500/15 text-[#A855F7]">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <p className="font-heading text-sm font-bold text-white">
                {PROFILE_DATA.academicStatus}
              </p>
              <p className="mt-0.5 text-xs text-slate-400">
                B.Sc. in ICE, BAUET
              </p>
            </div>
          </a>

          <a
            href="#certificates"
            className="flex items-center gap-3.5 rounded-2xl border border-purple-500/28 bg-[#120A2A]/85 px-5 py-3.5 shadow-[0_8px_24px_-12px_rgba(168,85,247,0.28)] transition duration-200 hover:-translate-y-0.5 hover:border-purple-400/60"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-500/15 text-[#A855F7]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="font-heading text-sm font-bold text-white">
                Cybersecurity
              </p>
              <p className="mt-0.5 text-xs text-slate-400">
                Security Research &amp; Learning
              </p>
            </div>
          </a>

          <a
            href="#research"
            className="flex items-center gap-3.5 rounded-2xl border border-purple-500/28 bg-[#120A2A]/85 px-5 py-3.5 shadow-[0_8px_24px_-12px_rgba(168,85,247,0.28)] transition duration-200 hover:-translate-y-0.5 hover:border-purple-400/60"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-500/15 text-[#A855F7]">
              <FlaskConical className="h-5 w-5" />
            </div>
            <div>
              <p className="font-heading text-sm font-bold text-white">
                Research
              </p>
              <p className="mt-0.5 text-xs text-slate-400">
                BAUET &amp; LezyLabs
              </p>
            </div>
          </a>
        </motion.div>

        {/* Scroll Indicator */}
        <div className="mt-8 flex justify-center">
          <a
            href="#about"
            className="group inline-flex flex-col items-center gap-1 text-xs font-medium text-slate-400 transition hover:text-white"
          >
            <Mouse className="h-5 w-5 text-[#A855F7] transition-transform duration-200 group-hover:translate-y-0.5" />
            <span>Scroll to explore</span>
          </a>
        </div>
      </div>
    </section>
  );
}
