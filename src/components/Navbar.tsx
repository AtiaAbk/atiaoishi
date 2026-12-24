"use client";

import React, { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { PROFILE_DATA } from "@/data/profile";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Research", href: "#research" },
  { label: "Certificates", href: "#certificates" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((i) => i.href.replace("#", ""));
    const handleScroll = () => {
      const scrollPos = window.scrollY + 150;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="sticky top-4 z-50 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <nav
        aria-label="Primary Navigation"
        className="flex items-center justify-between rounded-full border border-purple-500/30 bg-[#0D0820]/90 px-4 py-2.5 shadow-[0_0_28px_-6px_rgba(168,85,247,0.35)] backdrop-blur-md sm:px-6"
      >
        {/* Monogram + A.S. Oishi | */}
        <a
          href="#home"
          className="flex items-center gap-2.5 text-white focus:outline-none"
        >
          <span className="relative flex h-8 w-8 items-center justify-center">
            <svg viewBox="0 0 40 40" className="h-8 w-8" fill="none" aria-hidden="true">
              <defs>
                <linearGradient
                  id="atiaMonogram"
                  x1="4"
                  y1="36"
                  x2="36"
                  y2="4"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#7C3AED" />
                  <stop offset="55%" stopColor="#A855F7" />
                  <stop offset="100%" stopColor="#EC4899" />
                </linearGradient>
              </defs>
              <path
                d="M20 5L6 34H13.2L20 19.2L26.8 34H34L20 5Z"
                fill="url(#atiaMonogram)"
              />
              <path
                d="M14.5 26.5H25.5"
                stroke="#E879F9"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="font-mono text-sm font-bold tracking-tight text-white sm:text-base">
            {PROFILE_DATA.brandPrefix}{" "}
            <span className="text-[#E879F9]">{PROFILE_DATA.brandAccent}</span>
            <span className="ml-1.5 font-normal text-purple-300/70">|</span>
          </span>
        </a>

        {/* Desktop Links with > Active Prefix & Purple-Magenta Underline */}
        <div className="hidden items-center gap-1 lg:flex xl:gap-2">
          {NAV_ITEMS.map((item) => {
            const id = item.href.replace("#", "");
            const isActive = activeSection === id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative px-2.5 py-2 font-mono text-xs font-medium transition-colors duration-200 sm:text-sm ${
                  isActive
                    ? "text-[#E879F9]"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {isActive && <span className="mr-1 text-[#D946EF]">&gt;</span>}
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-2 -bottom-1 h-[2.5px] rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] shadow-[0_0_10px_rgba(236,72,153,0.7)]" />
                )}
              </a>
            );
          })}
        </div>

        {/* Right Download CV CTA matching reference */}
        <div className="hidden items-center md:flex">
          <a
            href={PROFILE_DATA.cvUrl}
            download="Atia_Sanjida_CV.pdf"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] via-[#A855F7] to-[#EC4899] px-5 py-2 text-xs font-semibold text-white shadow-[0_0_24px_-2px_rgba(217,70,239,0.65)] transition duration-200 hover:brightness-110 sm:text-sm"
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
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-purple-500/35 bg-[#120A2A] text-white lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Responsive Mobile Drawer */}
      {mobileOpen && (
        <div className="mt-2 rounded-2xl border border-purple-500/30 bg-[#0D0820]/95 p-4 shadow-2xl backdrop-blur-md lg:hidden">
          <div className="grid grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => {
              const id = item.href.replace("#", "");
              const isActive = activeSection === id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-3.5 py-2.5 font-mono text-sm font-medium transition ${
                    isActive
                      ? "bg-purple-500/20 text-[#E879F9]"
                      : "text-slate-300 hover:bg-purple-500/10 hover:text-white"
                  }`}
                >
                  {isActive && <span className="mr-1">&gt;</span>}
                  {item.label}
                </a>
              );
            })}
          </div>
          <div className="mt-4 border-t border-purple-500/20 pt-3">
            <a
              href={PROFILE_DATA.cvUrl}
              download="Atia_Sanjida_CV.pdf"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] via-[#A855F7] to-[#EC4899] px-4 py-2.5 text-sm font-semibold text-white"
            >
              <Download className="h-4 w-4" />
              <span>Download CV</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
