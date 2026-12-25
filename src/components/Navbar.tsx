"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { Download, Menu, X } from "lucide-react";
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

export const TOP_MENU_ITEMS = NAV_ITEMS.filter((item) => item.href !== "/research");

export function Navbar({ variant = "default" }: { variant?: "default" | "hero" }) {
  const prefersReducedMotion = useReducedMotion();
  const pathname = usePathname() || "/";
  const [mobileOpen, setMobileOpen] = useState(false);

  const normalizePath = (p: string) => (p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p);
  const currentPath = normalizePath(pathname);

  if (variant === "hero") {
    return (
      <header className="pointer-events-auto fixed inset-x-0 top-0 z-50 flex w-full flex-col px-3 py-3 sm:px-5 sm:py-4 md:px-10 md:py-5 lg:px-14">
        <nav
          aria-label="Primary Navigation"
          className="flex h-9 w-full items-center justify-between sm:h-[16px]"
        >
          {/* Brand Wordmark: Beveled Crimson-Ring A Logo + "T!A" (T & A white-gray gradient, ! red) */}
          <Link
            href="/"
            aria-label="Atia Sanjida Oishi — Home"
            className="group inline-flex shrink-0 items-center focus:outline-none"
          >
            <img
              src="/images/atia-logo-mark.png"
              alt="A"
              width={714}
              height={686}
              className="h-[1.6rem] w-auto object-contain transition-transform duration-200 group-hover:scale-105 sm:h-[1.55rem] md:h-[2.05rem]"
            />
            <span
              className="ml-[4px] text-[1.55rem] font-extrabold uppercase leading-none tracking-[0.03em] sm:text-[1.5rem] md:ml-[5px] md:text-[2rem]"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              <span className="bg-gradient-to-b from-white via-[#d4d8de] to-[#7b818a] bg-clip-text text-transparent transition-opacity duration-200 group-hover:opacity-90">
                T
              </span>
              <span className="text-[#d63e38] transition-colors duration-200 group-hover:text-[#e85049]">
                !
              </span>
              <span className="bg-gradient-to-b from-white via-[#d4d8de] to-[#7b818a] bg-clip-text text-transparent transition-opacity duration-200 group-hover:opacity-90">
                A
              </span>
            </span>
          </Link>

          {/* Desktop & Tablet Single-Line Menu (>= 640px) — 100% identical items, size, ratio & coordinates to About page */}
          <div className="hidden items-center justify-end gap-6 whitespace-nowrap sm:flex md:gap-7 lg:gap-8">
            {TOP_MENU_ITEMS.map((item) => {
              const isActive = currentPath === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative text-[12.5px] uppercase tracking-[0.08em] transition-all duration-200 focus-visible:text-white focus-visible:outline-none ${
                    isActive
                      ? "text-[#e85c3f]"
                      : "text-[#6d7279] hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.45)]"
                  }`}
                  style={{
                    fontFamily: '"Inter", "Roboto", sans-serif',
                    fontWeight: 500,
                    lineHeight: "16px",
                  }}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 -bottom-[5px] h-[2px] rounded-full bg-gradient-to-r from-[#d63e38] via-[#e8643c] to-[#d63e38] shadow-[0_0_8px_rgba(232,100,60,0.75)]"
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Toggle Button (< 640px) — identical size & position to About page */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#1a1a1c]/90 text-white backdrop-blur-md transition-colors duration-200 hover:border-[#d63e38] hover:text-[#e85c3f] sm:hidden"
          >
            {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </nav>

        {/* Mobile Dropdown Menu Drawer (< 640px) — identical geometry & items to About page */}
        {mobileOpen && (
          <div className="mt-2.5 grid grid-cols-2 gap-1.5 rounded-2xl border border-white/10 bg-[#1a1a1c]/95 p-3 shadow-[0_20px_45px_rgba(0,0,0,0.65)] backdrop-blur-md sm:hidden">
            {TOP_MENU_ITEMS.map((item) => {
              const isActive = currentPath === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-xl px-3.5 py-2.5 text-[12px] font-medium uppercase tracking-[0.06em] transition-colors duration-200 ${
                    isActive
                      ? "bg-[#d63e38]/15 text-[#e85c3f]"
                      : "text-[#787d85] hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        )}
      </header>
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
