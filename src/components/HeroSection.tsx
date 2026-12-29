"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { Download } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { PROFILE_DATA } from "@/data/profile";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const dragStateRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    moved: boolean;
  } | null>(null);

  const handleResumePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStateRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: offset.x,
      originY: offset.y,
      moved: false,
    };
  };

  const handleResumePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const st = dragStateRef.current;
    if (!st || st.pointerId !== e.pointerId) return;
    const dx = e.clientX - st.startX;
    const dy = e.clientY - st.startY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      st.moved = true;
    }
    if (st.moved) {
      setOffset({ x: st.originX + dx, y: st.originY + dy });
    }
  };

  const handleResumePointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    const st = dragStateRef.current;
    if (!st || st.pointerId !== e.pointerId) return;
    const wasMoved = st.moved;
    dragStateRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (!wasMoved) {
      const link = document.createElement("a");
      link.href = PROFILE_DATA.resumeUrl;
      link.download = "Atia_Sanjida_Resume.pdf";
      link.style.display = "none";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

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

      {/* Left Editorial Headline Stage */}
      <div className="hero-main-stage pointer-events-none relative z-20 mx-auto flex w-full max-w-[1440px] flex-col justify-between px-4 sm:px-8 lg:px-14">
        <div className="relative flex flex-1 flex-col justify-start lg:flex-row lg:items-center">
          <div className="pointer-events-auto relative z-20 max-w-[600px] pt-1 sm:pt-2 lg:-mt-24 lg:pt-0 xl:-mt-28">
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

      {/* Unified Composition: Red Circle + Portrait + Name + HIRE ME NOW */}
      <div className="hero-composition-shell">
        <div className="hero-composition">
          {/* Luminous Circular Backdrop Orb Behind Head & Shoulders */}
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

          {/* Studio Portrait */}
          <div className="hero-portrait-wrap pointer-events-none z-[8]">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14, ease: "easeOut" }}
              className="flex justify-center overflow-visible p-10 -m-10"
            >
              <img
                src="/images/profile/atia-hero-blazer-cutout.png"
                alt="Atia Sanjida"
                width={909}
                height={955}
                className="hero-portrait-img select-none"
                style={{
                  filter: "drop-shadow(12px 10px 28px rgba(0, 0, 0, 0.45))",
                }}
              />
            </motion.div>
          </div>

          {/* Soft Grounding Fade Behind Name */}
          <div
            aria-hidden="true"
            className="hero-comp-fade pointer-events-none z-[10]"
          />

          {/* Single-Line Name + Gap-Overlapping Circular CTA ("HIRE ME NOW") */}
          <div className="hero-name-anchor pointer-events-auto z-[15]">
            <div className="hero-cta-wrap pointer-events-auto z-20">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, delay: 0.25, ease: "easeOut" }}
              >
                <Link
                  href="/hire"
                  className="hero-cta-btn group pointer-events-auto flex cursor-pointer items-center justify-center rounded-full bg-[#d63e38] p-2 text-center shadow-[0_12px_28px_rgba(214,62,56,0.45)] transition duration-200 hover:scale-[1.07] hover:bg-[#ea584c] hover:shadow-[0_0_26px_rgba(234,88,76,0.52),0_18px_40px_rgba(234,88,76,0.68)]"
                >
                  <span className="hero-cta-label font-sans font-bold uppercase leading-[1.2] tracking-[0.05em] text-white">
                    Hire Me{" "}
                    <br />
                    Now
                  </span>
                </Link>
              </motion.div>
            </div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: "easeOut" }}
              aria-label="Atia Sanjida"
              className="hero-display-name select-none text-center font-extrabold uppercase tracking-[-0.015em] text-white"
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
              }}
            >
              ATIA SANJIDA
            </motion.p>
          </div>
        </div>
      </div>
      {/* Minimal Transparent Movable Resume Download Icon */}
      <button
        type="button"
        draggable={false}
        aria-label="Download Resume (PDF)"
        title="Download Resume · Drag to move"
        onPointerDown={handleResumePointerDown}
        onPointerMove={handleResumePointerMove}
        onPointerUp={handleResumePointerUp}
        onPointerCancel={() => {
          dragStateRef.current = null;
        }}
        style={{
          transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
          minHeight: "34px",
        }}
        className="fixed bottom-4 right-4 z-40 flex h-[34px] w-[34px] cursor-grab touch-none select-none items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/40 opacity-45 backdrop-blur-sm transition-[opacity,background-color,border-color,color,box-shadow] duration-200 hover:scale-110 hover:border-[#ea584c] hover:bg-[#d63e38]/90 hover:text-white hover:opacity-100 hover:shadow-[0_0_18px_rgba(234,88,76,0.55)] focus-visible:opacity-100 focus-visible:outline-none active:cursor-grabbing sm:bottom-6 sm:right-6"
      >
        <Download className="pointer-events-none h-3.5 w-3.5" />
      </button>
    </section>
  );
}
