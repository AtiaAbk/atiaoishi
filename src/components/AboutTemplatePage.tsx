"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BrainCircuit,
  Briefcase,
  CloudDownload,
  Cpu,
  FlaskConical,
  FolderKanban,
  GraduationCap,
  Home,
  Lightbulb,
  Mail,
  ShieldCheck,
  Trophy,
  User,
} from "lucide-react";
import { NAV_ITEMS } from "@/components/Navbar";
import { PROFILE_DATA } from "@/data/profile";

const BASE_CARD_WIDTH = 1120;
const BASE_CARD_HEIGHT = 885;
const DESKTOP_BREAKPOINT = 768;
const LEFT_NAME_LETTERS = ["A", "T", "I", "A"] as const;
const RIGHT_NAME_LETTERS = ["S", "A", "N", "J", "I", "D", "A"] as const;

const EMBOSSED_LETTER_STYLE: React.CSSProperties = {
  fontFamily: 'var(--font-jetbrains-mono), "JetBrains Mono", var(--font-manrope), monospace',
  fontWeight: 600,
  backgroundImage: "linear-gradient(155deg, #424242 0%, #2a2a2a 48%, #181818 100%)",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
  WebkitTextFillColor: "transparent",
  WebkitTextStroke: "1px rgba(255, 255, 255, 0.075)",
  filter: "drop-shadow(-1px -1px 0px rgba(255,255,255,0.055)) drop-shadow(3px 5px 7px rgba(8,8,8,0.72))",
};

type LucideIconComponent = React.ComponentType<{
  className?: string;
  strokeWidth?: number;
}>;

const NAV_ICON_MAP: Record<string, LucideIconComponent> = {
  "/": Home,
  "/about": User,
  "/skills": Lightbulb,
  "/projects": FolderKanban,
  "/research": FlaskConical,
  "/experience": Briefcase,
  "/contact": Mail,
};

const SIDEBAR_MENU_ITEMS = [
  ...NAV_ITEMS.map((item) => ({
    label: item.label,
    href: item.href,
    active: item.href === "/about",
    icon: NAV_ICON_MAP[item.href] ?? Home,
  })),
  {
    label: "Achievements",
    href: "/research",
    active: false,
    icon: Trophy,
  },
];

const FOCUS_CARDS = [
  {
    id: "education",
    title: "Education",
    text: "B.Sc. in ICE, BAUET · 3rd Year, 2nd Semester",
    icon: GraduationCap,
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    text: "Security Research & Learning",
    icon: ShieldCheck,
  },
  {
    id: "ai-ml",
    title: "AI / ML",
    text: "Exploring AI, ML & Python",
    icon: BrainCircuit,
  },
  {
    id: "system-engineering",
    title: "System Engineering",
    text: "Linux, Servers & Networking",
    icon: Cpu,
  },
];

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V23h-4V8.5zm7.5 0h3.83v1.98h.05c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.67 4.8 6.13V23h-4v-7.49c0-1.79-.03-4.09-2.49-4.09-2.5 0-2.88 1.95-2.88 3.96V23h-4V8.5z" />
    </svg>
  );
}

function GitHubBrandIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.92.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11.02 11.02 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.76.12 3.05.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
    </svg>
  );
}

function FacebookBrandIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.33-.04-1.56-.14-2.86-.14-2.71 0-4.64 1.66-4.64 4.7v2.8H7v4h3V22h4v-8.5z" />
    </svg>
  );
}

function RedditBrandIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M22 11.78c0-1.24-1-2.25-2.24-2.25-.6 0-1.15.24-1.55.63-1.53-1.09-3.63-1.8-5.97-1.89l1.02-4.78 3.31.71c.04.86.75 1.55 1.62 1.55.9 0 1.63-.73 1.63-1.63S19.09 2.5 18.19 2.5c-.64 0-1.19.37-1.46.91l-3.7-.79a.56.56 0 0 0-.66.43l-1.14 5.34c-2.39.07-4.54.78-6.1 1.88a2.23 2.23 0 0 0-1.56-.63C2.33 9.64 1.33 10.65 1.33 11.89c0 .91.54 1.69 1.32 2.04-.04.24-.06.48-.06.73 0 3.72 4.34 6.74 9.69 6.74s9.69-3.02 9.69-6.74c0-.25-.02-.5-.06-.74.66-.38 1.09-1.1 1.09-1.94zM7.85 13.39c0-.9.73-1.63 1.63-1.63s1.63.73 1.63 1.63-.73 1.63-1.63 1.63-1.63-.73-1.63-1.63zm8.89 4.31c-1.11 1.11-3.23 1.19-4.46 1.19-1.23 0-3.36-.09-4.46-1.19a.48.48 0 0 1 .68-.68c.7.7 2.21.96 3.78.96 1.57 0 3.07-.26 3.78-.96a.48.48 0 0 1 .68.68zm-.26-2.68c-.9 0-1.63-.73-1.63-1.63s.73-1.63 1.63-1.63 1.63.73 1.63 1.63-.73 1.63-1.63 1.63z" />
    </svg>
  );
}

function computeDesktopScale(vw: number, vh: number): number {
  const widthScale = (vw - 64) / BASE_CARD_WIDTH;
  const heightScale = (vh - 76) / BASE_CARD_HEIGHT;
  return Math.max(0.2, Math.min(1, widthScale, heightScale));
}

export function AboutTemplatePage() {
  const { aboutPage } = PROFILE_DATA;
  const [viewportState, setViewportState] = useState<{
    isDesktop: boolean;
    scale: number;
    sideMargin: number;
    vh: number;
  }>({
    isDesktop: false,
    scale: 1,
    sideMargin: 0,
    vh: 900,
  });

  useEffect(() => {
    const updateScale = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      if (vw >= DESKTOP_BREAKPOINT) {
        const scale = computeDesktopScale(vw, vh);
        const sideMargin = (vw - BASE_CARD_WIDTH * scale) / 2;
        setViewportState({
          isDesktop: true,
          scale,
          sideMargin,
          vh,
        });
      } else {
        setViewportState({
          isDesktop: false,
          scale: 1,
          sideMargin: 0,
          vh,
        });
      }
    };

    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, []);

  const { isDesktop, scale, sideMargin, vh } = viewportState;
  const showSideNameLetters = isDesktop && sideMargin >= 110;
  const leftLetterSize = Math.round(Math.min(168, sideMargin * 0.62, vh * 0.165));
  const rightLetterSize = Math.round(Math.min(82, sideMargin * 0.34, vh * 0.088));

  // Real calculated layout scaling via --s avoids parent GPU texture blur
  const scaleVarStyle = {
    "--s": isDesktop ? scale : 1,
  } as React.CSSProperties;

  return (
    <div
      className="relative flex min-h-screen w-full items-center justify-center overflow-x-clip bg-[#282828] pt-12 text-white md:h-screen md:overflow-hidden md:pt-8"
      style={{
        fontFamily:
          '"Roboto", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      }}
    >
      {/* Classic transparent uppercase right-aligned developer portfolio menu (matching reference proportions) */}
      <nav
        aria-label="Primary Navigation"
        className="pointer-events-auto fixed inset-x-0 top-0 z-30 flex items-center justify-center gap-2.5 whitespace-nowrap px-3 py-4 sm:justify-end sm:gap-6 sm:px-5 md:gap-7 md:px-10 md:py-5 lg:gap-8 lg:px-14"
      >
        {NAV_ITEMS.filter((item) => item.href !== "/research").map((item) => {
          const isActive = item.href === "/about";
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`text-[9.5px] uppercase tracking-[0.04em] transition-colors duration-200 focus-visible:text-white focus-visible:outline-none sm:text-[12.5px] sm:tracking-[0.08em] ${
                isActive
                  ? "text-[#b5b9bb] hover:text-white"
                  : "text-[#565a5c] hover:text-white"
              }`}
              style={{
                fontFamily: '"Inter", "Roboto", sans-serif',
                fontWeight: 500,
                lineHeight: "16px",
              }}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
      {/* Subtle Flowing Diagonal Wave Lines SVG Background */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 960"
        preserveAspectRatio="none"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full"
        fill="none"
      >
        <defs>
          <radialGradient id="renuvoVignette" cx="50%" cy="50%" r="72%">
            <stop offset="0%" stopColor="#2e2e2e" stopOpacity="0.45" />
            <stop offset="65%" stopColor="#282828" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#1b1b1b" stopOpacity="0.72" />
          </radialGradient>
        </defs>

        <rect width="1440" height="960" fill="url(#renuvoVignette)" />

        {/* Upper diagonal flowing contour wave ribbons */}
        <g>
          <path
            d="M -120 -30 C 180 70, 420 190, 760 285 C 1060 368, 1260 445, 1560 540"
            stroke="rgba(255,255,255,0.035)"
            strokeWidth="1.2"
          />
          <path
            d="M -120 10 C 195 112, 440 228, 780 322 C 1080 404, 1275 480, 1560 578"
            stroke="rgba(255,255,255,0.07)"
            strokeWidth="1.4"
          />
          <path
            d="M -120 42 C 210 145, 455 256, 795 350 C 1095 432, 1290 508, 1560 605"
            stroke="rgba(0,0,0,0.28)"
            strokeWidth="2.2"
          />
          <path
            d="M -120 78 C 225 182, 475 292, 815 385 C 1110 466, 1305 542, 1560 638"
            stroke="rgba(255,255,255,0.04)"
            strokeWidth="1.1"
          />
          <path
            d="M 140 -60 C 420 55, 685 168, 1010 262 C 1230 326, 1390 388, 1580 462"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="1.2"
          />
          <path
            d="M 380 -70 C 660 45, 920 155, 1210 245 C 1365 294, 1475 342, 1600 398"
            stroke="rgba(255,255,255,0.03)"
            strokeWidth="1.1"
          />
        </g>

        {/* Lower diagonal flowing wave ribbons */}
        <g>
          <path
            d="M -140 590 C 110 688, 360 778, 690 832 C 985 880, 1235 918, 1560 975"
            stroke="rgba(255,255,255,0.035)"
            strokeWidth="1.2"
          />
          <path
            d="M -140 640 C 100 742, 345 832, 665 884 C 960 932, 1215 964, 1540 1010"
            stroke="rgba(255,255,255,0.085)"
            strokeWidth="1.6"
          />
          <path
            d="M -140 668 C 95 772, 340 858, 655 910 C 950 958, 1205 988, 1540 1035"
            stroke="rgba(0,0,0,0.34)"
            strokeWidth="3"
          />
          <path
            d="M -140 706 C 85 810, 325 894, 635 944 C 930 990, 1185 1015, 1520 1060"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="1.2"
          />
          <path
            d="M -100 775 C 120 865, 345 935, 620 978"
            stroke="rgba(255,255,255,0.065)"
            strokeWidth="1.3"
          />
        </g>
      </svg>

      {/* Desktop-only embossed mechanical background name letters fused with background layer */}
      {showSideNameLetters && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none fixed left-0 top-0 bottom-0 z-0 flex flex-col items-center justify-between py-[8.5vh] select-none"
            style={{ width: `${sideMargin}px` }}
          >
            {/* Subtle vertical machined drafting rail & registration ticks */}
            <div className="pointer-events-none absolute inset-y-[5vh] left-1/2 w-[1px] -translate-x-1/2 bg-gradient-to-b from-transparent via-white/[0.045] to-transparent" />
            <span className="pointer-events-none absolute top-[4vh] left-1/2 -translate-x-1/2 font-mono text-[9px] tracking-[0.25em] text-white/[0.08]">
              +
            </span>
            <span className="pointer-events-none absolute bottom-[4vh] left-1/2 -translate-x-1/2 font-mono text-[9px] tracking-[0.25em] text-white/[0.08]">
              +
            </span>
            {LEFT_NAME_LETTERS.map((letter, idx) => (
              <div
                key={`left-${idx}`}
                className="relative flex items-center justify-center"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-3 h-[1px] w-2 bg-white/[0.06]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-3 h-[1px] w-2 bg-white/[0.06]"
                />
                <span
                  className="relative leading-none"
                  style={{
                    ...EMBOSSED_LETTER_STYLE,
                    fontSize: `${leftLetterSize}px`,
                  }}
                >
                  {letter}
                </span>
              </div>
            ))}
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none fixed right-0 top-0 bottom-0 z-0 flex flex-col items-center justify-between pt-[10.5vh] pb-[8.5vh] select-none"
            style={{ width: `${sideMargin}px` }}
          >
            {/* Subtle vertical machined drafting rail & registration ticks */}
            <div className="pointer-events-none absolute inset-y-[6.5vh] left-1/2 w-[1px] -translate-x-1/2 bg-gradient-to-b from-transparent via-white/[0.045] to-transparent" />
            <span className="pointer-events-none absolute bottom-[4vh] left-1/2 -translate-x-1/2 font-mono text-[9px] tracking-[0.25em] text-white/[0.08]">
              +
            </span>
            {RIGHT_NAME_LETTERS.map((letter, idx) => (
              <div
                key={`right-${idx}`}
                className="relative flex items-center justify-center"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-2.5 h-[1px] w-1.5 bg-white/[0.06]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-2.5 h-[1px] w-1.5 bg-white/[0.06]"
                />
                <span
                  className="relative leading-none"
                  style={{
                    ...EMBOSSED_LETTER_STYLE,
                    fontSize: `${rightLetterSize}px`,
                  }}
                >
                  {letter}
                </span>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Proportional Card Container (Base 1120 x 885 on Desktop, scaled via real CSS dimensions instead of transform: scale) */}
      <div
        className="relative z-10 flex w-full flex-col md:h-[calc(885px*var(--s))] md:w-[calc(1120px*var(--s))] md:flex-row md:items-center md:text-[calc(16px*var(--s))] md:leading-[calc(24px*var(--s))]"
        style={scaleVarStyle}
      >
        {/* A. Sidebar: Base 96px wide x 822px tall on desktop; horizontal bottom bar below 768px */}
        <aside
          aria-label="About page sidebar navigation"
          className="order-3 sticky bottom-0 z-[20] flex w-full items-center justify-between border-t border-[#2e3233] bg-[#1c1f20]/95 px-2.5 py-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-sm md:static md:order-1 md:z-auto md:h-[calc(822px*var(--s))] md:w-[calc(96px*var(--s))] md:shrink-0 md:flex-col md:border-t-0 md:border-r md:bg-[#1c1f20] md:px-0 md:py-[calc(36px*var(--s))] md:backdrop-blur-none"
        >
          {/* Top: Website's existing logo */}
          <Link
            href="/"
            aria-label="Home — Atia Sanjida Oishi"
            className="group relative flex shrink-0 items-center justify-center rounded p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#61B9E8] md:p-[calc(4px*var(--s))]"
          >
            <img
              src="/images/atia-logo-mark.png"
              alt="Atia Sanjida Oishi Logo"
              width={940}
              height={991}
              className="h-7 w-7 object-contain transition-transform duration-150 group-hover:scale-105 md:h-[calc(48px*var(--s))] md:w-[calc(48px*var(--s))]"
            />
            <span
              role="tooltip"
              className="pointer-events-none absolute -top-10 left-1/2 z-50 flex -translate-x-1/2 items-center whitespace-nowrap rounded-md border border-[#3a3f42] bg-[#121415]/95 px-2.5 py-1 text-[12px] font-medium tracking-[0.01em] text-white opacity-0 shadow-[0_8px_24px_rgba(0,0,0,0.65)] transition-all duration-150 ease-out group-hover:opacity-100 group-focus-visible:opacity-100 md:top-1/2 md:left-full md:ml-[calc(12px*var(--s))] md:-translate-x-1 md:-translate-y-1/2 md:px-[calc(10px*var(--s))] md:py-[calc(4px*var(--s))] md:text-[calc(12px*var(--s))] md:group-hover:translate-x-0 md:group-focus-visible:translate-x-0"
            >
              <span
                aria-hidden="true"
                className="hidden md:block absolute -left-[5px] top-1/2 h-2 w-2 -translate-y-1/2 rotate-45 border-b border-l border-[#3a3f42] bg-[#121415]"
              />
              Home
            </span>
          </Link>

          {/* Middle: Website menu items in exact navbar order + Achievements */}
          <nav
            aria-label="Section links"
            className="flex items-center gap-1 sm:gap-2.5 md:flex-col md:gap-[calc(20px*var(--s))]"
          >
            {SIDEBAR_MENU_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  aria-current={item.active ? "page" : undefined}
                  className={`group relative flex h-8 w-8 items-center justify-center rounded transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#61B9E8] md:h-[calc(40px*var(--s))] md:w-[calc(40px*var(--s))] ${
                    item.active
                      ? "text-[#d62223]"
                      : "text-[#6e7375] hover:text-[#61B9E8] active:text-[#d62223]"
                  }`}
                >
                  <Icon
                    className="h-[18px] w-[18px] md:h-[calc(22px*var(--s))] md:w-[calc(22px*var(--s))]"
                    strokeWidth={1.5}
                  />
                  <span
                    role="tooltip"
                    className="pointer-events-none absolute -top-10 left-1/2 z-50 flex -translate-x-1/2 items-center whitespace-nowrap rounded-md border border-[#3a3f42] bg-[#121415]/95 px-2.5 py-1 text-[12px] font-medium tracking-[0.01em] text-white opacity-0 shadow-[0_8px_24px_rgba(0,0,0,0.65)] transition-all duration-150 ease-out group-hover:opacity-100 group-focus-visible:opacity-100 md:top-1/2 md:left-full md:ml-[calc(12px*var(--s))] md:-translate-x-1 md:-translate-y-1/2 md:px-[calc(10px*var(--s))] md:py-[calc(4px*var(--s))] md:text-[calc(12px*var(--s))] md:group-hover:translate-x-0 md:group-focus-visible:translate-x-0"
                  >
                    <span
                      aria-hidden="true"
                      className="hidden md:block absolute -left-[5px] top-1/2 h-2 w-2 -translate-y-1/2 rotate-45 border-b border-l border-[#3a3f42] bg-[#121415]"
                    />
                    {item.active ? (
                      <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#d62223]" />
                    ) : null}
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Bottom: Red Cloud Download CV Icon */}
          <a
            href={PROFILE_DATA.cvUrl}
            download="Atia_Sanjida_CV.pdf"
            aria-label="Download CV"
            className="group relative flex h-8 w-8 shrink-0 items-center justify-center rounded text-[#d62223] transition-colors duration-150 hover:text-[#61B9E8] active:text-[#d62223] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#61B9E8] md:h-[calc(44px*var(--s))] md:w-[calc(44px*var(--s))]"
          >
            <CloudDownload
              className="h-[22px] w-[22px] transition-transform duration-150 group-hover:scale-110 md:h-[calc(28px*var(--s))] md:w-[calc(28px*var(--s))]"
              strokeWidth={1.45}
            />
            <span
              role="tooltip"
              className="pointer-events-none absolute -top-10 right-0 z-50 flex items-center whitespace-nowrap rounded-md border border-[#3a3f42] bg-[#121415]/95 px-2.5 py-1 text-[12px] font-medium tracking-[0.01em] text-white opacity-0 shadow-[0_8px_24px_rgba(0,0,0,0.65)] transition-all duration-150 ease-out group-hover:opacity-100 group-focus-visible:opacity-100 md:top-1/2 md:right-auto md:left-full md:ml-[calc(12px*var(--s))] md:-translate-x-1 md:-translate-y-1/2 md:px-[calc(10px*var(--s))] md:py-[calc(4px*var(--s))] md:text-[calc(12px*var(--s))] md:group-hover:translate-x-0 md:group-focus-visible:translate-x-0"
            >
              <span
                aria-hidden="true"
                className="hidden md:block absolute -left-[5px] top-1/2 h-2 w-2 -translate-y-1/2 rotate-45 border-b border-l border-[#3a3f42] bg-[#121415]"
              />
              Download CV
            </span>
          </a>
        </aside>

        {/* B. Photo Card: Base 451px wide x 885px tall on desktop, native 1598x2000 original portrait */}
        <section
          aria-label="Atia Sanjida Portrait and Social Links"
          className="group/photo order-1 relative z-[2] flex min-h-[540px] w-full flex-col justify-end overflow-hidden bg-[#0b0d0e] shadow-[0_8px_24px_rgba(0,0,0,0.45)] sm:min-h-[600px] md:order-2 md:h-[calc(885px*var(--s))] md:min-h-0 md:w-[calc(451px*var(--s))] md:shrink-0"
          style={
            isDesktop
              ? {
                  boxShadow: `0 0 ${40 * scale}px rgba(0,0,0,0.55), 0 ${18 * scale}px ${45 * scale}px rgba(0,0,0,0.45)`,
                }
              : undefined
          }
        >
          {/* Layer 0: Deep Low-Key Studio Backdrop behind cutout portrait */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0"
            style={{
              background:
                "radial-gradient(ellipse 74% 48% at 50% 36%, #2a2e31 0%, #15181a 55%, #090b0c 100%)",
            }}
          />

          {/* Layer 1: Full-resolution 1598x2000 original portrait (object-top on mobile prevents head crop; raised 9% on tall desktop card) */}
          <Image
            src={PROFILE_DATA.portraitCutoutPng}
            alt="Atia Sanjida"
            width={1598}
            height={2000}
            quality={95}
            sizes="(min-width: 768px) 451px, 100vw"
            priority
            className="absolute inset-x-0 top-0 z-[1] h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover/photo:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover/photo:scale-100 md:-top-[9%] md:object-center"
          />

          {/* Layer 2: Ultra-smooth multi-stop bottom fade, side edge fades (solid #0b0d0e outer borders) & studio vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-[2px] z-[2]"
            style={{
              background: [
                "linear-gradient(to bottom, rgba(11,13,14,0) 44%, rgba(11,13,14,0.28) 54%, rgba(11,13,14,0.68) 64%, rgba(11,13,14,0.92) 74%, #0b0d0e 82%, #0b0d0e 100%)",
                "linear-gradient(to right, #0b0d0e 0%, #0b0d0e 2.5%, rgba(11,13,14,0.88) 6%, rgba(11,13,14,0.52) 12%, rgba(11,13,14,0.18) 20%, rgba(11,13,14,0) 30%, rgba(11,13,14,0) 68%, rgba(11,13,14,0.18) 77%, rgba(11,13,14,0.56) 85%, rgba(11,13,14,0.90) 93%, #0b0d0e 97.5%, #0b0d0e 100%)",
                "radial-gradient(ellipse 76% 66% at 50% 34%, rgba(10,12,13,0) 42%, rgba(10,12,13,0.46) 74%, #0b0d0e 100%)",
              ].join(", "),
            }}
          />
          {/* Color-matched bottom seal (#0b0d0e == gradient bottom) eliminating any 1px subpixel image bleed */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-[2px] -bottom-[2px] z-[2] h-[14px] bg-[#0b0d0e] md:h-[calc(14px*var(--s))]"
          />

          {/* Layer 3: Name, Red Handle & Social Icons above dark gradient — fully proportional to --s */}
          <div className="relative z-[3] px-6 pt-7 pb-10 text-center text-[16px] leading-[24px] md:px-[calc(28px*var(--s))] md:pt-[calc(28px*var(--s))] md:pb-[calc(40px*var(--s))] md:text-[calc(16px*var(--s))] md:leading-[calc(24px*var(--s))]">
            <h2
              className="text-[36px] font-bold leading-[1.1] tracking-[-0.015em] text-white md:text-[calc(46px*var(--s))] md:leading-[calc(50px*var(--s))]"
              style={{
                textShadow: isDesktop
                  ? `0 ${2 * scale}px ${12 * scale}px rgba(0,0,0,0.75)`
                  : "0 2px 12px rgba(0,0,0,0.75)",
              }}
            >
              {PROFILE_DATA.name}
            </h2>
            <p
              className="mt-2 text-[14.5px] font-medium leading-[20px] tracking-[0.02em] text-[#e12728] md:mt-[calc(8px*var(--s))] md:text-[calc(16px*var(--s))] md:leading-[calc(22px*var(--s))]"
              style={{
                textShadow: isDesktop
                  ? `0 ${1 * scale}px ${8 * scale}px rgba(0,0,0,0.65)`
                  : "0 1px 8px rgba(0,0,0,0.65)",
              }}
            >
              {aboutPage.handle}
            </p>

            {/* Social Icons Row: LinkedIn, GitHub, Facebook, Reddit (red hover) */}
            <div className="mt-4 flex items-center justify-center gap-5 md:mt-[calc(18px*var(--s))] md:gap-[calc(22px*var(--s))]">
              <a
                href={PROFILE_DATA.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                className="rounded p-0.5 text-[#eef1f2] transition-colors duration-150 hover:text-[#d62223] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d62223] md:rounded-[calc(4px*var(--s))] md:p-[calc(2px*var(--s))]"
              >
                <LinkedInIcon className="h-[17px] w-[17px] md:h-[calc(19px*var(--s))] md:w-[calc(19px*var(--s))]" />
              </a>
              <a
                href={PROFILE_DATA.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className="rounded p-0.5 text-[#eef1f2] transition-colors duration-150 hover:text-[#d62223] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d62223] md:rounded-[calc(4px*var(--s))] md:p-[calc(2px*var(--s))]"
              >
                <GitHubBrandIcon className="h-[18px] w-[18px] md:h-[calc(20px*var(--s))] md:w-[calc(20px*var(--s))]" />
              </a>
              <a
                href={PROFILE_DATA.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                title="Facebook"
                className="rounded p-0.5 text-[#eef1f2] transition-colors duration-150 hover:text-[#d62223] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d62223] md:rounded-[calc(4px*var(--s))] md:p-[calc(2px*var(--s))]"
              >
                <FacebookBrandIcon className="h-[18px] w-[18px] md:h-[calc(20px*var(--s))] md:w-[calc(20px*var(--s))]" />
              </a>
              <a
                href={PROFILE_DATA.socials.reddit}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Reddit"
                title="Reddit"
                className="rounded p-0.5 text-[#eef1f2] transition-colors duration-150 hover:text-[#d62223] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d62223] md:rounded-[calc(4px*var(--s))] md:p-[calc(2px*var(--s))]"
              >
                <RedditBrandIcon className="h-[18px] w-[18px] md:h-[calc(20px*var(--s))] md:w-[calc(20px*var(--s))]" />
              </a>
            </div>
          </div>
        </section>

        {/* C. Right Content Panel: Base 573px wide x 822px tall on desktop */}
        <main
          className="order-2 relative z-[1] flex flex-1 flex-col justify-center bg-[#1c1f20] px-6 py-8 shadow-[0_20px_50px_rgba(0,0,0,0.45)] sm:px-9 md:order-3 md:h-[calc(822px*var(--s))] md:w-[calc(573px*var(--s))] md:flex-none md:px-[calc(56px*var(--s))] md:py-[calc(48px*var(--s))]"
          style={
            isDesktop
              ? {
                  boxShadow: `0 ${20 * scale}px ${50 * scale}px rgba(0,0,0,0.45)`,
                }
              : undefined
          }
        >
          {/* 1. Heading (capital A) */}
          <h1 className="text-[38px] font-bold leading-[1.06] tracking-[-0.025em] text-white sm:text-[42px] md:text-[calc(52px*var(--s))] md:leading-[calc(55px*var(--s))]">
            About me
          </h1>

          {/* 2. Red line separated by slashes (normal upright font) */}
          <p className="mt-3 text-[14.5px] not-italic tracking-[0.01em] text-[#d62223] md:mt-[calc(12px*var(--s))] md:text-[calc(16px*var(--s))] md:leading-[calc(24px*var(--s))]">
            {aboutPage.subtitleLine}
          </p>

          {/* 3. Exact Biography Paragraph (justified alignment) */}
          <p className="mt-6 text-justify text-[13.5px] leading-[1.74] text-[#8e9294] md:mt-[calc(24px*var(--s))] md:text-[calc(15px*var(--s))] md:leading-[calc(26.4px*var(--s))]">
            {aboutPage.paragraph}
          </p>

          {/* 4. Directly below: red envelope icon + mailto link */}
          <div className="mt-5 md:mt-[calc(20px*var(--s))]">
            <a
              href={`mailto:${PROFILE_DATA.email}`}
              className="group inline-flex items-center gap-2.5 rounded text-[13.5px] text-[#c7cbcd] transition-colors duration-150 hover:text-[#61B9E8] active:text-[#d62223] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#61B9E8] md:gap-[calc(10px*var(--s))] md:text-[calc(15px*var(--s))] md:leading-[calc(22px*var(--s))]"
            >
              <Mail
                className="h-4 w-4 shrink-0 text-[#d62223] transition-colors duration-150 group-hover:text-[#61B9E8] group-active:text-[#d62223] md:h-[calc(18px*var(--s))] md:w-[calc(18px*var(--s))]"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <span>{PROFILE_DATA.email}</span>
            </a>
          </div>

          {/* 5. Thin Divider (#2e3233) */}
          <hr className="my-7 h-[1px] w-full border-0 bg-[#2e3233] md:my-[calc(28px*var(--s))]" />

          {/* 6. 2x2 Grid of 4 cards in template "my services" style (1 col below 768px) */}
          <div className="grid grid-cols-1 gap-x-8 gap-y-7 md:grid-cols-2 md:gap-x-[calc(32px*var(--s))] md:gap-y-[calc(28px*var(--s))]">
            {FOCUS_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div key={card.id}>
                  <Icon
                    className="h-6 w-6 text-[#d62223] md:h-[calc(28px*var(--s))] md:w-[calc(28px*var(--s))]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <h2 className="mt-3 text-[16.5px] font-bold leading-snug text-white md:mt-[calc(12px*var(--s))] md:text-[calc(19px*var(--s))] md:leading-[calc(26px*var(--s))]">
                    {card.title}
                  </h2>
                  <p className="mt-1.5 text-[13px] leading-[1.58] text-[#8e9294] md:mt-[calc(6px*var(--s))] md:text-[calc(14px*var(--s))] md:leading-[calc(22px*var(--s))]">
                    {card.text}
                  </p>
                </div>
              );
            })}
          </div>
        </main>
      </div>
    </div>
  );
}
