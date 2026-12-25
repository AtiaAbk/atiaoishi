"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUp, AtSign, Github, Linkedin, Mail, MessageSquare } from "lucide-react";
import { PROFILE_DATA } from "@/data/profile";
import {
  SIGNATURE_DOT,
  SIGNATURE_STROKES,
  SIGNATURE_VIEWBOX,
} from "@/data/signaturePaths";

const SOCIAL_ITEMS = [
  { label: "GitHub", href: PROFILE_DATA.socials.github, icon: Github },
  { label: "LinkedIn", href: PROFILE_DATA.socials.linkedin, icon: Linkedin },
  { label: "Twitter / X", href: PROFILE_DATA.socials.twitter, icon: AtSign },
  { label: "Discord", href: PROFILE_DATA.socials.discord, icon: MessageSquare },
  { label: "Email", href: `mailto:${PROFILE_DATA.email}`, icon: Mail, external: false },
];

export function Footer() {
  const prefersReducedMotion = useReducedMotion();
  const [sigKey, setSigKey] = useState(0);
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] bg-gradient-to-b from-[#131517] to-[#0e1011] py-10">
      {/* Subtle top crimson-ember hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-portfolio-primary/55 to-transparent"
      />
      {/* Delicate ambient radial glow drifting beneath the top hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[36rem] -translate-x-1/2 rounded-full bg-portfolio-primary/[0.08] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main minimal row: Logo + 1-line quote on left, Interactive Calligraphic Signature on right */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Link
              href="/"
              aria-label="Atia Sanjida Oishi — Home"
              className="group inline-flex items-center focus:outline-none"
            >
              <img
                src="/images/atia-logo-mark.png"
                alt="A"
                width={714}
                height={686}
                className="h-7 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
              />
              <span
                className="ml-1.5 text-[1.7rem] font-extrabold uppercase leading-none tracking-[0.03em]"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                <span className="bg-gradient-to-b from-white via-[#d4d8de] to-[#7b818a] bg-clip-text text-transparent">
                  T
                </span>
                <span className="text-[#d63e38]">!</span>
                <span className="bg-gradient-to-b from-white via-[#d4d8de] to-[#7b818a] bg-clip-text text-transparent">
                  A
                </span>
              </span>
            </Link>

            <p className="mt-2.5 text-xs text-portfolio-muted italic sm:text-[13px]">
              “Dissecting systems from memory layout to logic.”
            </p>
          </div>

          {/* Real handwritten signature animated stroke-by-stroke like signing with a pen (click to replay) */}
          <button
            type="button"
            onClick={() => setSigKey((k) => k + 1)}
            title="Replay signature animation"
            aria-label="Atia Sanjida signature"
            className="group cursor-pointer self-start rounded-lg focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-portfolio-primary/60 sm:self-auto"
          >
            <svg
              key={sigKey}
              viewBox={SIGNATURE_VIEWBOX}
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="h-14 w-auto text-[#f2f4f7] drop-shadow-[0_0_14px_rgba(214,62,56,0.28)] transition-transform duration-300 group-hover:scale-[1.04] sm:h-16"
            >
              {SIGNATURE_STROKES.map((stroke, idx) => (
                <motion.path
                  key={`sig-stroke-${idx}`}
                  d={stroke.d}
                  stroke="currentColor"
                  strokeWidth={13}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0.15 }}
                  whileInView={{ pathLength: 1, opacity: 0.96 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    pathLength: {
                      duration: stroke.duration,
                      delay: stroke.delay,
                      ease: [0.32, 0, 0.25, 1],
                    },
                    opacity: {
                      duration: 0.08,
                      delay: stroke.delay,
                    },
                  }}
                />
              ))}
              <motion.circle
                cx={SIGNATURE_DOT.cx}
                cy={SIGNATURE_DOT.cy}
                r={SIGNATURE_DOT.r + 3.5}
                fill="#e85c3f"
                initial={prefersReducedMotion ? false : { scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 0.95 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.22,
                  delay: SIGNATURE_DOT.delay,
                  ease: "easeOut",
                }}
              />
            </svg>
          </button>
        </div>

        {/* Bottom hairline bar */}
        <div className="mt-7 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-5 sm:flex-row sm:items-center">
          <p className="font-mono text-[11px] tracking-[0.02em] text-portfolio-muted/80">
            © {year} Atia Sanjida
          </p>

          <div className="flex items-center gap-2">
            {SOCIAL_ITEMS.map(({ label, href, icon: Icon, external = true }) => (
              <a
                key={label}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                aria-label={label}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.09] bg-[#16191a] text-portfolio-muted shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-portfolio-primary/70 hover:bg-portfolio-primary/10 hover:text-white hover:shadow-[0_6px_18px_-6px_rgba(214,62,56,0.55)]"
              >
                <Icon className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group inline-flex items-center gap-1.5 rounded-full border border-white/[0.09] bg-[#16191a]/80 px-3 py-1 font-mono text-[10.5px] tracking-[0.08em] text-portfolio-muted uppercase transition-all duration-200 hover:-translate-y-0.5 hover:border-portfolio-primary/60 hover:text-white hover:shadow-[0_6px_18px_-6px_rgba(214,62,56,0.45)]"
          >
            <span>Top</span>
            <ArrowUp className="h-3 w-3 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:text-portfolio-lavender" />
          </button>
        </div>
      </div>
    </footer>
  );
}
