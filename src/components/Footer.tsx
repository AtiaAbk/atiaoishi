"use client";

import React from "react";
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
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <footer className="relative border-t border-white/[0.06] bg-[#121415] py-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-portfolio-primary/40 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main minimal row: Logo + quote on left, Signature on right */}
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

          <svg
            viewBox="0 0 280 76"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Atia Sanjida signature"
            className="h-11 w-auto text-[#e5e8ec] sm:h-12"
          >
            <motion.path
              d="M16 56 C24 30, 34 14, 41 12 C46 11, 44 48, 49 54 C53 58, 63 36, 70 28 C76 21, 78 44, 83 49 C88 53, 98 31, 105 26 C111 22, 110 47, 116 50 C122 52, 132 34, 140 31 C146 29, 146 46, 152 47 C160 49, 174 22, 192 18 C206 15, 200 32, 186 35 C173 38, 178 52, 196 49 C212 46, 224 33, 236 32 C246 31, 252 42, 264 38"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0.25 }}
              whileInView={{ pathLength: 1, opacity: 0.9 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.path
              d="M28 63 C82 58, 148 54, 214 55 C232 55.2, 246 57, 258 58"
              stroke="#d63e38"
              strokeWidth="1.6"
              strokeLinecap="round"
              initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.85 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.circle
              cx="106"
              cy="17"
              r="2.1"
              fill="#e85c3f"
              initial={prefersReducedMotion ? false : { scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.25, delay: 0.8 }}
            />
          </svg>
        </div>

        {/* Bottom hairline bar */}
        <div className="mt-7 flex flex-col items-start justify-between gap-4 border-t border-white/[0.05] pt-5 sm:flex-row sm:items-center">
          <p className="font-mono text-[11px] text-portfolio-muted/80">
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
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.08] bg-[#171a1b] text-portfolio-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-portfolio-primary/65 hover:text-white"
              >
                <Icon className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.06em] text-portfolio-muted uppercase transition-colors duration-200 hover:text-white"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:text-portfolio-lavender" />
          </button>
        </div>
      </div>
    </footer>
  );
}
