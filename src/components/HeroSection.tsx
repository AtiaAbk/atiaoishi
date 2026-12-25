"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#1e1e20]"
    >
      {/* Subtle Matte Editorial Charcoal Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(55% 65% at 62% 38%, rgba(44, 44, 48, 0.55) 0%, rgba(30, 30, 32, 0.96) 58%, rgba(22, 22, 24, 1) 100%)",
        }}
      />

      {/* Luminous Circular Backdrop Orb Behind Portrait (matching reference composition) */}
      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
        className="pointer-events-none absolute left-1/2 top-[22%] z-[1] h-[300px] w-[300px] -translate-x-1/2 rounded-full sm:top-[16%] sm:h-[420px] sm:w-[420px] lg:left-[63%] lg:top-[8%] lg:h-[540px] lg:w-[540px] xl:h-[600px] xl:w-[600px]"
        style={{
          background:
            "linear-gradient(135deg, #d84b3e 0%, #a82430 34%, rgba(58, 30, 34, 0.55) 66%, rgba(30, 30, 32, 0) 88%)",
        }}
      />

      {/* Main Content Stage */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-4 pt-20 sm:px-10 sm:pt-28 lg:px-14 lg:pt-28">
        {/* Top/Middle Editorial Split */}
        <div className="relative flex flex-1 flex-col justify-between lg:flex-row lg:items-center">
          {/* Left Editorial Statement */}
          <div className="relative z-20 max-w-[540px] pt-2 sm:pt-4 lg:-mt-10 lg:pt-0">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.04, ease: "easeOut" }}
              className="inline-flex items-center gap-2.5"
            >
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 bg-[#d63e38]"
              />
              <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-white/85 sm:text-[12px]">
                Systems, Security &amp; Applied AI
              </span>
            </motion.div>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
              className="mt-4 font-extrabold uppercase leading-[0.94] tracking-[-0.01em] text-[3.2rem] sm:mt-5 sm:text-[4.6rem] lg:text-[5.4rem] xl:text-[5.9rem]"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              <span className="block">
                <span className="text-white">Systems</span>{" "}
                <span className="text-[#56585c]">That</span>
              </span>
              <span className="block text-[#56585c]">Defend Networks</span>
              <span className="block text-[#56585c]">And Scale AI</span>
            </motion.h1>
          </div>
        </div>
      </div>

      {/* Centered-Right Studio Portrait Layer (behind giant bottom typography, emerging from circle) */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.14, ease: "easeOut" }}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[8] flex justify-center lg:left-[18%]"
      >
        <div className="relative flex items-end justify-center">
          <img
            src="/images/profile/atia-hero-blazer-cutout.png"
            alt="Atia Sanjida"
            width={909}
            height={955}
            className="h-auto max-h-[54svh] w-auto select-none object-contain object-bottom sm:max-h-[64svh] lg:max-h-[82svh] xl:max-h-[84svh]"
            style={{
              filter: "drop-shadow(12px 10px 28px rgba(0, 0, 0, 0.55))",
            }}
          />
        </div>
      </motion.div>

      {/* Bottom Edge Subtle Grounding Fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[10] h-28 bg-gradient-to-t from-[#18181a] via-[#18181a]/55 to-transparent sm:h-36"
      />

      {/* Massive Edge-to-Edge Name Banner + Floating Circular CTA ("HIRE ME NOW") */}
      <div className="relative z-[15] mx-auto w-full max-w-[1440px] px-3 pb-1 sm:px-6 sm:pb-2 lg:px-10 lg:pb-2">
        <div className="relative flex w-full items-end justify-center">
          {/* Floating Circular CTA overlapping left-center gap between ATIA and SANJIDA */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.25, ease: "easeOut" }}
            className="absolute -top-8 left-[32%] z-20 sm:-top-11 sm:left-[34%] lg:-top-14 lg:left-[35%]"
          >
            <Link
              href="/contact"
              className="group flex h-[64px] w-[64px] items-center justify-center rounded-full bg-[#d63e38] p-2 text-center shadow-[0_12px_28px_rgba(214,62,56,0.45)] transition duration-200 hover:scale-105 hover:bg-[#e05248] hover:shadow-[0_16px_34px_rgba(224,82,72,0.58)] sm:h-[88px] sm:w-[88px] lg:h-[108px] lg:w-[108px]"
            >
              <span className="font-sans text-[8.5px] font-bold uppercase leading-[1.25] tracking-[0.06em] text-white sm:text-[10.5px] lg:text-[11.5px]">
                Hire Me
                <br />
                Now
              </span>
            </Link>
          </motion.div>

          {/* Giant Condensed Display Name */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease: "easeOut" }}
            aria-label="Atia Sanjida"
            className="w-full select-none text-center font-extrabold uppercase leading-[0.82] tracking-[-0.015em] text-white"
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: "clamp(3.9rem, 15.8vw, 13.8rem)",
            }}
          >
            ATIA SANJIDA
          </motion.p>
        </div>
      </div>
    </section>
  );
}
