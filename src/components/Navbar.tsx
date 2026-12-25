"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Download, Menu, X } from "lucide-react";
import { PROFILE_DATA } from "@/data/profile";

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Projects", href: "/projects" },
  { label: "Research", href: "/research" },
  { label: "Experience", href: "/experience" },
  { label: "Contact", href: "/contact" },
] as const;

export function Navbar({ variant = "default" }: { variant?: "default" | "hero" }) {
  const prefersReducedMotion = useReducedMotion();
  const pathname = usePathname() || "/";
  const [mobileOpen, setMobileOpen] = useState(false);

  const normalizePath = (p: string) => (p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p);
  const currentPath = normalizePath(pathname);

  if (variant === "hero") {
    return (
      <motion.header
        initial={prefersReducedMotion ? false : { opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="fixed inset-x-0 top-0 z-50 mx-auto w-full max-w-[1440px] px-3.5 pt-4 sm:px-10 sm:pt-6 lg:px-14"
      >
        <nav aria-label="Primary Navigation" className="flex items-center justify-between gap-2">
          {/* Brand Wordmark: Beveled Crimson-Ring A Logo + "tia" (restored previous wordmark) */}
          <Link
            href="/"
            aria-label="Atia Sanjida Oishi — Home"
            className="group inline-flex shrink-0 items-baseline focus:outline-none"
          >
            <img
              src="/images/atia-logo-mark.png"
              alt="A"
              width={714}
              height={686}
              className="h-[1.2rem] w-auto translate-y-[2.5px] object-contain transition-transform duration-200 group-hover:scale-105 sm:h-[2.2rem] sm:translate-y-[5px]"
            />
            <span className="ml-[3px] font-sans text-[1.08rem] font-extrabold leading-none tracking-[-0.02em] text-[#b3263d] transition-colors duration-200 group-hover:text-[#d0344e] sm:ml-[6px] sm:text-[1.82rem]">
              t<span className="text-white">!</span>a
            </span>
          </Link>

          {/* Always-Visible Single-Line Menu Links Across All Screen Sizes */}
          <div className="flex shrink-0 items-center justify-end gap-1.5 sm:gap-5 lg:gap-7">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPath === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`group relative whitespace-nowrap pb-1 text-[8px] font-semibold uppercase tracking-[0.01em] transition-all duration-200 active:scale-95 active:text-[#e05248] sm:text-[12px] sm:tracking-[0.05em] lg:text-[12.5px] lg:tracking-[0.08em] ${
                    isActive
                      ? "text-[#e05248] drop-shadow-[0_0_10px_rgba(224,82,72,0.45)]"
                      : "text-[#c8ccd2] hover:-translate-y-0.5 hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.45)]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] rounded-full transition-all duration-200 sm:h-[2px] ${
                      isActive
                        ? "scale-x-100 bg-gradient-to-r from-[#b82832] via-[#e05248] to-[#b82832] opacity-100 shadow-[0_0_8px_rgba(224,82,72,0.75)]"
                        : "scale-x-0 bg-white/80 opacity-0 group-hover:scale-x-100 group-hover:opacity-100"
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          {/* Reference Split CTA Button ("→ | LET'S TALK") on Desktop */}
          <Link
            href="/contact"
            className="group hidden shrink-0 items-stretch overflow-hidden border border-white/25 bg-[#1e1e20]/80 transition duration-200 hover:border-[#d63e38] lg:inline-flex"
          >
            <span className="flex items-center justify-center bg-[#d63e38] px-3 py-2 text-white transition-colors duration-200 group-hover:bg-[#e05248]">
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </span>
            <span className="flex items-center px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-white">
              Let&apos;s Talk
            </span>
          </Link>
        </nav>
      </motion.header>
    );
  }

  return (
    <motion.header
      initial={prefersReducedMotion ? false : { opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="fixed inset-x-0 top-4 z-50 mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8"
    >
      <nav
        aria-label="Primary Navigation"
        className="flex items-center justify-between rounded-full border border-portfolio-border/80 bg-portfolio-secondary/85 px-4 py-2 shadow-card backdrop-blur-md transition-colors duration-200 hover:border-portfolio-lavender/35 sm:px-6"
      >
        {/* Transparent Header Logo & Nameplate */}
        <Link
          href="/"
          className="flex items-center transition-transform duration-200 hover:scale-[1.02] focus:outline-none"
          aria-label="Atia Sanjida Oishi — Home"
        >
          <img
            src="/images/atia-logo-header.png"
            alt="Atia Sanjida Oishi"
            width={1500}
            height={403}
            className="h-8 w-auto object-contain sm:h-9"
          />
        </Link>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 lg:flex xl:gap-4">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPath === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative px-2.5 py-2 font-mono text-[13px] font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-portfolio-lavender"
                    : "text-portfolio-muted hover:text-portfolio-text"
                }`}
              >
                {isActive && <span className="mr-1 text-portfolio-sky">&gt;</span>}
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId={prefersReducedMotion ? undefined : "navActiveUnderline"}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-x-1.5 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-portfolio-primary to-portfolio-sky"
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Right Download CV CTA */}
        <div className="hidden items-center md:flex">
          <a
            href={PROFILE_DATA.cvUrl}
            download="Atia_Sanjida_CV.pdf"
            className="inline-flex items-center gap-2 rounded-full bg-portfolio-primary px-5 py-2 font-mono text-xs font-semibold text-white shadow-[0_6px_18px_-6px_rgba(116,104,232,0.5)] transition duration-200 hover:bg-[#665BE0] sm:text-[13px]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download CV</span>
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-portfolio-border bg-portfolio-card text-portfolio-text lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Responsive Mobile Drawer */}
      {mobileOpen && (
        <div className="mt-2 rounded-2xl border border-portfolio-border bg-portfolio-secondary/95 p-4 shadow-2xl backdrop-blur-md lg:hidden">
          <div className="grid grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPath === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-xl px-3.5 py-2.5 font-mono text-sm font-medium transition ${
                    isActive
                      ? "bg-portfolio-primary/15 text-portfolio-lavender"
                      : "text-portfolio-muted hover:bg-portfolio-card hover:text-portfolio-text"
                  }`}
                >
                  {isActive && <span className="mr-1">&gt;</span>}
                  {item.label}
                </Link>
              );
            })}
          </div>
          <div className="mt-4 border-t border-portfolio-border pt-3">
            <a
              href={PROFILE_DATA.cvUrl}
              download="Atia_Sanjida_CV.pdf"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-portfolio-primary px-4 py-2.5 font-mono text-sm font-semibold text-white"
            >
              <Download className="h-4 w-4" />
              <span>Download CV</span>
            </a>
          </div>
        </div>
      )}
    </motion.header>
  );
}
