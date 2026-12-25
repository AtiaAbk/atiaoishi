"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUp, Facebook, Github, Linkedin, Mail } from "lucide-react";
import { PROFILE_DATA } from "@/data/profile";

function RedditBrandIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M22 11.78c0-1.24-1-2.25-2.24-2.25-.6 0-1.15.24-1.55.63-1.53-1.09-3.63-1.8-5.97-1.89l1.02-4.78 3.31.71c.04.86.75 1.55 1.62 1.55.9 0 1.63-.73 1.63-1.63S19.09 2.5 18.19 2.5c-.64 0-1.19.37-1.46.91l-3.7-.79a.56.56 0 0 0-.66.43l-1.14 5.34c-2.39.07-4.54.78-6.1 1.88a2.23 2.23 0 0 0-1.56-.63C2.33 9.64 1.33 10.65 1.33 11.89c0 .91.54 1.69 1.32 2.04-.04.24-.06.48-.06.73 0 3.72 4.34 6.74 9.69 6.74s9.69-3.02 9.69-6.74c0-.25-.02-.5-.06-.74.66-.38 1.09-1.1 1.09-1.94zM7.85 13.39c0-.9.73-1.63 1.63-1.63s1.63.73 1.63 1.63-.73 1.63-1.63 1.63-1.63-.73-1.63-1.63zm8.89 4.31c-1.11 1.11-3.23 1.19-4.46 1.19-1.23 0-3.36-.09-4.46-1.19a.48.48 0 0 1 .68-.68c.7.7 2.21.96 3.78.96 1.57 0 3.07-.26 3.78-.96a.48.48 0 0 1 .68.68zm-.26-2.68c-.9 0-1.63-.73-1.63-1.63s.73-1.63 1.63-1.63 1.63.73 1.63 1.63-.73 1.63-1.63 1.63z" />
    </svg>
  );
}

const SOCIAL_ITEMS = [
  { label: "GitHub", href: PROFILE_DATA.socials.github, icon: Github },
  { label: "LinkedIn", href: PROFILE_DATA.socials.linkedin, icon: Linkedin },
  { label: "Facebook", href: PROFILE_DATA.socials.facebook, icon: Facebook },
  { label: "Reddit", href: PROFILE_DATA.socials.reddit, icon: RedditBrandIcon },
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

          {/* Real signature PNG revealed via exact pen-order SVG mask: A -> t -> i -> a -> dot -> swoosh */}
          <button
            type="button"
            onClick={() => setSigKey((k) => k + 1)}
            title="Replay signature animation"
            aria-label="Atia Sanjida signature"
            className="group cursor-pointer self-start rounded-lg focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-portfolio-primary/60 sm:self-auto"
          >
            <svg
              key={sigKey}
              viewBox="0 0 1054 851"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="h-14 w-auto drop-shadow-[0_0_14px_rgba(214,62,56,0.28)] transition-transform duration-300 group-hover:scale-[1.04] sm:h-16"
            >
              <defs>
                <mask id={`atia-sig-mask-${sigKey}`} maskUnits="userSpaceOnUse">
                  {/* 1. 'A' — left curl -> bottom belly -> tall peak -> right diagonal -> crossbar */}
                  <motion.path
                    d="M84 455 C12 490, 12 630, 88 690 C156 742, 232 612, 236 420 C240 240, 224 115, 220 96 C265 135, 375 280, 488 492 C448 485, 325 438, 225 385"
                    stroke="white"
                    strokeWidth={68}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={prefersReducedMotion ? false : { pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.72, delay: 0.05, ease: [0.32, 0.08, 0.24, 1] }}
                  />
                  {/* 2. 't' — tall stem down-right + sweeping crossbar */}
                  <motion.path
                    d="M342 26 C400 95, 490 250, 560 412"
                    stroke="white"
                    strokeWidth={62}
                    strokeLinecap="round"
                    initial={prefersReducedMotion ? false : { pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.34, delay: 0.74, ease: [0.3, 0, 0.25, 1] }}
                  />
                  <motion.path
                    d="M448 318 C515 245, 580 165, 646 112"
                    stroke="white"
                    strokeWidth={58}
                    strokeLinecap="round"
                    initial={prefersReducedMotion ? false : { pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.24, delay: 1.04, ease: [0.3, 0, 0.25, 1] }}
                  />
                  {/* 3. 'i' — stem curving down-right toward 'a' */}
                  <motion.path
                    d="M615 100 C660 185, 725 268, 815 245"
                    stroke="white"
                    strokeWidth={84}
                    strokeLinecap="round"
                    initial={prefersReducedMotion ? false : { pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.24, delay: 1.24, ease: [0.3, 0, 0.25, 1] }}
                  />
                  {/* 4. 'a' — bowl loop + right flick tail */}
                  <motion.path
                    d="M810 215 C765 145, 775 48, 845 45 C915 42, 955 128, 925 205 C900 262, 832 248, 810 215 M925 182 C965 162, 1000 135, 1028 112"
                    stroke="white"
                    strokeWidth={110}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={prefersReducedMotion ? false : { pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.42, delay: 1.44, ease: [0.3, 0.05, 0.25, 1] }}
                  />
                  {/* 5. 'i' dot */}
                  <motion.circle
                    cx={570}
                    cy={66}
                    r={42}
                    fill="white"
                    initial={prefersReducedMotion ? false : { scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.14, delay: 1.84 }}
                  />
                  {/* 6. Final slanted underline swoosh (bottom-left up to top-right) */}
                  <motion.path
                    d="M240 838 C420 660, 700 380, 1046 102"
                    stroke="white"
                    strokeWidth={80}
                    strokeLinecap="round"
                    initial={prefersReducedMotion ? false : { pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.44, delay: 1.94, ease: [0.22, 1, 0.36, 1] }}
                  />
                </mask>
              </defs>
              <image
                href="/images/atia-signature-white.png"
                x="0"
                y="0"
                width="1054"
                height="851"
                mask={`url(#atia-sig-mask-${sigKey})`}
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
