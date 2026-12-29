"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { Menu, X } from "lucide-react";
import { TOP_MENU_ITEMS } from "@/components/Navbar";

function normalizePath(path: string): string {
  return path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path;
}

/**
 * Global persistent top navigation bar mounted in RootLayout outside `template.tsx`.
 * Stays 100% still in place across all route changes while smoothly transitioning
 * theme colors and active indicator states per page.
 */
export function PersistentTopNav() {
  const pathname = usePathname() || "/";
  const currentPath = normalizePath(pathname);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [currentPath]);

  if (currentPath === "/cv" || currentPath === "/resume") {
    return null;
  }

  const isHome = currentPath === "/";
  const isAbout = currentPath === "/about";
  const showLogo = !isAbout;
  const isSubpage = !isHome && !isAbout;

  return (
    <header
      className={`pointer-events-auto fixed inset-x-0 top-0 z-50 flex w-full flex-col px-3 py-2 transition-all duration-200 sm:px-5 md:px-10 md:py-1.5 lg:px-14 ${
        isSubpage
          ? isScrolled
            ? "bg-[#111314]/[0.96] shadow-[0_18px_42px_-16px_rgba(0,0,0,0.95)] backdrop-blur-xl"
            : "bg-[#141718]/50 shadow-[0_10px_30px_-16px_rgba(0,0,0,0.82)] backdrop-blur-md"
          : isScrolled
            ? isAbout
              ? "bg-[#282828]/[0.96] shadow-[0_14px_34px_-14px_rgba(0,0,0,0.9)] backdrop-blur-md"
              : "bg-[#1e1e20]/[0.96] shadow-[0_14px_34px_-14px_rgba(0,0,0,0.9)] backdrop-blur-md"
            : "bg-transparent"
      }`}
    >
      {/* Ultra-thin neutral lightray scroll progress matched to the [A] T!A logo */}
      {isSubpage && (
        <motion.span
          aria-hidden="true"
          style={{ scaleX: prefersReducedMotion ? scrollYProgress : smoothProgress }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[1px] origin-left bg-gradient-to-r from-transparent via-[#9aa0a8]/55 to-[#b83530]/65 shadow-[0_0_6px_rgba(212,216,222,0.2)]"
        />
      )}
      <nav
        aria-label="Primary Navigation"
        className="flex min-h-[44px] w-full items-center justify-between"
      >
        {/* Brand Wordmark stays in DOM to keep right-aligned menu items pixel-locked across every page */}
        <Link
          href="/"
          aria-label="Atia Sanjida Oishi — Home"
          aria-hidden={!showLogo}
          tabIndex={showLogo ? undefined : -1}
          className={`group inline-flex min-h-[44px] shrink-0 items-center transition-opacity duration-500 focus:outline-none ${
            showLogo ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          <img
            src="/images/atia-logo-mark.png"
            alt="A"
            width={714}
            height={686}
            className="h-[1.6rem] w-auto object-contain transition-transform duration-200 group-hover:scale-105 md:h-[2.05rem]"
          />
          <span
            className="ml-[4px] text-[1.55rem] font-extrabold uppercase leading-none tracking-[0.03em] md:ml-[5px] md:text-[2rem]"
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

        {/* Desktop & Tablet Single-Line Menu (>= 768px) */}
        <div className="hidden items-center justify-end gap-5 whitespace-nowrap md:flex lg:gap-8">
          {TOP_MENU_ITEMS.map((item) => {
            const isActive = currentPath === item.href;
            const showAccentUnderline = isActive;
            const colorClass = isActive
              ? "text-[#e85c3f]"
              : isAbout
                ? "text-[#565a5c] hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.45)]"
                : isHome
                  ? "text-[#6d7279] hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.45)]"
                  : "text-[#9aa0a8] hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.45)]";

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex min-h-[44px] items-center px-1 text-[12.5px] uppercase tracking-[0.08em] transition-colors duration-500 focus-visible:text-white focus-visible:outline-none ${colorClass}`}
                style={{
                  fontFamily: '"Inter", "Roboto", sans-serif',
                  fontWeight: 500,
                  lineHeight: "16px",
                }}
              >
                <span className="relative">
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 -bottom-[5px] h-[2px] rounded-full bg-gradient-to-r from-[#d63e38] via-[#e8643c] to-[#d63e38] shadow-[0_0_8px_rgba(232,100,60,0.75)] transition-opacity duration-500 ${
                      showAccentUnderline ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </span>
              </Link>
            );
          })}
        </div>

        {/* Mobile & Mobile-Landscape Menu Toggle Button (< 768px, 44x44px touch target) */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className={`inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white backdrop-blur-md transition-colors duration-500 md:hidden ${
            isAbout
              ? "bg-[#1c1f20]/90 hover:border-[#d62223] hover:text-[#d62223]"
              : "bg-[#1a1a1c]/90 hover:border-[#d63e38] hover:text-[#e85c3f]"
          }`}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Dropdown Menu Drawer (< 768px, scrollable in short landscape viewports) */}
      {mobileOpen && (
        <div
          className={`mt-2 grid max-h-[calc(100svh-4.5rem)] grid-cols-2 gap-1.5 overflow-y-auto rounded-2xl border p-3 shadow-[0_20px_45px_rgba(0,0,0,0.65)] backdrop-blur-md transition-colors duration-500 sm:grid-cols-3 md:hidden ${
            isAbout
              ? "border-[#2e3233] bg-[#1c1f20]/95"
              : "border-white/10 bg-[#1a1a1c]/95"
          }`}
        >
          {TOP_MENU_ITEMS.map((item) => {
            const isActive = currentPath === item.href;
            const mobileItemClass = isActive
              ? "bg-[#d63e38]/15 text-[#e85c3f]"
              : isAbout
                ? "text-[#8e9294] hover:bg-white/5 hover:text-white"
                : "text-[#9aa0a8] hover:bg-white/5 hover:text-white";

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                aria-current={isActive ? "page" : undefined}
                className={`flex min-h-[44px] items-center rounded-xl px-3.5 py-2.5 text-[12px] font-medium uppercase tracking-[0.06em] transition-colors duration-300 ${mobileItemClass}`}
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
