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
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#15181c]"
    >
      {/* Layer 1 (z-0): Studio Charcoal Key-Light & Deep Corner Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(54% 72% at 72% 48%, rgba(50, 54, 61, 0.72) 0%, rgba(28, 31, 36, 0.92) 48%, rgba(16, 18, 22, 1) 100%)",
        }}
      />

      {/* Layer 2 (z-[2]): Responsive Right-Aligned Portrait
          - Landscape desktop (lg+): fills right 60-62% proportionally (object-cover) so there is zero empty center gap
          - Portrait tablet/mobile (< lg): keeps full natural height uncropped aligned flush right */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.12, ease: "easeOut" }}
        className="pointer-events-none absolute inset-y-0 right-0 z-[2] flex w-full justify-end overflow-hidden lg:w-[62%] xl:w-[60%]"
      >
        <div
          className="relative flex h-[78svh] w-full items-start justify-end sm:h-[88svh] md:h-full"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, black 12%, black 84%, transparent 100%)",
            maskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, black 12%, black 84%, transparent 100%)",
          }}
        >
          <div
            className="flex h-full w-full justify-end"
            style={{
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.12) 15%, rgba(0,0,0,0.62) 38%, rgba(0,0,0,0.94) 62%, black 78%)",
              maskImage:
                "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.12) 15%, rgba(0,0,0,0.62) 38%, rgba(0,0,0,0.94) 62%, black 78%)",
            }}
          >
            <img
              src="/images/profile/atia-hero-arch-full.jpg"
              alt="Atia Sanjida"
              width={1125}
              height={2000}
              className="h-full w-auto max-w-none select-none object-contain object-right brightness-[0.84] contrast-[1.06] saturate-[0.84] lg:w-full lg:object-cover lg:object-[55%_25%]"
            />

            {/* Moody Black Atmospheric Layer directly over photo so typography, UI & maroon accents pop */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[#0b0d10]/40"
            />
          </div>
        </div>
      </motion.div>

      {/* Layer 3 (z-[5]): Full-Viewport Atmospheric Black/Charcoal Scrim Sealing All Photo Borders */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5]"
        style={{
          background:
            "linear-gradient(to right, rgba(18, 20, 24, 0.98) 0%, rgba(18, 20, 24, 0.9) 36%, rgba(18, 20, 24, 0.45) 58%, rgba(14, 16, 20, 0.16) 80%, rgba(12, 14, 18, 0.34) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5]"
        style={{
          background:
            "linear-gradient(to bottom, rgba(13, 15, 19, 0.82) 0%, rgba(15, 17, 21, 0.18) 22%, rgba(15, 17, 21, 0.12) 58%, rgba(14, 16, 20, 0.86) 86%, rgba(13, 15, 19, 0.98) 100%)",
        }}
      />

      {/* Layer 4 (z-[10]): Interactive Maroon Plexus Canvas (lightly masked over portrait center) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[10]"
        style={{
          WebkitMaskImage:
            "radial-gradient(45% 65% at 82% 50%, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.68) 55%, black 100%)",
          maskImage:
            "radial-gradient(45% 65% at 82% 50%, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.68) 55%, black 100%)",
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
            className="font-sans text-[14px] font-bold uppercase tracking-[0.14em] text-[#c22b44] sm:text-[17px]"
          >
            HELLO!
          </motion.p>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.12, ease: "easeOut" }}
            className="mt-2 flex items-center font-sans text-[2.2rem] font-extrabold leading-[1.1] tracking-tight text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.45)] sm:mt-2.5 sm:text-[3.2rem] lg:text-[3.85rem] xl:text-[4.2rem]"
          >
            <span>I Am Atia Sanjida</span>
            <span
              aria-hidden="true"
              className="animate-cursor-blink ml-2 inline-block h-[0.95em] w-[2px] rounded-full bg-white/95 sm:ml-3 sm:w-[2.5px]"
            />
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2, ease: "easeOut" }}
            className="mt-3.5 max-w-[490px] font-sans text-[14px] leading-[1.7] text-[#e0e4ea] sm:mt-4 sm:text-[15.5px]"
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
              className="inline-flex min-w-[132px] items-center justify-center rounded-full bg-[#961f33] px-6 py-2.5 font-sans text-[14px] font-semibold text-white shadow-[0_8px_24px_-4px_rgba(150,31,51,0.85)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#b0263d] hover:shadow-[0_12px_28px_-4px_rgba(176,38,61,0.9)] sm:min-w-[138px]"
            >
              View Work
            </Link>

            <Link
              href="/contact"
              className="inline-flex min-w-[132px] items-center justify-center rounded-full bg-[#961f33] px-6 py-2.5 font-sans text-[14px] font-semibold text-white shadow-[0_8px_24px_-4px_rgba(150,31,51,0.85)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#b0263d] hover:shadow-[0_12px_28px_-4px_rgba(176,38,61,0.9)] sm:min-w-[138px]"
            >
              Contact Me
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
