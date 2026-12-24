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
    <header className="fixed inset-x-0 top-4 z-50 mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
      <nav
        aria-label="Primary Navigation"
        className="flex items-center justify-between rounded-full border border-purple-500/45 bg-[#0A051A]/85 px-4 py-2 shadow-[0_0_24px_-8px_rgba(168,85,247,0.55)] backdrop-blur-md sm:px-6"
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
                  <stop offset="100%" stopColor="#D946EF" />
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
          <span className="font-mono text-sm font-semibold tracking-tight text-white sm:text-[15px]">
            {PROFILE_DATA.brandPrefix}{" "}
            <span className="text-[#E879F9]">{PROFILE_DATA.brandAccent}</span>
            <span className="ml-2 font-normal text-purple-300/60">|</span>
          </span>
        </a>

        {/* Desktop Links matching reference */}
        <div className="hidden items-center gap-1 lg:flex xl:gap-4">
          {NAV_ITEMS.map((item) => {
            const id = item.href.replace("#", "");
            const isActive = activeSection === id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative px-2.5 py-2 font-mono text-[13px] font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-[#D946EF]"
                    : "text-slate-200/90 hover:text-white"
                }`}
              >
                {isActive && <span className="mr-1 text-[#A855F7]">&gt;</span>}
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-1.5 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] shadow-[0_0_8px_rgba(236,72,153,0.85)]" />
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
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] via-[#A855F7] to-[#EC4899] px-5 py-2 font-mono text-xs font-semibold text-white shadow-[0_0_24px_-2px_rgba(217,70,239,0.75)] transition duration-200 hover:brightness-110 sm:text-[13px]"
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
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-purple-500/40 bg-[#120A2A] text-white lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Responsive Mobile Drawer */}
      {mobileOpen && (
        <div className="mt-2 rounded-2xl border border-purple-500/35 bg-[#0A051A]/95 p-4 shadow-2xl backdrop-blur-md lg:hidden">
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
              className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] via-[#A855F7] to-[#EC4899] px-4 py-2.5 font-mono text-sm font-semibold text-white"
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
