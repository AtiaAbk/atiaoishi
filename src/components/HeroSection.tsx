"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="hero-section relative isolate bg-[#1e1e20]"
    >
      {/* Subtle Matte Editorial Charcoal Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(55% 65% at 58% 40%, rgba(44, 44, 48, 0.55) 0%, rgba(30, 30, 32, 0.96) 58%, rgba(22, 22, 24, 1) 100%)",
        }}
      />

      {/* Luminous Circular Backdrop Orb Framed Behind Head/Upper Profile */}
      <div
        aria-hidden="true"
        className="hero-orb-wrap pointer-events-none z-[1]"
      >
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="hero-orb rounded-full"
          style={{
            background:
              "linear-gradient(135deg, #d84b3e 0%, #a82430 34%, rgba(58, 30, 34, 0.52) 66%, rgba(30, 30, 32, 0) 88%)",
          }}
        />
      </div>

      {/* Main Content Stage */}
      <div className="hero-main-stage relative z-10 mx-auto flex w-full max-w-[1440px] flex-col justify-between px-4 sm:px-8 lg:px-14">
        {/* Top/Middle Editorial Split */}
        <div className="relative flex flex-1 flex-col justify-start lg:flex-row lg:items-center">
          {/* Left Editorial Statement — strictly 3 clean condensed lines */}
          <div className="relative z-20 max-w-[600px] pt-1 sm:pt-2 lg:-mt-10 lg:pt-0">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.04, ease: "easeOut" }}
              className="inline-flex flex-wrap items-center gap-2 sm:gap-2.5"
            >
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 shrink-0 bg-[#d63e38]"
              />
              <span className="hero-eyebrow-text font-sans font-semibold uppercase text-white/85">
                SYSTEMS ENGINEERING &middot; CYBERSECURITY &middot; AI/ML
              </span>
            </motion.div>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
              className="hero-headline mt-2.5 font-extrabold uppercase tracking-[-0.01em] sm:mt-3.5"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              <span className="block whitespace-nowrap">
                <span className="text-white">Building</span>{" "}
                <span className="text-white/[0.24]">Systems</span>
              </span>
              <span className="block whitespace-nowrap text-white/[0.24]">
                That Think
              </span>
              <span className="block whitespace-nowrap text-white/[0.24]">
                And Defend.
              </span>
            </motion.h1>
          </div>
        </div>
      </div>

      {/* Studio Portrait Layer (never overlaps headline; emerges cleanly from circle) */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.14, ease: "easeOut" }}
        className="hero-portrait-wrap pointer-events-none z-[8]"
      >
        <div className="relative flex items-end justify-center">
          <img
            src="/images/profile/atia-hero-blazer-cutout.png"
            alt="Atia Sanjida"
            width={909}
            height={955}
            className="hero-portrait-img select-none"
            style={{
              filter: "drop-shadow(12px 10px 28px rgba(0, 0, 0, 0.55))",
            }}
          />
        </div>
      </motion.div>

      {/* Bottom Edge Subtle Grounding Fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[10] h-24 bg-gradient-to-t from-[#18181a] via-[#18181a]/55 to-transparent sm:h-36"
      />

      {/* Massive Edge-to-Edge Name Banner + Circular CTA ("HIRE ME NOW") anchored to name container */}
      <div className="hero-name-stage relative z-[15] mx-auto w-full max-w-[1440px] px-3 sm:px-6 lg:px-10">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18, ease: "easeOut" }}
          className="hero-name-inner"
        >
          {/* First word */}
          <p
            aria-label="Atia Sanjida"
            className="hero-display-name select-none font-extrabold uppercase tracking-[-0.015em] text-white"
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
            }}
          >
            ATIA
          </p>

          {/* Gap anchor between ATIA and SANJIDA so the CTA never drifts across widths */}
          <div className="hero-name-gap">
            <div className="hero-cta-wrap z-20">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, delay: 0.25, ease: "easeOut" }}
              >
                <Link
                  href="/hire"
                  className="hero-cta-btn group flex items-center justify-center rounded-full bg-[#d63e38] p-1.5 text-center shadow-[0_12px_28px_rgba(214,62,56,0.45)] transition duration-200 hover:scale-105 hover:bg-[#e05248] hover:shadow-[0_16px_34px_rgba(224,82,72,0.58)] sm:p-2"
                >
                  <span className="hero-cta-label font-sans font-bold uppercase leading-[1.2] tracking-[0.05em] text-white">
                    Hire Me{" "}
                    <br />
                    Now
                  </span>
                </Link>
              </motion.div>
            </div>
          </div>

          {/* Second word */}
          <p
            aria-hidden="true"
            className="hero-display-name select-none font-extrabold uppercase tracking-[-0.015em] text-white"
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
            }}
          >
            SANJIDA
          </p>
        </motion.div>
      </div>
    </section>
  );
}
