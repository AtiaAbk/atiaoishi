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
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-portfolio-bg/80 backdrop-blur-md">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Minimal Monogram + Name */}
        <a
          href="#home"
          className="flex items-center gap-2.5 text-portfolio-text focus:outline-none"
        >
          <span className="relative flex h-7 w-7 items-center justify-center">
            <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none" aria-hidden="true">
              <defs>
                <linearGradient
                  id="atiaMonogram"
                  x1="4"
                  y1="36"
                  x2="36"
                  y2="4"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#7468E8" />
                  <stop offset="100%" stopColor="#61B9E8" />
                </linearGradient>
              </defs>
              <path
                d="M20 5L6 34H13.2L20 19.2L26.8 34H34L20 5Z"
                fill="url(#atiaMonogram)"
              />
              <path
                d="M14.5 26.5H25.5"
                stroke="#A5B4FC"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="font-heading text-sm font-semibold tracking-tight text-portfolio-text sm:text-[15px]">
            {PROFILE_DATA.brandPrefix}{" "}
            <span className="text-portfolio-lavender">{PROFILE_DATA.brandAccent}</span>
          </span>
        </a>

        {/* Clean Desktop Links */}
        <div className="hidden items-center gap-1 lg:flex xl:gap-5">
          {NAV_ITEMS.map((item) => {
            const id = item.href.replace("#", "");
            const isActive = activeSection === id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative px-2 py-1.5 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-portfolio-text"
                    : "text-portfolio-muted hover:text-portfolio-text"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-2 -bottom-0.5 h-[1.5px] rounded-full bg-portfolio-lavender" />
                )}
              </a>
            );
          })}
        </div>

        {/* Right Download CV CTA */}
        <div className="hidden items-center md:flex">
          <a
            href={PROFILE_DATA.cvUrl}
            download="Atia_Sanjida_CV.pdf"
            className="inline-flex items-center gap-2 rounded-lg border border-portfolio-border bg-portfolio-secondary px-3.5 py-1.5 text-xs font-medium text-portfolio-text transition duration-200 hover:border-portfolio-lavender/50 hover:bg-portfolio-card sm:text-[13px]"
          >
            <Download className="h-3.5 w-3.5 text-portfolio-lavender" />
            <span>Download CV</span>
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-portfolio-border bg-portfolio-secondary text-portfolio-text lg:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      {/* Responsive Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/[0.06] bg-portfolio-bg/95 px-4 py-4 backdrop-blur-md lg:hidden">
          <div className="grid grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => {
              const id = item.href.replace("#", "");
              const isActive = activeSection === id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                    isActive
                      ? "bg-portfolio-secondary text-portfolio-text"
                      : "text-portfolio-muted hover:bg-portfolio-secondary/60 hover:text-portfolio-text"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
          <div className="mt-3 border-t border-white/[0.06] pt-3">
            <a
              href={PROFILE_DATA.cvUrl}
              download="Atia_Sanjida_CV.pdf"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-portfolio-primary px-4 py-2 text-sm font-medium text-white"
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
