"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ChevronDown,
  Code2,
  Download,
  FlaskConical,
  Github,
  GraduationCap,
  Laptop,
  Linkedin,
  Rocket,
  ShieldCheck,
} from "lucide-react";
import { PROFILE_DATA } from "@/data/profile";

interface HeroSectionProps {
  curatedProjectCount: number;
}

export function HeroSection({ curatedProjectCount }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-6 pb-14 sm:pt-10 sm:pb-20"
    >
      {/* Premium Single Abstract Hero Background: Deep Navy + CSS Radial Gradients + Smooth Organic SVG Curves */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(62% 55% at 14% 18%, rgba(116, 104, 232, 0.22) 0%, rgba(11, 16, 32, 0) 72%), radial-gradient(50% 52% at 78% 42%, rgba(97, 185, 232, 0.16) 0%, rgba(11, 16, 32, 0) 75%), radial-gradient(55% 40% at 50% 95%, rgba(139, 145, 232, 0.14) 0%, rgba(11, 16, 32, 0) 75%)",
          }}
        />
        <motion.svg
          viewBox="0 0 1440 820"
          fill="none"
          className="absolute inset-0 h-full w-full object-cover opacity-80"
          preserveAspectRatio="xMidYMid slice"
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [0, -8, 0], scale: [1, 1.012, 1] }
          }
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        >
          <defs>
            <linearGradient id="heroCurveA" x1="0" y1="180" x2="1440" y2="620" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#7468E8" stopOpacity="0.22" />
              <stop offset="50%" stopColor="#182238" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#61B9E8" stopOpacity="0.14" />
            </linearGradient>
            <linearGradient id="heroCurveStroke" x1="80" y1="680" x2="1380" y2="300" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#7468E8" stopOpacity="0.05" />
              <stop offset="45%" stopColor="#8B91E8" stopOpacity="0.38" />
              <stop offset="85%" stopColor="#61B9E8" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#61B9E8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M-60 220C220 310 470 220 770 80C1030 -40 1260 30 1500 140V820H-60V220Z"
            fill="url(#heroCurveA)"
          />
          <path
            d="M-40 690C240 610 480 730 790 650C1060 580 1240 430 1480 480"
            stroke="url(#heroCurveStroke)"
            strokeWidth="2"
          />
          <path
            d="M-40 765C260 675 560 810 920 725C1160 668 1310 560 1490 605"
            stroke="url(#heroCurveStroke)"
            strokeWidth="1.5"
            opacity="0.7"
          />
        </motion.svg>

        {/* Subtle Edge Dot Grids matching reference proportions */}
        <div className="bg-dot-pattern absolute top-1/2 left-3 hidden h-36 w-12 -translate-y-1/2 opacity-45 xl:block" />
        <div className="bg-dot-pattern absolute top-28 right-4 hidden h-36 w-14 opacity-45 xl:block" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column */}
          <motion.div
            className="lg:col-span-7"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-portfolio-border bg-portfolio-secondary/90 px-4 py-1.5 text-xs font-medium text-portfolio-text sm:text-sm">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.75)]" />
              <span>{PROFILE_DATA.badgeText}</span>
            </div>

            {/* Main Headline */}
            <h1 className="mt-6 font-heading text-4xl font-extrabold tracking-tight text-portfolio-text sm:text-5xl lg:text-[3.5rem] lg:leading-[1.12]">
              <span className="block">{PROFILE_DATA.headlineTop}</span>
              <span className="mt-1 block bg-gradient-to-r from-[#9D8DF8] via-portfolio-primary to-portfolio-sky bg-clip-text text-transparent">
                {PROFILE_DATA.headlineGradient}
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-portfolio-muted sm:text-lg">
              {PROFILE_DATA.subtitle}
            </p>

            {/* Professional Identities aligned with CV & GitHub bio */}
            <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-3 sm:gap-0">
              <div className="flex items-start gap-2.5 sm:border-r sm:border-portfolio-border sm:pr-5">
                <Code2 className="mt-0.5 h-5 w-5 shrink-0 text-portfolio-lavender" />
                <span className="text-xs leading-snug font-medium text-portfolio-text sm:text-sm">
                  Python &amp; AI/ML
                  <br />
                  Researcher
                </span>
              </div>

              <div className="flex items-start gap-2.5 sm:border-r sm:border-portfolio-border sm:px-5">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-portfolio-primary" />
                <span className="text-xs leading-snug font-medium text-portfolio-text sm:text-sm">
                  Cybersecurity
                  <br />
                  Explorer
                </span>
              </div>

              <div className="flex items-start gap-2.5 sm:pl-5">
                <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-portfolio-sky" />
                <span className="text-xs leading-snug font-medium text-portfolio-text sm:text-sm">
                  Information &amp; Communication Engineering Student
                </span>
              </div>
            </div>

            {/* CTAs & Social Icons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-portfolio-primary via-[#6C77EA] to-portfolio-sky px-6 py-3.5 text-sm font-semibold text-white shadow-accent transition duration-200 hover:-translate-y-0.5 hover:brightness-110"
              >
                <Rocket className="h-4 w-4" />
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <a
                href={PROFILE_DATA.cvUrl}
                download="Atia_Sanjida_CV.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-portfolio-border bg-portfolio-secondary/90 px-6 py-3.5 text-sm font-semibold text-portfolio-text transition duration-200 hover:-translate-y-0.5 hover:border-portfolio-lavender/60 hover:bg-portfolio-card"
              >
                <Download className="h-4 w-4 text-portfolio-lavender" />
                <span>Download Resume</span>
              </a>

              <div className="flex items-center gap-2.5">
                <a
                  href={PROFILE_DATA.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-portfolio-border bg-portfolio-secondary/90 text-portfolio-muted transition duration-200 hover:border-portfolio-lavender/60 hover:text-portfolio-text"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE_DATA.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-portfolio-border bg-portfolio-secondary/90 text-portfolio-muted transition duration-200 hover:border-portfolio-lavender/60 hover:text-portfolio-text"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Authentic Portrait with Subtle Orbital Framing */}
          <motion.div
            className="relative mx-auto flex w-full max-w-[440px] items-center justify-center lg:col-span-5 lg:max-w-none"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
          >
            <div className="relative flex h-[410px] w-full items-end justify-center sm:h-[475px]">
              {/* Soft Indigo Aura */}
              <div
                aria-hidden="true"
                className="absolute top-10 h-[330px] w-[310px] rounded-[48%_52%_50%_50%/44%_46%_54%_56%] bg-gradient-to-br from-portfolio-primary/25 via-portfolio-lavender/15 to-portfolio-sky/20 blur-2xl sm:h-[375px] sm:w-[355px]"
              />
              {/* Organic Portrait Stage */}
              <div
                aria-hidden="true"
                className="absolute top-14 h-[315px] w-[295px] rounded-[46%_54%_48%_52%/45%_43%_57%_55%] border border-portfolio-border/90 bg-gradient-to-b from-[#1C2847]/90 via-[#141D35]/95 to-[#0B1020] shadow-card sm:h-[360px] sm:w-[340px]"
              />

              {/* Subtle Orbital Ellipse & Spheres matching reference */}
              <svg
                aria-hidden="true"
                viewBox="0 0 520 460"
                className="pointer-events-none absolute inset-0 h-full w-full"
                fill="none"
              >
                <defs>
                  <linearGradient id="orbitLine" x1="40" y1="340" x2="480" y2="90" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#7468E8" stopOpacity="0.22" />
                    <stop offset="55%" stopColor="#61B9E8" stopOpacity="0.82" />
                    <stop offset="100%" stopColor="#8B91E8" stopOpacity="0.55" />
                  </linearGradient>
                  <radialGradient id="sphereFill" cx="35%" cy="30%" r="70%">
                    <stop offset="0%" stopColor="#8B91E8" />
                    <stop offset="60%" stopColor="#4A4E9E" />
                    <stop offset="100%" stopColor="#182238" />
                  </radialGradient>
                </defs>
                <ellipse
                  cx="265"
                  cy="235"
                  rx="218"
                  ry="108"
                  transform="rotate(-24 265 235)"
                  stroke="url(#orbitLine)"
                  strokeWidth="2"
                />
                <circle cx="432" cy="78" r="16" fill="url(#sphereFill)" />
                <circle cx="76" cy="366" r="10" fill="url(#sphereFill)" opacity="0.85" />
              </svg>

              {/* Atia Sanjida's Real Portrait */}
              <picture className="relative z-10 flex items-end justify-center">
                <source srcSet={PROFILE_DATA.portraitWebp} type="image/webp" />
                <img
                  src={PROFILE_DATA.portraitCutoutPng}
                  alt="Atia Sanjida — B.Sc. ICE Student at BAUET"
                  width={430}
                  height={538}
                  className="h-[380px] w-auto object-contain drop-shadow-[0_18px_36px_rgba(6,10,24,0.85)] sm:h-[445px]"
                />
              </picture>

              {/* Bottom Organic Curve grounding portrait */}
              <svg
                aria-hidden="true"
                viewBox="0 0 520 120"
                className="pointer-events-none absolute -bottom-3 left-0 z-20 w-full"
                fill="none"
              >
                <defs>
                  <linearGradient id="portraitBaseWave" x1="0" y1="60" x2="520" y2="20" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#0B1020" stopOpacity="0.96" />
                    <stop offset="50%" stopColor="#182238" stopOpacity="0.95" />
                    <stop offset="82%" stopColor="#2C3566" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#0B1020" stopOpacity="0.96" />
                  </linearGradient>
                  <linearGradient id="portraitWaveEdge" x1="30" y1="85" x2="490" y2="18" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#7468E8" stopOpacity="0" />
                    <stop offset="52%" stopColor="#8B91E8" stopOpacity="0.85" />
                    <stop offset="85%" stopColor="#61B9E8" stopOpacity="0.75" />
                    <stop offset="100%" stopColor="#61B9E8" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 100C115 104 202 86 298 46C374 15 444 12 520 38V120H0V100Z"
                  fill="url(#portraitBaseWave)"
                />
                <path
                  d="M16 98C125 100 206 82 300 44C375 14 445 11 514 36"
                  stroke="url(#portraitWaveEdge)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </motion.div>
        </div>

        {/* 4 Highlight Cards below Hero matching reference */}
        <motion.div
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2, ease: "easeOut" }}
        >
          <div className="surface-card flex items-center justify-between rounded-2xl px-5 py-4 transition duration-200 hover:-translate-y-0.5 hover:border-portfolio-primary/50">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-portfolio-primary/15 text-portfolio-lavender">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <p className="font-heading text-sm font-bold text-portfolio-text">
                  3rd Year, 2nd Semester
                </p>
                <p className="mt-0.5 text-xs text-portfolio-muted">B.Sc. in ICE, BAUET</p>
              </div>
            </div>
            <div className="border-l border-portfolio-border pl-4 text-right">
              <p className="text-[11px] font-medium tracking-wider text-portfolio-muted uppercase">
                CGPA
              </p>
              <p className="font-heading text-xl font-extrabold text-portfolio-text">
                3.72
              </p>
            </div>
          </div>

          <a
            href="#projects"
            className="surface-card flex items-center gap-3.5 rounded-2xl px-5 py-4 transition duration-200 hover:-translate-y-0.5 hover:border-portfolio-primary/50"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-portfolio-primary/15 text-portfolio-lavender">
              <Laptop className="h-6 w-6" />
            </div>
            <div>
              <p className="font-heading text-sm font-bold text-portfolio-text">
                {curatedProjectCount}+ Projects
              </p>
              <p className="mt-0.5 text-xs text-portfolio-muted">Real-World Solutions</p>
            </div>
          </a>

          <a
            href="#skills"
            className="surface-card flex items-center gap-3.5 rounded-2xl px-5 py-4 transition duration-200 hover:-translate-y-0.5 hover:border-portfolio-primary/50"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-portfolio-sky/15 text-portfolio-sky">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <p className="font-heading text-sm font-bold text-portfolio-text">
                Cybersecurity
              </p>
              <p className="mt-0.5 text-xs text-portfolio-muted">
                Security Research &amp; Learning
              </p>
            </div>
          </a>

          <a
            href="#research"
            className="surface-card flex items-center gap-3.5 rounded-2xl px-5 py-4 transition duration-200 hover:-translate-y-0.5 hover:border-portfolio-primary/50"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-portfolio-sky/15 text-portfolio-sky">
              <FlaskConical className="h-6 w-6" />
            </div>
            <div>
              <p className="font-heading text-sm font-bold text-portfolio-text">
                Research
              </p>
              <p className="mt-0.5 text-xs text-portfolio-muted">BAUET &amp; LezyLabs</p>
            </div>
          </a>
        </motion.div>

        {/* Scroll Cue */}
        <div className="mt-10 flex justify-center">
          <a
            href="#about"
            className="group inline-flex flex-col items-center gap-1.5 text-xs font-medium text-portfolio-muted transition hover:text-portfolio-text"
          >
            <span className="flex h-6 w-4 items-start justify-center rounded-full border border-portfolio-border p-1">
              <span className="h-1.5 w-1 rounded-full bg-portfolio-lavender" />
            </span>
            <span className="inline-flex items-center gap-1">
              Scroll to explore
              <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
