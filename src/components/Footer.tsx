"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUp,
  Check,
  Copy,
  Download,
  Facebook,
  Github,
  Linkedin,
  Mail,
  MessageSquare,
} from "lucide-react";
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
    <footer className="relative overflow-x-clip bg-gradient-to-b from-[#131618] to-[#0b0d0e] pt-12 pb-8 shadow-[0_-26px_60px_-16px_rgba(0,0,0,0.94)]">
      {/* Soft ambient crimson aura at top center (fluid max width prevents horizontal overflow) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-52 w-[min(40rem,92vw)] -translate-x-1/2 rounded-full bg-portfolio-primary/[0.08] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Studio Grid: Brand & Editorial Principle (Left) | QR Pod (Center) | Signature (Right) */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left: Brand Wordmark + Refined Engineering Philosophy */}
          <div className="lg:col-span-5">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/"
                aria-label="Atia Sanjida Oishi — Home"
                className="group inline-flex min-h-[44px] items-center focus:outline-none"
              >
                <img
                  src="/images/atia-logo-mark.png"
                  alt="A"
                  width={714}
                  height={686}
                  className="h-7 w-auto object-contain transition-transform duration-200 group-hover:scale-105 sm:h-8"
                />
                <span
                  className="ml-1.5 text-[1.75rem] font-extrabold uppercase leading-none tracking-[0.03em] sm:text-[1.9rem]"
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
              <span className="rounded-full bg-[#1a1e21] px-2.5 py-0.5 font-mono text-[10px] tracking-[0.12em] text-portfolio-muted uppercase shadow-[0_6px_16px_-4px_rgba(0,0,0,0.8)]">
                Systems · Security · AI
              </span>
            </div>

            {/* Borderless Shadow-Elevated Quote Capsule */}
            <figure className="mt-4 max-w-md rounded-2xl bg-[#16191c]/95 p-4 shadow-[0_16px_36px_-12px_rgba(0,0,0,0.85)]">
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-0.5 select-none font-heading text-2xl font-extrabold leading-none text-portfolio-primary"
                >
                  “
                </span>
                <div>
                  <blockquote className="text-[13px] font-medium leading-relaxed text-[#e3e6ea] sm:text-[13.5px]">
                    Engineering systems that think with clarity and defend with precision — built from first principles up.
                  </blockquote>
                  <figcaption className="mt-2 flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-portfolio-muted/80 uppercase">
                    <span className="h-1 w-1 rounded-full bg-portfolio-primary" />
                    <span>Engineering Ethos</span>
                  </figcaption>
                </div>
              </div>
            </figure>
          </div>

          {/* Center: Borderless Shadow-Elevated Portable QR Studio Pod */}
          <div className="flex justify-start sm:justify-center lg:col-span-3">
            <div className="flex flex-wrap items-center gap-3.5 rounded-2xl bg-[#16191c] p-3.5 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.88)]">
              <a
                href="/images/atia-about-qr.png"
                download="atia-sanjida-about-qr.png"
                title="Scan or click to download QR PNG"
                aria-label="Portfolio QR code linking to About Me"
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-[0_10px_24px_-6px_rgba(0,0,0,0.8)] transition-transform duration-200 hover:scale-105"
              >
                <img
                  src="/images/atia-about-qr.png"
                  alt="QR code linking to Atia Sanjida About Me"
                  width={72}
                  height={72}
                  className="h-16 w-16"
                />
              </a>

              <div className="flex flex-col gap-2">
                <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-portfolio-muted uppercase">
                  Quick Access QR
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href="/images/atia-about-qr.png"
                    download="atia-sanjida-about-qr.png"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#202428] px-3.5 py-2 font-mono text-[11px] font-semibold text-portfolio-text shadow-[0_6px_14px_-4px_rgba(0,0,0,0.78)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-portfolio-primary hover:text-white hover:shadow-[0_8px_18px_-4px_rgba(214,62,56,0.65)]"
                  >
                    <Download className="h-3 w-3" />
                    <span>PNG</span>
                  </a>
                  <a
                    href="/images/atia-about-qr.svg"
                    download="atia-sanjida-about-qr.svg"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#202428] px-3.5 py-2 font-mono text-[11px] font-semibold text-portfolio-text shadow-[0_6px_14px_-4px_rgba(0,0,0,0.78)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-portfolio-primary hover:text-white hover:shadow-[0_8px_18px_-4px_rgba(214,62,56,0.65)]"
                  >
                    <Download className="h-3 w-3" />
                    <span>SVG</span>
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => void handleCopyQrLink()}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#202428] px-3.5 py-2 font-mono text-[11px] font-semibold text-portfolio-muted shadow-[0_6px_14px_-4px_rgba(0,0,0,0.78)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2a2f34] hover:text-white hover:shadow-[0_8px_18px_-4px_rgba(214,62,56,0.45)]"
                >
                  {copiedQr ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy Link</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right: Smooth Single-Stroke Solid Signature + Location Caption */}
          <div className="flex justify-start lg:col-span-4 lg:justify-end">
            <button
              type="button"
              onClick={() => setSigKey((k) => k + 1)}
              title="Click to replay signature"
              aria-label="Atia Sanjida signature"
              className="group flex min-h-[44px] cursor-pointer flex-col items-start rounded-xl px-2 py-1 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-portfolio-primary/60 lg:items-end"
            >
              <svg
                key={sigKey}
                viewBox="0 0 280 78"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="h-14 w-auto drop-shadow-[0_6px_16px_rgba(0,0,0,0.75)] transition-transform duration-300 group-hover:scale-[1.03] sm:h-16"
              >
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
        </div>

        {/* Bottom Floating Dock Bar (Zero border lines — pure shadow elevation + >= 44px touch buttons) */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl bg-[#14171a]/90 px-3 py-3.5 shadow-[0_16px_38px_-12px_rgba(0,0,0,0.88)] sm:px-5 md:flex-row">
          <p className="text-center font-mono text-[11px] tracking-[0.03em] text-portfolio-muted/85 md:text-left">
            © {year} Atia Sanjida · All rights reserved
          </p>

          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
            {SOCIAL_ITEMS.map(({ label, href, icon: Icon, external = true }) => (
              <a
                key={label}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                aria-label={label}
                title={label}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1e2226] text-portfolio-muted shadow-[0_8px_18px_-6px_rgba(0,0,0,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-portfolio-primary hover:text-white hover:shadow-[0_10px_22px_-4px_rgba(214,62,56,0.7)]"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#1e2226] px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.08em] text-portfolio-text uppercase shadow-[0_8px_18px_-6px_rgba(0,0,0,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-portfolio-primary hover:text-white hover:shadow-[0_10px_22px_-4px_rgba(214,62,56,0.7)]"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
