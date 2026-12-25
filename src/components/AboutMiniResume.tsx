"use client";

import React from "react";
import Image from "next/image";
import {
  Download,
  Mail,
  MapPin,
  PanelRightClose,
  Phone,
  X,
} from "lucide-react";
import { PROFILE_DATA } from "@/data/profile";

const CORE_SKILLS = [
  "System Engineering",
  "Cybersecurity & Linux",
  "Networking & DevOps",
  "Python · AI / ML · YOLOv8",
  "Next.js · Django · Docker",
];

const EXPERIENCE_ITEMS = [
  {
    role: "Co-Founder",
    org: "Foxbat Intelligence",
    period: "Active",
    detail: "Free security consultation, vulnerability assessment & malware removal.",
  },
  {
    role: "Research Volunteer",
    org: "BAUET",
    period: "Sep 2025 – Present",
    detail: "Medical endoscopy & PPE datasets; audited 7,695 clinical records.",
  },
  {
    role: "Researcher",
    org: "LezyLabs",
    period: "Oct 2025 – May 2026",
    detail: "Child & public safety dataset curation & hazard detection.",
  },
];

interface AboutMiniResumeProps {
  mode: "docked" | "drawer";
  onClose: () => void;
}

export function AboutMiniResume({ mode, onClose }: AboutMiniResumeProps) {
  const isDocked = mode === "docked";

  return (
    <aside
      aria-label="Quick Resume Snapshot"
      className={
        isDocked
          ? "relative z-20 flex h-full w-full flex-col bg-[#000000] text-white shadow-none"
          : "relative flex h-full max-h-[100dvh] w-full max-w-[340px] flex-col border-l border-white/10 bg-[#000000] text-white"
      }
      style={{
        fontFamily:
          '"Roboto", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      }}
    >
      {/* Minimal Minimize / Close Button */}
      <button
        type="button"
        onClick={onClose}
        aria-label={isDocked ? "Minimize resume panel" : "Close resume panel"}
        title={isDocked ? "Minimize" : "Close"}
        className="absolute top-3.5 right-3.5 z-10 flex h-7 w-7 items-center justify-center rounded text-[#6f7477] transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#d62223]"
      >
        {isDocked ? (
          <PanelRightClose className="h-4 w-4" strokeWidth={1.6} />
        ) : (
          <X className="h-4 w-4" strokeWidth={1.7} />
        )}
      </button>

      {/* Balanced Full-Height Body (slim scrollable slider on shorter screens) */}
      <div className="flex flex-1 flex-col justify-between gap-5 overflow-y-auto px-6 py-7 [scrollbar-color:#262626_#000000] [scrollbar-width:thin]">
        {/* Circular Formal White-Background Photo + Name */}
        <div className="flex flex-col items-center text-center">
          <div className="relative h-[108px] w-[108px] overflow-hidden rounded-full bg-[#e9e9e6] ring-1 ring-white/25">
            <Image
              src={PROFILE_DATA.portraitOriginal}
              alt="Atia Sanjida formal portrait"
              width={1598}
              height={2000}
              quality={95}
              sizes="120px"
              priority
              className="h-full w-full object-cover object-[50%_20%]"
            />
          </div>

          <h2 className="mt-3.5 text-[20px] font-bold tracking-[-0.015em] text-white">
            {PROFILE_DATA.name}
          </h2>
          <p className="mt-1 text-[11.5px] font-medium text-[#d62223]">
            Co-Founder, Foxbat Intelligence
          </p>
        </div>

        {/* Contact (ONLY phone, email, location) */}
        <section aria-label="Contact">
          <h3 className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-white">
            Contact
          </h3>
          <hr className="mt-1.5 mb-2.5 h-[1px] border-0 bg-white/15" />

          <div className="flex flex-col gap-2 text-[11.8px] text-[#c0c4c6]">
            <a
              href={`tel:${PROFILE_DATA.phone.replace(/[^+\d]/g, "")}`}
              className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-[#d62223]" strokeWidth={1.7} aria-hidden="true" />
              <span>{PROFILE_DATA.phone}</span>
            </a>
            <a
              href={`mailto:${PROFILE_DATA.email}`}
              className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 shrink-0 text-[#d62223]" strokeWidth={1.7} aria-hidden="true" />
              <span className="truncate">{PROFILE_DATA.email}</span>
            </a>
            <div className="inline-flex items-center gap-2.5">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#d62223]" strokeWidth={1.7} aria-hidden="true" />
              <span>{PROFILE_DATA.location}</span>
            </div>
          </div>
        </section>

        {/* Core Skills */}
        <section aria-label="Core skills">
          <h3 className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-white">
            Skills
          </h3>
          <hr className="mt-1.5 mb-2.5 h-[1px] border-0 bg-white/15" />

          <ul className="flex flex-col gap-1.5 text-[11.8px] text-[#c0c4c6]">
            {CORE_SKILLS.map((skill) => (
              <li key={skill} className="flex items-center gap-2">
                <span className="h-1 w-1 shrink-0 rounded-full bg-[#d62223]" aria-hidden="true" />
                <span>{skill}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Experience (Compact with verified 1-line summary) */}
        <section aria-label="Experience">
          <h3 className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-white">
            Experience
          </h3>
          <hr className="mt-1.5 mb-2.5 h-[1px] border-0 bg-white/15" />

          <div className="flex flex-col gap-3">
            {EXPERIENCE_ITEMS.map((item) => (
              <div key={item.org}>
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-[12px] font-semibold leading-snug text-white">
                    {item.role}
                  </p>
                  <span className="shrink-0 text-[10px] font-medium text-[#d62223]">
                    {item.period}
                  </span>
                </div>
                <p className="text-[11px] font-medium leading-snug text-[#a5aaad]">
                  {item.org}
                </p>
                <p className="mt-0.5 text-[10.8px] leading-[1.4] text-[#84898c]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section aria-label="Education">
          <h3 className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-white">
            Education
          </h3>
          <hr className="mt-1.5 mb-2.5 h-[1px] border-0 bg-white/15" />

          <div>
            <p className="text-[12px] font-semibold leading-snug text-white">
              B.Sc. in ICE
            </p>
            <p className="text-[11px] leading-snug text-[#a5aaad]">
              BAUET · 3rd Year, 2nd Semester
            </p>
            <p className="mt-0.5 text-[10.8px] text-[#d62223]">
              CGPA {PROFILE_DATA.cgpa}
            </p>
          </div>
        </section>

        {/* Minimal Download Action */}
        <a
          href={PROFILE_DATA.cvUrl}
          download="Atia_Sanjida_CV.pdf"
          className="flex w-full shrink-0 items-center justify-center gap-2 rounded border border-white/15 bg-black px-3 py-2 text-[11.5px] font-medium text-white transition-colors duration-150 hover:border-[#d62223] hover:text-[#d62223] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#d62223]"
        >
          <Download className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
          <span>Download CV</span>
        </a>
      </div>
    </aside>
  );
}
