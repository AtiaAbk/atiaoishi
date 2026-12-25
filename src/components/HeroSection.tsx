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
      {/* Studio Key-Light Pool & Outer Edge Vignette Shadow (matching reference wall lighting) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(46% 64% at 68% 46%, rgba(62, 66, 74, 0.78) 0%, rgba(36, 40, 46, 0.9) 46%, rgba(20, 23, 27, 0.98) 78%, rgba(14, 16, 20, 1) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          boxShadow: "inset 0 0 140px rgba(0, 0, 0, 0.65)",
        }}
      />

      {/* Interactive Maroon Constellation / Plexus Network */}
      <PlexusBackground />

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1440px] flex-1 flex-col justify-between px-6 pt-20 sm:px-10 sm:pt-28 lg:flex-row lg:items-end lg:px-16 lg:pt-20">
        {/* Left Hero Typography & Pill CTAs */}
        <div className="my-auto flex max-w-[580px] flex-col items-center pt-4 text-center lg:mb-auto lg:mt-auto lg:items-start lg:pb-10 lg:pt-0 lg:text-left">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.05, ease: "easeOut" }}
            className="font-sans text-[15px] font-bold uppercase tracking-[0.14em] text-[#c22b44] sm:text-[17px]"
          >
            HELLO!
          </motion.p>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.12, ease: "easeOut" }}
            className="mt-2.5 flex items-center font-sans text-[2.25rem] font-extrabold leading-[1.1] tracking-tight text-white sm:text-[3.35rem] lg:text-[3.85rem] xl:text-[4.2rem]"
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
            className="mt-4 max-w-[490px] font-sans text-[14px] leading-[1.7] text-[#d0d4da] sm:text-[15.5px]"
          >
            I&apos;m a B.Sc. ICE student at BAUET and Co-Founder of Foxbat Intelligence.
            My focus spans systems engineering, cybersecurity, and Python AI/ML.
          </motion.p>

          {/* Maroon Pill CTAs */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.28, ease: "easeOut" }}
            className="mt-6 flex flex-wrap items-center justify-center gap-3.5 sm:mt-7 lg:justify-start"
          >
            <Link
              href="/projects"
              className="inline-flex min-w-[132px] items-center justify-center rounded-full bg-[#961f33] px-6 py-2.5 font-sans text-[14px] font-semibold text-white shadow-[0_8px_22px_-6px_rgba(150,31,51,0.8)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#b0263d] hover:shadow-[0_12px_26px_-6px_rgba(176,38,61,0.85)] sm:min-w-[138px]"
            >
              View Work
            </Link>

            <Link
              href="/contact"
              className="inline-flex min-w-[132px] items-center justify-center rounded-full bg-[#961f33] px-6 py-2.5 font-sans text-[14px] font-semibold text-white shadow-[0_8px_22px_-6px_rgba(150,31,51,0.8)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#b0263d] hover:shadow-[0_12px_26px_-6px_rgba(176,38,61,0.85)] sm:min-w-[138px]"
            >
              Contact Me
            </Link>
          </motion.div>
        </div>

        {/* Right Hero Portrait — High-Res Transparent Studio Cutout with Multi-Layer Studio Shadow */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16, ease: "easeOut" }}
          className="relative mt-6 flex w-full shrink-0 items-end justify-center self-end lg:mt-0 lg:w-[46%] lg:justify-end xl:w-[48%]"
        >
          {/* Ambient studio wall shadow cast behind her silhouette (strictly behind z-10 portrait) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-[54%] z-0 h-[78%] w-[68%] -translate-x-1/2 rounded-full bg-black/70 blur-[48px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-[60%] z-0 h-[62%] w-[52%] -translate-x-1/2 rounded-full bg-black/75 blur-[28px]"
          />

          <div className="relative flex w-full max-w-[360px] items-end justify-center sm:max-w-[440px] lg:max-w-[620px] xl:max-w-[760px]">
            <img
              src="/images/profile/atia-hero-blazer-cutout.png"
              alt="Atia Sanjida"
              width={909}
              height={955}
              className="relative z-10 h-auto max-h-[50svh] w-auto select-none object-contain object-bottom sm:max-h-[56svh] lg:max-h-[78svh]"
              style={{
                filter: "drop-shadow(18px 14px 24px rgba(0, 0, 0, 0.78)) drop-shadow(-8px 10px 32px rgba(0, 0, 0, 0.45))",
              }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
