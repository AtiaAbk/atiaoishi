"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { PlexusBackground } from "@/components/PlexusBackground";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#171a1e]"
    >
      {/* Layer 1 (z-0): Studio Charcoal Key-Light & Deep Corner Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(54% 72% at 74% 48%, rgba(56, 60, 68, 0.72) 0%, rgba(32, 36, 42, 0.9) 46%, rgba(18, 21, 25, 1) 100%)",
        }}
      />

      {/* Layer 2 (z-[2]): Full Uncropped Original Portrait Aligned Right with Soft Feathered Edges (Zero Zoom, Zero Visible Borders) */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.12, ease: "easeOut" }}
        className="pointer-events-none absolute inset-y-0 right-0 z-[2] flex w-full justify-end overflow-hidden"
      >
        {/* Inner container holds full natural 1125:2000 portrait height with zero zoom/crop */}
        <div
          className="relative flex h-[78svh] items-start justify-end sm:h-[88svh] md:h-full"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, black 12%, black 82%, transparent 100%)",
            maskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, black 12%, black 82%, transparent 100%)",
          }}
        >
          <div
            className="h-full"
            style={{
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.18) 16%, rgba(0,0,0,0.72) 40%, black 66%)",
              maskImage:
                "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.18) 16%, rgba(0,0,0,0.72) 40%, black 66%)",
            }}
          >
            <img
              src="/images/profile/atia-hero-arch-full.jpg"
              alt="Atia Sanjida"
              width={1125}
              height={2000}
              className="h-full w-auto max-w-none select-none object-contain object-right brightness-[0.86] contrast-[1.06] saturate-[0.86]"
            />
          </div>
        </div>
      </motion.div>

      {/* Layer 3 (z-[5]): Full-Viewport Atmospheric Veil & Border-Sealing Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5]"
        style={{
          background:
            "linear-gradient(to right, rgba(20, 23, 27, 0.96) 0%, rgba(20, 23, 27, 0.88) 38%, rgba(20, 23, 27, 0.42) 60%, rgba(20, 23, 27, 0.08) 82%, rgba(16, 19, 23, 0.28) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5]"
        style={{
          background:
            "linear-gradient(to bottom, rgba(17, 20, 24, 0.78) 0%, rgba(17, 20, 24, 0.06) 20%, rgba(17, 20, 24, 0.04) 56%, rgba(17, 20, 24, 0.84) 84%, rgba(17, 20, 24, 0.98) 100%)",
        }}
      />

      {/* Layer 4 (z-[10]): Interactive Maroon Plexus Canvas (masked lightly over portrait center) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[10]"
        style={{
          WebkitMaskImage:
            "radial-gradient(45% 65% at 84% 52%, rgba(0,0,0,0.16) 0%, rgba(0,0,0,0.65) 55%, black 100%)",
          maskImage:
            "radial-gradient(45% 65% at 84% 52%, rgba(0,0,0,0.16) 0%, rgba(0,0,0,0.65) 55%, black 100%)",
        }}
      >
        <PlexusBackground />
      </div>

      {/* Layer 5 (z-20): Crisp Foreground Hero Copy & Maroon Pill CTAs */}
      <div className="relative z-20 mx-auto flex min-h-[100svh] w-full max-w-[1440px] flex-1 flex-col justify-end px-6 pb-10 pt-24 sm:px-10 sm:pb-12 md:justify-center md:py-24 lg:px-16">
        <div className="flex max-w-[580px] flex-col items-start text-left md:pb-4">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.05, ease: "easeOut" }}
            className="font-sans text-[14px] font-bold uppercase tracking-[0.14em] text-[#b3263d] sm:text-[17px]"
          >
            HELLO!
          </motion.p>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.12, ease: "easeOut" }}
            className="mt-2 flex items-center font-sans text-[2.2rem] font-extrabold leading-[1.1] tracking-tight text-white sm:mt-2.5 sm:text-[3.2rem] lg:text-[3.85rem] xl:text-[4.2rem]"
          >
            <span>I Am Atia Sanjida</span>
            <span
              aria-hidden="true"
              className="animate-cursor-blink ml-2 inline-block h-[0.95em] w-[2px] rounded-full bg-white/90 sm:ml-3 sm:w-[2.5px]"
            />
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2, ease: "easeOut" }}
            className="mt-3.5 max-w-[490px] font-sans text-[14px] leading-[1.7] text-[#d2d6dc] sm:mt-4 sm:text-[15.5px]"
          >
            I&apos;m a B.Sc. ICE student at BAUET and Co-Founder of Foxbat Intelligence.
            My focus spans systems engineering, cybersecurity, and Python AI/ML.
          </motion.p>

          {/* Maroon Pill CTAs */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.28, ease: "easeOut" }}
            className="mt-6 flex flex-wrap items-center gap-3.5 sm:mt-7"
          >
            <Link
              href="/projects"
              className="inline-flex min-w-[132px] items-center justify-center rounded-full bg-[#8e1d2f] px-6 py-2.5 font-sans text-[14px] font-semibold text-white shadow-[0_8px_22px_-6px_rgba(142,29,47,0.75)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#a62338] hover:shadow-[0_12px_26px_-6px_rgba(166,35,56,0.8)] sm:min-w-[138px]"
            >
              View Work
            </Link>

            <Link
              href="/contact"
              className="inline-flex min-w-[132px] items-center justify-center rounded-full bg-[#8e1d2f] px-6 py-2.5 font-sans text-[14px] font-semibold text-white shadow-[0_8px_22px_-6px_rgba(142,29,47,0.75)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#a62338] hover:shadow-[0_12px_26px_-6px_rgba(166,35,56,0.8)] sm:min-w-[138px]"
            >
              Contact Me
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
