"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ChevronsDown,
  FileText,
  FlaskConical,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { PROFILE_DATA } from "@/data/profile";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden pt-28 pb-7 sm:pt-32 sm:pb-8"
    >
      {/* Full-viewport Atmospheric Deep Violet-Black Grid & Glowing Traces (starts at top:0 behind fixed Navbar) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {/* Multi-layer rich violet/magenta ambient lighting matching reference */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(50% 60% at 76% 45%, rgba(147, 51, 234, 0.42) 0%, rgba(76, 29, 149, 0.18) 42%, rgba(5, 3, 15, 0) 74%), radial-gradient(40% 52% at 2% 28%, rgba(124, 58, 237, 0.34) 0%, rgba(5, 3, 15, 0) 70%), radial-gradient(44% 48% at 6% 88%, rgba(147, 51, 234, 0.3) 0%, rgba(5, 3, 15, 0) 72%), radial-gradient(44% 48% at 96% 90%, rgba(168, 85, 247, 0.32) 0%, rgba(5, 3, 15, 0) 72%), radial-gradient(58% 28% at 50% 100%, rgba(192, 38, 211, 0.24) 0%, rgba(5, 3, 15, 0) 72%)",
          }}
        />
        {/* Full-canvas subtle grid */}
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(139, 92, 246, 0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(139, 92, 246, 0.12) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
          }}
        />

        {/* Corner Circuit Traces & Glowing Square Nodes */}
        <svg
          viewBox="0 0 1440 820"
          fill="none"
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="none"
        >
          {/* Top-left traces behind navbar */}
          <path d="M0 112H62L92 82" stroke="rgba(168,85,247,0.45)" strokeWidth="1.2" />
          <path d="M0 148H82L108 122H165" stroke="rgba(168,85,247,0.28)" strokeWidth="1" />
          {/* Top-right subtle trace */}
          <path d="M1440 120H1360L1330 90" stroke="rgba(168,85,247,0.32)" strokeWidth="1" />
          {/* Floating neon square accents */}
          <rect x="448" y="156" width="8" height="8" stroke="rgba(168,85,247,0.65)" strokeWidth="1.2" fill="rgba(168,85,247,0.18)" />
          <rect x="822" y="198" width="9" height="9" stroke="rgba(192,132,252,0.9)" strokeWidth="1.4" fill="rgba(168,85,247,0.35)" />
          <rect x="18" y="420" width="6" height="6" stroke="rgba(168,85,247,0.45)" />
          <rect x="1392" y="610" width="6" height="6" fill="rgba(192,132,252,0.7)" />
          <rect x="92" y="716" width="9" height="9" fill="rgba(192,132,252,0.9)" />
          {/* Bottom-left angled neon traces */}
          <path d="M0 676L98 762H180L215 732H300" stroke="rgba(168,85,247,0.48)" strokeWidth="1.5" />
          <path d="M0 726L72 790H176" stroke="rgba(217,70,239,0.38)" strokeWidth="1.3" />
          {/* Bottom-right angled neon traces */}
          <path d="M1440 658L1338 752H1212L1168 720" stroke="rgba(168,85,247,0.52)" strokeWidth="1.5" />
          <path d="M1440 714L1354 794H1208" stroke="rgba(217,70,239,0.42)" strokeWidth="1.3" />
        </svg>
      </div>

      {/* Main Content Container spanning comfortably like the Navbar */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-center px-4 sm:px-6 lg:px-8">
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

          {/* Right Column: Terminal Portrait Window matching reference size & position */}
          <motion.div
            className="relative mx-auto flex w-full max-w-[445px] items-center justify-center lg:col-span-5 lg:justify-end"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
          >
            {/* Left geometric connector lines */}
            <svg
              aria-hidden="true"
              viewBox="0 0 110 100"
              className="pointer-events-none absolute top-[54%] -left-16 hidden h-24 w-24 -translate-y-1/2 lg:block"
              fill="none"
            >
              <path d="M18 36H88L102 22V2" stroke="rgba(168,85,247,0.5)" strokeWidth="1.2" />
              <path d="M0 48H92" stroke="rgba(168,85,247,0.36)" strokeWidth="1" />
              <path d="M26 60H82L104 82" stroke="rgba(217,70,239,0.45)" strokeWidth="1.2" />
            </svg>

            {/* Right vertical micro dots */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-[-14px] bottom-14 hidden flex-col gap-1.5 lg:flex"
            >
              <span className="h-1 w-1 rounded-full bg-purple-400/80" />
              <span className="h-1 w-1 rounded-full bg-purple-400/55" />
              <span className="h-1 w-1 rounded-full bg-pink-400/70" />
            </div>

            <div className="relative w-full max-w-[436px] drop-shadow-[0_0_38px_rgba(168,85,247,0.42)]">
              <div
                className="relative overflow-hidden bg-[#0E0724]/95"
                style={{
                  clipPath:
                    "polygon(16px 0, calc(100% - 16px) 0, 100% 16px, 100% calc(100% - 28px), calc(100% - 28px) 100%, 28px 100%, 0 calc(100% - 28px), 0 16px)",
                }}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-85"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(168, 85, 247, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(168, 85, 247, 0.14) 1px, transparent 1px)",
                    backgroundSize: "30px 30px",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle at 52% 66%, rgba(168, 85, 247, 0.48) 0%, rgba(124, 58, 237, 0.15) 48%, rgba(14, 7, 36, 0.12) 75%)",
                  }}
                />

                {/* Window Title Bar */}
                <div className="relative z-10 flex items-center justify-between border-b border-purple-500/45 bg-[#140B31]/85 px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-[#A855F7]" />
                    <span className="h-3 w-3 rounded-full bg-[#EC4899]" />
                    <span className="h-3 w-3 rounded-full bg-[#38BDF8]" />
                  </div>
                  <span className="font-mono text-xs font-bold text-purple-200/85">
                    &gt;_
                  </span>
                </div>

                {/* Actual Portrait tightly framed */}
                <div className="relative z-10 flex h-[315px] items-end justify-center overflow-hidden sm:h-[335px]">
                  <picture className="flex h-full items-end justify-center">
                    <source srcSet={PROFILE_DATA.portraitWebp} type="image/webp" />
                    <img
                      src={PROFILE_DATA.portraitCutoutPng}
                      alt="Atia Sanjida (Oishi) — B.Sc. in ICE Student at BAUET"
                      width={390}
                      height={488}
                      className="h-[364px] w-auto translate-y-4 object-contain drop-shadow-[0_12px_26px_rgba(6,3,18,0.85)] sm:h-[388px] sm:translate-y-5"
                    />
                  </picture>
                </div>
              </div>

              {/* Crisp Outer Neon Border SVG */}
              <svg
                aria-hidden="true"
                viewBox="0 0 436 379"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 z-20 h-full w-full"
                fill="none"
              >
                <defs>
                  <linearGradient id="frameNeonGrad" x1="0" y1="0" x2="436" y2="379" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#A855F7" stopOpacity="0.95" />
                    <stop offset="50%" stopColor="#7C3AED" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="#EC4899" stopOpacity="0.95" />
                  </linearGradient>
                </defs>
                <polygon
                  points="16,1 420,1 435,16 435,351 408,378 28,378 1,351 1,16"
                  stroke="url(#frameNeonGrad)"
                  strokeWidth="1.6"
                />
                <path
                  d="M114 378H322"
                  stroke="#E879F9"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  opacity="0.75"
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
            className="flex items-center gap-4 rounded-2xl border border-purple-500/35 bg-[#0C071E]/85 px-6 py-4 backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:border-purple-400/75 hover:bg-[#130B2E]/90"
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
            className="flex items-center gap-4 rounded-2xl border border-purple-500/35 bg-[#0C071E]/85 px-6 py-4 backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:border-purple-400/75 hover:bg-[#130B2E]/90"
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
            className="flex items-center gap-4 rounded-2xl border border-purple-500/35 bg-[#0C071E]/85 px-6 py-4 backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:border-purple-400/75 hover:bg-[#130B2E]/90"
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

      {/* Bottom Centered Hexagonal Scroll Down Button */}
      <div className="relative z-10 mx-auto mt-10 flex w-full justify-center px-4">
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
          className="group flex flex-col items-center gap-2 rounded-xl p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c084fc] focus-visible:ring-offset-2 focus-visible:ring-offset-[#05030F]"
        >
          <span className="relative flex h-12 w-12 items-center justify-center transition duration-300 drop-shadow-[0_0_12px_rgba(139,92,246,0.45)] group-hover:drop-shadow-[0_0_22px_rgba(236,72,153,0.75)]">
            <span
              aria-hidden="true"
              className="absolute inset-[2px] bg-[#0C071E]/75 backdrop-blur-md"
              style={{
                clipPath: "polygon(50% 0%, 92% 23%, 92% 77%, 50% 100%, 8% 77%, 8% 23%)",
              }}
            />
            <svg
              aria-hidden="true"
              viewBox="0 0 48 48"
              className="absolute inset-0 h-12 w-12"
              fill="none"
            >
              <defs>
                <linearGradient
                  id="scrollHexGrad"
                  x1="6"
                  y1="4"
                  x2="42"
                  y2="44"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#ec4899" />
                </linearGradient>
              </defs>
              <polygon
                points="24,2 44,13 44,35 24,46 4,35 4,13"
                fill="none"
                stroke="url(#scrollHexGrad)"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
            <ChevronsDown
              aria-hidden="true"
              className="animate-chevron-float relative z-10 h-5 w-5 text-[#c084fc]"
            />
          </span>
          <span className="font-mono text-xs tracking-wide text-purple-300/75 transition-colors duration-200 group-hover:text-purple-200">
            scroll_down
          </span>
        </button>
      </div>
    </section>
  );
}
