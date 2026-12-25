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

export interface NavbarProps {
  variant?: "default" | "about";
}

export function Navbar({ variant = "default" }: NavbarProps) {
  const prefersReducedMotion = useReducedMotion();
  const pathname = usePathname() || "/";
  const [mobileOpen, setMobileOpen] = useState(false);

  const normalizePath = (p: string) => (p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p);
  const currentPath = normalizePath(pathname);

  if (variant === "about") {
    return (
      <header
        className="fixed inset-x-0 top-0 z-40 h-[56px] w-full border-b border-[#2e3233] bg-[#171a1b]/95 backdrop-blur-md"
        style={{
          fontFamily:
            '"Roboto", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        }}
      >
        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex h-full w-full items-center justify-between px-4 sm:px-6 lg:px-8"
        >
          {/* Left Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d62223] rounded"
            aria-label="Atia Sanjida Oishi — Home"
          >
            <img
              src="/images/atia-logo-mark.png"
              alt="Atia Sanjida Oishi"
              width={940}
              height={991}
              className="h-7 w-7 object-contain"
            />
            <span className="text-[14px] font-bold tracking-[0.01em] text-white">
              Atia <span className="text-[#d62223]">Sanjida</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden items-center gap-1 lg:flex xl:gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPath === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative rounded px-3 py-1.5 text-[13px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d62223] ${
                    isActive
                      ? "text-white"
                      : "text-[#8e9294] hover:text-white"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute inset-x-3 -bottom-[11px] h-[2px] bg-[#d62223]" />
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
              className="inline-flex items-center gap-2 rounded bg-[#d62223] px-4 py-1.5 text-[12.5px] font-medium text-white transition-colors duration-150 hover:bg-[#b91c1d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded border border-[#2e3233] bg-[#1c1f20] text-white lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </nav>

        {/* Responsive Mobile Drawer */}
        {mobileOpen && (
          <div className="border-b border-[#2e3233] bg-[#171a1b]/98 px-4 py-3 shadow-2xl backdrop-blur-md lg:hidden">
            <div className="grid grid-cols-2 gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = currentPath === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={`rounded px-3 py-2 text-[13px] font-medium transition ${
                      isActive
                        ? "bg-[#d62223]/15 text-white ring-1 ring-inset ring-[#d62223]/50"
                        : "text-[#8e9294] hover:bg-[#1c1f20] hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
            <div className="mt-3 border-t border-[#2e3233] pt-3">
              <a
                href={PROFILE_DATA.cvUrl}
                download="Atia_Sanjida_CV.pdf"
                className="flex w-full items-center justify-center gap-2 rounded bg-[#d62223] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#b91c1d]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </div>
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
