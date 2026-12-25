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
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#1d2024]"
    >
      {/* Studio Key-Light & Deep Charcoal Vignette (matching reference lighting contrast) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(46% 68% at 72% 46%, rgba(62, 66, 74, 0.72) 0%, rgba(42, 46, 52, 0.65) 38%, rgba(24, 27, 31, 0.94) 72%, rgba(16, 19, 23, 1) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "linear-gradient(105deg, rgba(14, 17, 21, 0.72) 0%, rgba(18, 21, 26, 0.38) 42%, rgba(255, 255, 255, 0) 70%, rgba(14, 17, 21, 0.45) 100%)",
        }}
      />

      {/* Interactive Maroon Constellation / Plexus Network */}
      <PlexusBackground />

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1440px] flex-1 flex-col justify-between px-6 pt-24 sm:px-10 sm:pt-28 lg:flex-row lg:items-end lg:px-16 lg:pt-20">
        {/* Left Hero Typography & Pill CTAs */}
        <div className="relative z-20 my-auto flex max-w-[580px] flex-col items-center text-center lg:mb-auto lg:mt-auto lg:items-start lg:pb-10 lg:text-left">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.05, ease: "easeOut" }}
            className="font-sans text-[15px] font-bold uppercase tracking-[0.14em] text-[#b3263d] sm:text-[17px]"
          >
            HELLO!
          </motion.p>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.12, ease: "easeOut" }}
            className="mt-2.5 flex items-center font-sans text-[2.45rem] font-extrabold leading-[1.1] tracking-tight text-white sm:text-[3.35rem] lg:text-[3.85rem] xl:text-[4.2rem]"
          >
            <span>I Am Atia Sanjida</span>
            <span
              aria-hidden="true"
              className="animate-cursor-blink ml-2.5 inline-block h-[0.95em] w-[2px] rounded-full bg-white/90 sm:ml-3 sm:w-[2.5px]"
            />
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2, ease: "easeOut" }}
            className="mt-4 max-w-[490px] font-sans text-[14.5px] leading-[1.7] text-[#c7cbd1] sm:text-[15.5px]"
          >
            I&apos;m a B.Sc. ICE student at BAUET and Co-Founder of Foxbat Intelligence.
            My focus spans systems engineering, cybersecurity, and Python AI/ML.
          </motion.p>

          {/* Maroon Pill CTAs */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.28, ease: "easeOut" }}
            className="mt-7 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start"
          >
            <Link
              href="/projects"
              className="inline-flex min-w-[138px] items-center justify-center rounded-full bg-[#8e1d2f] px-6 py-2.5 font-sans text-[14px] font-semibold text-white shadow-[0_8px_22px_-6px_rgba(142,29,47,0.75)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#a62338] hover:shadow-[0_12px_26px_-6px_rgba(166,35,56,0.8)]"
            >
              View Work
            </Link>

            <Link
              href="/contact"
              className="inline-flex min-w-[138px] items-center justify-center rounded-full bg-[#8e1d2f] px-6 py-2.5 font-sans text-[14px] font-semibold text-white shadow-[0_8px_22px_-6px_rgba(142,29,47,0.75)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#a62338] hover:shadow-[0_12px_26px_-6px_rgba(166,35,56,0.8)]"
            >
              Contact Me
            </Link>
          </motion.div>
        </div>

        {/* Right Hero Portrait — Full Original Photo Feathered via Gradient into Plexus Backdrop */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.14, ease: "easeOut" }}
          className="pointer-events-none relative mt-8 flex w-full shrink-0 items-end justify-center overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:w-[58%] xl:w-[56%]"
        >
          <div className="relative h-[58svh] w-full max-w-[460px] overflow-hidden sm:h-[64svh] lg:h-full lg:max-w-none">
            <img
              src="/images/profile/atia-hero-arch-full.jpg"
              alt="Atia Sanjida"
              width={1125}
              height={2000}
              className="h-full w-full select-none object-cover object-[50%_24%] brightness-[0.84] contrast-[1.06] saturate-[0.82]"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.12) 14%, rgba(0,0,0,0.52) 32%, rgba(0,0,0,0.92) 54%, black 72%)",
                maskImage:
                  "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.12) 14%, rgba(0,0,0,0.52) 32%, rgba(0,0,0,0.92) 54%, black 72%)",
              }}
            />

            {/* Soft Edge Vignette (transparent at left edge so plexus canvas never clips) */}
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(18, 21, 25, 0.72) 0%, rgba(18, 21, 25, 0.08) 22%, rgba(18, 21, 25, 0.02) 70%, rgba(17, 20, 24, 0.88) 100%)",
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.4) 22%, black 50%)",
                maskImage:
                  "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.4) 22%, black 50%)",
              }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(65% 58% at 62% 48%, rgba(142, 29, 47, 0.08) 0%, rgba(16, 19, 23, 0.32) 100%)",
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.35) 20%, black 48%)",
                maskImage:
                  "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.35) 20%, black 48%)",
              }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
