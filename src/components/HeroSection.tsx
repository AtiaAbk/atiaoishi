"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ChevronDown,
  FileText,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import { PROFILE_DATA } from "@/data/profile";

const FOCUS_AREAS = [
  { num: "01", label: "AI / ML", href: "#research" },
  { num: "02", label: "Cyber Security", href: "#certificates" },
  { num: "03", label: "System Engineering", href: "#about" },
];

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden pt-20 pb-6 sm:pt-24 sm:pb-8"
    >
      {/* Subtle, calm ambient backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(46% 52% at 75% 46%, rgba(116, 104, 232, 0.11) 0%, rgba(11, 16, 32, 0) 72%), radial-gradient(38% 44% at 16% 24%, rgba(97, 185, 232, 0.06) 0%, rgba(11, 16, 32, 0) 70%)",
        }}
      />

      {/* Main Content Container aligned cleanly with Navbar (max-w-[1200px]) */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-[1200px] flex-col justify-center px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Structured, Clean & Minimal Hierarchy */}
          <motion.div
            className="lg:col-span-7"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            {/* Academic Status */}
            <div className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-portfolio-muted sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-400/90" />
              <span>{PROFILE_DATA.badgeText}</span>
            </div>

            {/* Clean Typographic Headline */}
            <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight text-portfolio-text sm:text-5xl lg:text-[3.5rem] lg:leading-[1.12]">
              <span className="block">{PROFILE_DATA.headlineTop}</span>
              <span className="mt-1 block bg-gradient-to-r from-[#A5B4FC] via-[#8B91E8] to-[#61B9E8] bg-clip-text text-transparent">
                {PROFILE_DATA.headlineGradient}
              </span>
            </h1>

            {/* Concise Supporting Description */}
            <p className="mt-4 max-w-lg text-base leading-relaxed text-portfolio-muted sm:text-[1.06rem]">
              Learner &amp; Security Researcher focused on building reliable software,
              applied AI workflows, and defensive security systems.
            </p>

            {/* Primary Actions & Social Links */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex cursor-pointer items-center gap-2 rounded-xl bg-portfolio-primary px-5 py-2.5 text-sm font-medium text-white shadow-[0_8px_22px_-8px_rgba(116,104,232,0.55)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#665BE0]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>

              <a
                href={PROFILE_DATA.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-portfolio-border bg-portfolio-secondary/80 px-4 py-2.5 text-sm font-medium text-portfolio-text transition duration-200 hover:-translate-y-0.5 hover:border-portfolio-lavender/50 hover:bg-portfolio-card"
              >
                <FileText className="h-4 w-4 text-portfolio-sky" />
                <span>View CV</span>
              </a>

              <div className="ml-1 flex items-center gap-1 border-l border-portfolio-border pl-3">
                <a
                  href={PROFILE_DATA.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-portfolio-muted transition duration-200 hover:bg-portfolio-secondary hover:text-portfolio-text"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE_DATA.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-portfolio-muted transition duration-200 hover:bg-portfolio-secondary hover:text-portfolio-text"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${PROFILE_DATA.email}`}
                  aria-label="Email"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-portfolio-muted transition duration-200 hover:bg-portfolio-secondary hover:text-portfolio-text"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Structured Minimal Focus Strip anchored cleanly at bottom of left column */}
            <div className="mt-9 grid max-w-lg grid-cols-3 gap-4 border-t border-white/[0.08] pt-5">
              {FOCUS_AREAS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="group block transition"
                >
                  <span className="block font-mono text-[11px] text-portfolio-lavender/75">
                    {item.num}
                  </span>
                  <span className="mt-0.5 block text-xs font-medium text-portfolio-text transition group-hover:text-portfolio-sky sm:text-sm">
                    {item.label}
                  </span>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Balanced Circular Profile Portrait */}
          <motion.div
            className="relative mx-auto flex w-full items-center justify-center lg:col-span-5 lg:justify-end"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
          >
            <div className="group relative w-[270px] sm:w-[320px] lg:w-[370px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-full opacity-55"
                style={{
                  background:
                    "radial-gradient(circle at 50% 50%, rgba(116, 104, 232, 0.18) 0%, rgba(97, 185, 232, 0.06) 52%, rgba(11, 16, 32, 0) 76%)",
                  filter: "blur(20px)",
                }}
              />
              <div className="relative rounded-full border border-white/[0.09] bg-portfolio-secondary/60 p-2 shadow-card transition duration-300 group-hover:border-portfolio-lavender/40">
                <div className="relative aspect-square w-full overflow-hidden rounded-full ring-1 ring-white/[0.06]">
                  <img
                    src={PROFILE_DATA.heroPhoto}
                    alt="Atia Sanjida (Oishi) working at her desk"
                    width={2000}
                    height={1331}
                    className="h-full w-full object-cover object-[62%_35%] transition duration-500 group-hover:scale-[1.02]"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Quiet Scroll Indicator */}
      <div className="relative z-10 flex justify-center pt-4">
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
          className="group inline-flex cursor-pointer flex-col items-center gap-1 rounded-lg px-3 py-1 text-xs font-medium text-portfolio-muted transition hover:text-portfolio-text focus:outline-none focus-visible:ring-2 focus-visible:ring-portfolio-lavender"
        >
          <span>Scroll to explore</span>
          <ChevronDown className="animate-chevron-float h-4 w-4 text-portfolio-lavender" />
        </button>
      </div>
    </section>
  );
}
