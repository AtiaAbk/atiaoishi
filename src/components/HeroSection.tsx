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
        <div className="my-auto flex max-w-[580px] flex-col items-center text-center lg:mb-auto lg:mt-auto lg:items-start lg:pb-10 lg:text-left">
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

        {/* Right Hero Portrait — Studio-Lit Seamless Maroon-Dress Cutout */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16, ease: "easeOut" }}
          className="relative mt-8 flex w-full shrink-0 items-end justify-center self-end lg:mt-0 lg:w-[46%] xl:w-[48%]"
        >
          {/* Studio rim backlight behind head & shoulders */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-14 left-1/2 h-[72%] w-[78%] -translate-x-1/2 rounded-full opacity-55 blur-3xl"
            style={{
              background:
                "radial-gradient(ellipse at 52% 42%, rgba(128, 134, 144, 0.24) 0%, rgba(142, 29, 47, 0.16) 44%, rgba(20, 23, 27, 0) 74%)",
            }}
          />

          {/* Soft grounded shadow behind portrait falling into the dark backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-8 left-[58%] h-[68%] w-[52%] -translate-x-1/2 rounded-full bg-black/50 blur-3xl"
          />

          <div className="relative flex w-full max-w-[390px] items-end justify-center sm:max-w-[440px] lg:max-w-[540px] xl:max-w-[600px]">
            <img
              src="/images/profile/atia-hero-maroon-cutout.png"
              alt="Atia Sanjida"
              width={949}
              height={1404}
              className="relative z-10 h-auto max-h-[62svh] w-auto select-none object-contain object-bottom brightness-[0.92] contrast-[1.06] saturate-[0.95] drop-shadow-[16px_14px_34px_rgba(0,0,0,0.68)] sm:max-h-[68svh] lg:max-h-[88svh]"
            />
          </div>

          {/* Soft bottom edge fade into dark background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-[#13161a] via-[#13161a]/55 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}
