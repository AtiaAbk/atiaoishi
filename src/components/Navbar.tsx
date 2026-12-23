"use client";

import React, { useEffect, useState } from "react";
import { Download, Github, Linkedin, Menu, X } from "lucide-react";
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
        className="flex items-center justify-between rounded-full border border-portfolio-border bg-[#0F162B]/90 px-4 py-2.5 shadow-card backdrop-blur-md sm:px-6"
      >
        {/* Monogram + Name */}
        <a
          href="#home"
          className="flex items-center gap-2.5 text-portfolio-text focus:outline-none"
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
                  <stop offset="0%" stopColor="#7468E8" />
                  <stop offset="55%" stopColor="#8B91E8" />
                  <stop offset="100%" stopColor="#61B9E8" />
                </linearGradient>
              </defs>
              <path
                d="M20 5L6 34H13.2L20 19.2L26.8 34H34L20 5Z"
                fill="url(#atiaMonogram)"
              />
              <path
                d="M14.5 26.5H25.5"
                stroke="#61B9E8"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="font-heading text-base font-bold tracking-tight text-portfolio-text sm:text-lg">
            {PROFILE_DATA.name}
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 lg:flex xl:gap-2">
          {NAV_ITEMS.map((item) => {
            const id = item.href.replace("#", "");
            const isActive = activeSection === id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-portfolio-lavender"
                    : "text-portfolio-muted hover:text-portfolio-text"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-2.5 -bottom-1.5 h-[2.5px] rounded-full bg-gradient-to-r from-portfolio-primary via-portfolio-lavender to-portfolio-sky" />
                )}
              </a>
            );
          })}
        </div>

        {/* Socials & Download CV */}
        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={PROFILE_DATA.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="flex h-9 w-9 items-center justify-center rounded-full text-portfolio-muted transition hover:bg-portfolio-card hover:text-portfolio-text"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE_DATA.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="flex h-9 w-9 items-center justify-center rounded-full text-portfolio-muted transition hover:bg-portfolio-card hover:text-portfolio-text"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={PROFILE_DATA.cvUrl}
            download="Atia_Sanjida_CV.pdf"
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-portfolio-primary via-[#6A78EA] to-portfolio-sky px-4 py-2 text-xs font-semibold text-white shadow-accent transition duration-200 hover:brightness-110 sm:text-sm"
          >
            <span>Download CV</span>
            <Download className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-portfolio-border bg-portfolio-secondary text-portfolio-text lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Responsive Mobile Drawer */}
      {mobileOpen && (
        <div className="mt-2 rounded-2xl border border-portfolio-border bg-[#11182A]/95 p-4 shadow-card backdrop-blur-md lg:hidden">
          <div className="grid grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => {
              const id = item.href.replace("#", "");
              const isActive = activeSection === id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? "bg-portfolio-primary/20 text-portfolio-text"
                      : "text-portfolio-muted hover:bg-portfolio-card hover:text-portfolio-text"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-portfolio-border pt-3">
            <div className="flex items-center gap-2">
              <a
                href={PROFILE_DATA.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-portfolio-border bg-portfolio-card text-portfolio-text"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PROFILE_DATA.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-portfolio-border bg-portfolio-card text-portfolio-text"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
            <a
              href={PROFILE_DATA.cvUrl}
              download="Atia_Sanjida_CV.pdf"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-portfolio-primary to-portfolio-sky px-4 py-2.5 text-xs font-semibold text-white"
            >
              <span>Download CV</span>
              <Download className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
