"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUp,
  ArrowUpRight,
  AtSign,
  FileText,
  Github,
  Linkedin,
  Mail,
  MessageSquare,
} from "lucide-react";
import { PROFILE_DATA } from "@/data/profile";

const FOOTER_INDEX = [
  { num: "01", label: "Home", href: "/" },
  { num: "02", label: "About", href: "/about" },
  { num: "03", label: "Skills", href: "/skills" },
  { num: "04", label: "Projects", href: "/projects" },
  { num: "05", label: "Research", href: "/research" },
  { num: "06", label: "Experience", href: "/experience" },
  { num: "07", label: "Contact", href: "/contact" },
];

const SOCIAL_ITEMS = [
  {
    label: "GitHub (@AtiaAbk)",
    href: PROFILE_DATA.socials.github,
    icon: Github,
  },
  {
    label: "LinkedIn (Atia Sanjida)",
    href: PROFILE_DATA.socials.linkedin,
    icon: Linkedin,
  },
  {
    label: "Twitter / X (@AtiaOishe)",
    href: PROFILE_DATA.socials.twitter,
    icon: AtSign,
  },
  {
    label: "Discord (atia_abk)",
    href: PROFILE_DATA.socials.discord,
    icon: MessageSquare,
  },
  {
    label: "Email Atia Sanjida",
    href: `mailto:${PROFILE_DATA.email}`,
    icon: Mail,
    external: false,
  },
];

function HandwrittenSignature({ reduced }: { reduced: boolean | null }) {
  return (
    <div className="flex flex-col items-start lg:items-end">
      <svg
        viewBox="0 0 280 76"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Atia Sanjida signature"
        className="h-14 w-auto text-[#e5e8ec] sm:h-16"
      >
        {/* Flowing artistic single-stroke signature: "Atia S." */}
        <motion.path
          d="M16 56 C24 30, 34 14, 41 12 C46 11, 44 48, 49 54 C53 58, 63 36, 70 28 C76 21, 78 44, 83 49 C88 53, 98 31, 105 26 C111 22, 110 47, 116 50 C122 52, 132 34, 140 31 C146 29, 146 46, 152 47 C160 49, 174 22, 192 18 C206 15, 200 32, 186 35 C173 38, 178 52, 196 49 C212 46, 224 33, 236 32 C246 31, 252 42, 264 38"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={reduced ? false : { pathLength: 0, opacity: 0.2 }}
          whileInView={{ pathLength: 1, opacity: 0.92 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        />
        {/* Crimson flourish underline stroke */}
        <motion.path
          d="M28 63 C82 58, 148 54, 214 55 C232 55.2, 246 57, 258 58"
          stroke="#d63e38"
          strokeWidth="1.6"
          strokeLinecap="round"
          initial={reduced ? false : { pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.85 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.9, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
        />
        {/* Signature i-dot */}
        <motion.circle
          cx="106"
          cy="17"
          r="2.1"
          fill="#e85c3f"
          initial={reduced ? false : { scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.3, delay: 0.95 }}
        />
      </svg>
      <p className="mt-1 font-mono text-[10.5px] tracking-[0.14em] text-portfolio-muted/75 uppercase">
        // signed digitally · rajshahi, bd
      </p>
    </div>
  );
}

export function Footer() {
  const prefersReducedMotion = useReducedMotion();
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] bg-[#121415] pt-16 pb-10">
      {/* Subtle top crimson hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-portfolio-primary/50 to-transparent"
      />
      {/* Quiet bottom-left obsidian-crimson ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-portfolio-primary/[0.07] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Upper Editorial Colophon */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Brand Logo, Core Info & Philosophy Quote */}
          <div className="lg:col-span-6">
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
                className="h-8 w-auto object-contain transition-transform duration-200 group-hover:scale-105 sm:h-9"
              />
              <span
                className="ml-1.5 text-[1.9rem] font-extrabold uppercase leading-none tracking-[0.03em] sm:text-[2.15rem]"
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

            <p className="mt-4 max-w-md text-sm leading-relaxed text-portfolio-muted">
              <span className="font-semibold text-portfolio-text">
                {PROFILE_DATA.fullName}
              </span>{" "}
              — Co-Founder at{" "}
              <a
                href={PROFILE_DATA.socials.foxbat}
                target="_blank"
                rel="noopener noreferrer"
                className="text-portfolio-text/90 underline decoration-portfolio-primary/50 underline-offset-4 transition hover:text-portfolio-lavender"
              >
                Foxbat Intelligence
              </a>
              . {PROFILE_DATA.badgeText} · {PROFILE_DATA.location}.
            </p>

            {/* Minimal Artistic Engineering Quote */}
            <blockquote className="mt-6 max-w-lg border-l border-portfolio-primary/65 pl-4">
              <p className="text-[14.5px] leading-relaxed font-normal text-[#d4d8de] italic sm:text-[15.5px]">
                “Dissecting systems from memory layout to logic — building
                software that thinks cleanly and defends silently.”
              </p>
              <footer className="mt-2 font-mono text-[11px] tracking-[0.12em] text-portfolio-muted/80 uppercase">
                — First Principles · Atia Sanjida
              </footer>
            </blockquote>
          </div>

          {/* Right: Numbered Navigation Index + Direct Channels */}
          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-6 lg:justify-items-end">
            <nav aria-label="Footer Navigation" className="w-full max-w-[260px]">
              <p className="font-mono text-[10.5px] font-medium tracking-[0.16em] text-portfolio-muted/70 uppercase">
                Index
              </p>
              <ul className="mt-3.5 grid grid-cols-2 gap-x-6 gap-y-2.5">
                {FOOTER_INDEX.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group inline-flex items-baseline gap-2 text-xs text-portfolio-muted transition-colors duration-200 hover:text-white sm:text-[13px]"
                    >
                      <span className="font-mono text-[10px] text-portfolio-primary/80 transition-colors duration-200 group-hover:text-portfolio-lavender">
                        {item.num}
                      </span>
                      <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                        {item.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="w-full max-w-[260px]">
              <p className="font-mono text-[10.5px] font-medium tracking-[0.16em] text-portfolio-muted/70 uppercase">
                Direct
              </p>
              <div className="mt-3.5 flex flex-col gap-2">
                <a
                  href={`mailto:${PROFILE_DATA.email}`}
                  className="group inline-flex items-center justify-between rounded-lg border border-white/[0.08] bg-[#171a1b]/90 px-3 py-2 text-xs text-portfolio-text transition-all duration-200 hover:border-portfolio-primary/45 hover:text-white"
                >
                  <span className="truncate font-mono">{PROFILE_DATA.email}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-portfolio-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-portfolio-lavender" />
                </a>
                <a
                  href={PROFILE_DATA.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-between rounded-lg border border-white/[0.08] bg-[#171a1b]/90 px-3 py-2 text-xs text-portfolio-text transition-all duration-200 hover:border-portfolio-primary/45 hover:text-white"
                >
                  <span className="inline-flex items-center gap-2">
                    <FileText className="h-3.5 w-3.5 text-portfolio-primary" />
                    <span>Curriculum Vitae</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-portfolio-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-portfolio-lavender" />
                </a>
              </div>

              <div className="mt-4 flex items-center gap-2">
                {SOCIAL_ITEMS.map(({ label, href, icon: Icon, external = true }) => (
                  <a
                    key={label}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    aria-label={label}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.08] bg-[#171a1b] text-portfolio-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-portfolio-primary/65 hover:text-white hover:shadow-[0_6px_18px_-6px_rgba(214,62,56,0.5)]"
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Middle Artistic Signature Band */}
        <div className="mt-12 flex flex-col justify-between gap-6 border-t border-white/[0.06] pt-8 lg:flex-row lg:items-end">
          <div className="flex flex-wrap items-center gap-3 text-xs text-portfolio-muted">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#171a1b]/90 px-3 py-1 font-mono text-[11px] text-[#c8cdd2]">
              <span className="h-1.5 w-1.5 rounded-full bg-portfolio-primary animate-pulse-glow" />
              Open to Research &amp; Security Collaboration
            </span>
          </div>

          <HandwrittenSignature reduced={prefersReducedMotion} />
        </div>

        {/* Bottom Hairline Colophon */}
        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-white/[0.05] pt-6 text-[11.5px] text-portfolio-muted/80 sm:flex-row sm:items-center">
          <p className="font-mono">
            © {year} Atia Sanjida · Built with systems mindset
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.08em] text-portfolio-muted uppercase transition-colors duration-200 hover:text-white"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:text-portfolio-lavender" />
          </button>
        </div>
      </div>
    </footer>
  );
}
