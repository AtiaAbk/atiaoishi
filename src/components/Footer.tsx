"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUp, Check, Facebook, Github, Linkedin, Mail, MessageSquare } from "lucide-react";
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
  { label: "Discord", href: PROFILE_DATA.socials.discord, icon: MessageSquare },
  { label: "Email", href: `mailto:${PROFILE_DATA.email}`, icon: Mail, external: false },
];

export function Footer() {
  const prefersReducedMotion = useReducedMotion();
  const [sigKey, setSigKey] = useState(0);
  const [copiedQr, setCopiedQr] = useState(false);
  const year = new Date().getFullYear();
  const aboutShareUrl = `${PROFILE_DATA.socials.existingPortfolio}/about`;

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  const handleCopyQrLink = async () => {
    try {
      await navigator.clipboard.writeText(aboutShareUrl);
      setCopiedQr(true);
      window.setTimeout(() => setCopiedQr(false), 1800);
    } catch {
      // Ignore clipboard errors
    }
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
        {/* Main row: Logo + quote (left), QR code + clickable text actions (center), Signature (right) */}
        <div className="grid gap-8 sm:grid-cols-3 sm:items-end">
          {/* Left: Logo & Quote */}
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

          {/* Center: QR Code + clickable text actions (PNG / SVG / Copy Link) */}
          <div className="flex flex-col items-start gap-2 sm:items-center">
            <a
              href="/images/atia-about-qr.png"
              download="atia-sanjida-about-qr.png"
              title="Scan or click to download QR PNG"
              aria-label="Portfolio QR code linking to About Me"
              className="shrink-0 rounded-xl border border-white/10 bg-white p-1.5 shadow-[0_8px_22px_-8px_rgba(214,62,56,0.4)] transition-transform duration-200 hover:-translate-y-0.5 hover:scale-105"
            >
              <img
                src="/images/atia-about-qr.png"
                alt="QR code linking to Atia Sanjida About Me"
                width={64}
                height={64}
                className="h-14 w-14 sm:h-16 sm:w-16"
              />
            </a>

            <div className="flex items-center gap-2.5 font-mono text-[10.5px] tracking-[0.06em] text-portfolio-muted">
              <a
                href="/images/atia-about-qr.png"
                download="atia-sanjida-about-qr.png"
                className="transition-colors hover:text-portfolio-lavender"
              >
                PNG
              </a>
              <span aria-hidden="true" className="text-white/20">
                ·
              </span>
              <a
                href="/images/atia-about-qr.svg"
                download="atia-sanjida-about-qr.svg"
                className="transition-colors hover:text-portfolio-lavender"
              >
                SVG
              </a>
              <span aria-hidden="true" className="text-white/20">
                ·
              </span>
              <button
                type="button"
                onClick={() => void handleCopyQrLink()}
                className="inline-flex items-center gap-1 transition-colors hover:text-portfolio-lavender"
              >
                {copiedQr ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <span>Copy Link</span>
                )}
              </button>
            </div>
          </div>

          {/* Right: Smooth sequential calligraphic signature matched to theme + caption (click to replay) */}
          <button
            type="button"
            onClick={() => setSigKey((k) => k + 1)}
            title="Replay signature"
            aria-label="Atia Sanjida signature"
            className="group flex cursor-pointer flex-col items-start justify-self-start rounded-lg focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-portfolio-primary/60 sm:items-end sm:justify-self-end"
          >
            <svg
              key={sigKey}
              viewBox="0 0 280 78"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="h-14 w-auto drop-shadow-[0_0_12px_rgba(214,62,56,0.25)] transition-transform duration-300 group-hover:scale-[1.03] sm:h-16"
            >
              {/* 1. Single continuous flowing calligraphic stroke (solid crisp white-silver ink) */}
              <motion.path
                d="M18 54 C28 18, 41 10, 46 10 C51 10, 47 46, 54 53 C61 60, 74 28, 84 16 C90 9, 86 44, 93 50 C100 56, 114 31, 121 26 C126 22, 123 47, 130 50 C137 53, 152 30, 164 28 C172 27, 163 48, 173 50 C185 52, 210 24, 232 23 C248 22, 256 35, 266 31"
                stroke="#e5e8ec"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0.15 }}
                whileInView={{ pathLength: 1, opacity: 0.95 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 1.45, ease: [0.3, 0.04, 0.25, 1] }}
              />
              {/* 2. Graceful 'A' & 't' crossbar swoosh */}
              <motion.path
                d="M28 38 C52 33, 76 29, 108 28"
                stroke="#d4d8de"
                strokeWidth="1.5"
                strokeLinecap="round"
                initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 0.78 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.36, delay: 1.25, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* 3. Theme crimson underline flourish (solid color) */}
              <motion.path
                d="M24 64 C84 57, 162 54, 256 59"
                stroke="#d63e38"
                strokeWidth="1.7"
                strokeLinecap="round"
                initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 0.9 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.75, delay: 1.45, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* 4. Accent ember 'i' dot */}
              <motion.circle
                cx="123"
                cy="16"
                r="2.4"
                fill="#e85c3f"
                initial={prefersReducedMotion ? false : { scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.25, delay: 1.55, ease: "easeOut" }}
              />
            </svg>

            <motion.span
              key={`cap-${sigKey}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 3 }}
              whileInView={{ opacity: 0.85, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.5, delay: 1.7 }}
              className="mt-0.5 font-mono text-[9.5px] tracking-[0.22em] text-portfolio-muted/80 uppercase"
            >
              Atia Sanjida · Rajshahi, BD
            </motion.span>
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
