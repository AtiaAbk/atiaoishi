"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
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
  const prefersReducedMotion = useReducedMotion();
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
        {/* Transparent Header Logo & Nameplate with hover lighting effect */}
        <a
          href="#home"
          className="group relative flex items-center overflow-hidden rounded-lg px-1.5 py-1 transition-transform duration-200 hover:scale-[1.03] focus:outline-none"
          aria-label="Atia Sanjida Oishi — Home"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-lg opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(circle at 40% 50%, rgba(116, 104, 232, 0.42), rgba(97, 185, 232, 0.22), transparent 72%)",
            }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-all duration-700 ease-out group-hover:left-[150%] group-hover:opacity-100"
          />
          <img
            src="/images/atia-logo-header.png"
            alt="Atia Sanjida Oishi"
            width={1500}
            height={403}
            className="relative z-10 h-8 w-auto object-contain transition-all duration-300 group-hover:brightness-110 group-hover:drop-shadow-[0_0_12px_rgba(139,145,232,0.75)] sm:h-9"
          />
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
              </a>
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
              const id = item.href.replace("#", "");
              const isActive = activeSection === id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-3.5 py-2.5 font-mono text-sm font-medium transition ${
                    isActive
                      ? "bg-portfolio-primary/15 text-portfolio-lavender"
                      : "text-portfolio-muted hover:bg-portfolio-card hover:text-portfolio-text"
                  }`}
                >
                  {isActive && <span className="mr-1">&gt;</span>}
                  {item.label}
                </a>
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
