"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";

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
            "radial-gradient(55% 65% at 58% 40%, rgba(44, 44, 48, 0.55) 0%, rgba(30, 30, 32, 0.96) 58%, rgba(22, 22, 24, 1) 100%)",
        }}
      />

      {/* Luminous Circular Backdrop Orb Framed Dead-Center Behind Head/Upper Profile */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[39%] z-[1] -translate-x-1/2 sm:top-[30%] md:left-[56%] lg:left-[59%] lg:top-[8%]"
      >
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="h-[250px] w-[250px] rounded-full sm:h-[380px] sm:w-[380px] lg:h-[540px] lg:w-[540px] xl:h-[600px] xl:w-[600px]"
          style={{
            background:
              "linear-gradient(135deg, #d84b3e 0%, #a82430 34%, rgba(58, 30, 34, 0.52) 66%, rgba(30, 30, 32, 0) 88%)",
          }}
        />
      </div>

      {/* Main Content Stage */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-4 pt-16 sm:px-10 sm:pt-24 lg:px-14 lg:pt-28">
        {/* Top/Middle Editorial Split */}
        <div className="relative flex flex-1 flex-col justify-start lg:flex-row lg:items-center">
          {/* Left Editorial Statement — strictly 3 clean condensed lines */}
          <div className="relative z-20 max-w-[600px] pt-2 sm:pt-4 lg:-mt-12 lg:pt-0">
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
              <span className="font-sans text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white/85 sm:text-[12px]">
                SYSTEMS ENGINEERING &middot; CYBERSECURITY &middot; AI/ML
              </span>
            </motion.div>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
              className="mt-3 font-extrabold uppercase leading-[0.94] tracking-[-0.01em] text-[2.65rem] sm:mt-4 sm:text-[4rem] lg:text-[4.8rem] xl:text-[5.35rem]"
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
            className="h-auto max-h-[50svh] w-auto select-none object-contain object-bottom sm:max-h-[60svh] lg:max-h-[82svh] xl:max-h-[84svh]"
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

      {/* Massive Edge-to-Edge Name Banner + Floating Circular CTA ("HIRE ME NOW") */}
      <div className="relative z-[15] mx-auto w-full max-w-[1440px] px-3 pb-1 sm:px-6 sm:pb-2 lg:px-10 lg:pb-2">
        <div className="relative flex w-full items-end justify-center">
          {/* Floating Circular CTA centered over gap between ATIA and SANJIDA */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.25, ease: "easeOut" }}
            className="absolute -top-9 left-[32%] z-20 sm:-top-12 sm:left-[33%] lg:-top-16 lg:left-[32.5%]"
          >
            <Link
              href="/contact"
              className="group flex h-[56px] w-[56px] items-center justify-center rounded-full bg-[#d63e38] p-1.5 text-center shadow-[0_12px_28px_rgba(214,62,56,0.45)] transition duration-200 hover:scale-105 hover:bg-[#e05248] hover:shadow-[0_16px_34px_rgba(224,82,72,0.58)] sm:h-[86px] sm:w-[86px] sm:p-2 lg:h-[108px] lg:w-[108px]"
            >
              <span className="font-sans text-[7.5px] font-bold uppercase leading-[1.2] tracking-[0.05em] text-white sm:text-[10.5px] lg:text-[11.5px]">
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
              fontSize: "clamp(3.7rem, 15.6vw, 13.8rem)",
            }}
          >
            ATIA SANJIDA
          </motion.p>
        </div>
      </div>

      {/* Bottom-Right Split CTA Button ("[ → | LET'S CHAT ]") in Previous Reference Design */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.3, ease: "easeOut" }}
        className="fixed bottom-[64px] right-3.5 z-30 sm:bottom-[104px] sm:right-6 lg:absolute lg:bottom-7 lg:right-8 xl:right-12"
      >
        <Link
          href="/contact"
          aria-label="Let's Chat — Go to Contact page"
          className="group inline-flex shrink-0 items-stretch overflow-hidden border border-white/25 bg-[#1e1e20]/90 shadow-[0_12px_30px_rgba(0,0,0,0.55)] backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-[#d63e38] hover:shadow-[0_14px_34px_rgba(214,62,56,0.3)]"
        >
          <span className="flex items-center justify-center bg-[#d63e38] px-2.5 py-2 text-white transition-colors duration-200 group-hover:bg-[#e05248] sm:px-3 sm:py-2.5">
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </span>
          <span className="flex items-center px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-white sm:px-4 sm:py-2.5 sm:text-[11px]">
            Let&apos;s Chat
          </span>
        </Link>
      </motion.div>
    </section>
  );
}
