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

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden pt-20 pb-6 sm:pt-24 sm:pb-8"
    >
      {/* Clean, Minimal Ambient Backdrop (no grid lines, no circuit traces) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(45% 50% at 74% 45%, rgba(116, 104, 232, 0.1) 0%, rgba(11, 16, 32, 0) 72%), radial-gradient(40% 45% at 18% 25%, rgba(97, 185, 232, 0.06) 0%, rgba(11, 16, 32, 0) 70%)",
        }}
      />

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-6xl flex-col justify-center px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Clean, Minimal & Airy */}
          <motion.div
            className="lg:col-span-7"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            {/* Subtle Academic Status */}
            <p className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-portfolio-muted sm:text-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/90" />
              <span>{PROFILE_DATA.badgeText}</span>
            </p>

            {/* Clean Heading */}
            <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight text-portfolio-text sm:text-5xl lg:text-[3.5rem] lg:leading-[1.12]">
              <span className="block">{PROFILE_DATA.headlineTop}</span>
              <span className="mt-1 block bg-gradient-to-r from-[#A5B4FC] via-[#8B91E8] to-[#61B9E8] bg-clip-text text-transparent">
                {PROFILE_DATA.headlineGradient}
              </span>
            </h1>

            {/* Concise Identity & Focus Areas */}
            <p className="mt-4 text-base text-portfolio-muted sm:text-lg">
              Learner &amp; Security Researcher
            </p>
            <p className="mt-2 font-mono text-xs tracking-wide text-portfolio-lavender/90 sm:text-[13px]">
              AI / ML &nbsp;·&nbsp; Cyber Security &nbsp;·&nbsp; System Engineering
            </p>

            {/* Clean CTA & Minimal Social Row */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="group inline-flex cursor-pointer items-center gap-2 rounded-lg bg-portfolio-primary px-5 py-2.5 text-sm font-medium text-white transition duration-200 hover:bg-[#665BE0]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>

              <a
                href={PROFILE_DATA.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-portfolio-border bg-portfolio-secondary/80 px-4 py-2.5 text-sm font-medium text-portfolio-text transition duration-200 hover:border-portfolio-lavender/50 hover:bg-portfolio-card"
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
          </motion.div>

          {/* Right Column: Clean Circular Profile Picture */}
          <motion.div
            className="relative mx-auto flex w-full items-center justify-center lg:col-span-5 lg:justify-end"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
          >
            <div className="group relative w-[250px] sm:w-[300px] lg:w-[330px]">
              <div className="relative rounded-full border border-white/10 bg-portfolio-secondary/60 p-1.5 shadow-card transition duration-300 group-hover:border-portfolio-lavender/40">
                <div className="relative aspect-square w-full overflow-hidden rounded-full">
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

      {/* Quiet, Minimal Scroll Indicator at Bottom */}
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
