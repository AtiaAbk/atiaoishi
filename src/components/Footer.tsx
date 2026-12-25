"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUp, AtSign, Github, Linkedin, Mail, MessageSquare } from "lucide-react";
import { PROFILE_DATA } from "@/data/profile";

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

          {/* Clickable signature subtly replays the calligraphic ink animation */}
          <button
            type="button"
            onClick={() => setSigKey((k) => k + 1)}
            title="Replay signature animation"
            aria-label="Atia Sanjida signature"
            className="group cursor-pointer self-start rounded-lg focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-portfolio-primary/60 sm:self-auto"
          >
            <svg
              key={sigKey}
              viewBox="0 0 260 72"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="h-12 w-auto text-[#eef0f3] drop-shadow-[0_0_12px_rgba(214,62,56,0.22)] transition-transform duration-300 group-hover:scale-[1.03] sm:h-[54px]"
            >
              {/* Graceful calligraphic "Atia" ink stroke */}
              <motion.path
                d="M14 54 C24 22, 34 10, 41 9 C47 8, 43 44, 49 52 C54 58, 66 28, 74 16 C79 8, 76 44, 83 50 C88 55, 100 32, 106 27 C110 24, 109 47, 115 50 C121 53, 134 32, 144 30 C150 29, 144 48, 152 50 C162 52, 184 26, 206 24 C224 22, 232 34, 244 31"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0.15 }}
                whileInView={{ pathLength: 1, opacity: 0.94 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* A-crossbar swoosh */}
              <motion.path
                d="M22 39 C38 35, 58 31, 86 30"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 0.72 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.55, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* Crimson ink underline flourish */}
              <motion.path
                d="M24 61 C78 55, 146 51, 224 54 C236 54.5, 244 55.5, 250 56"
                stroke="#d63e38"
                strokeWidth="1.65"
                strokeLinecap="round"
                initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 0.9 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.85, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* Ember dot */}
              <motion.circle
                cx="108"
                cy="18"
                r="2.2"
                fill="#e85c3f"
                initial={prefersReducedMotion ? false : { scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.28, delay: 1.05 }}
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
