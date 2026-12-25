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

const CAPABILITIES = [
  {
    title: "System Engineering",
    detail: "Linux, Ubuntu Server, networking & DevOps",
  },
  {
    title: "Cybersecurity",
    detail: "Vulnerability assessment & malware removal",
  },
  {
    title: "AI / ML & Vision",
    detail: "Python, YOLOv8, OpenCV & Roboflow",
  },
  {
    title: "Web & Automation",
    detail: "Next.js, Django, Docker, RAG & MCP",
  },
];

const MINI_RESUME_SKILLS = [
  "Python",
  "C / C++",
  "Java",
  "SQL",
  "Linux",
  "Networking",
  "Docker",
  "Git",
  "Wireshark",
  "Nmap",
  "Burp Suite",
  "Metasploit",
  "YOLOv8",
  "OpenCV",
  "Roboflow",
  "Next.js",
  "Django",
  "MySQL",
  "RAG",
  "n8n",
];

const MINI_RESUME_EXPERIENCE = [
  {
    role: "Co-Founder",
    org: "Foxbat Intelligence",
    period: "Active",
    summary:
      "Free security consultation, vulnerability assessment & malware removal.",
  },
  {
    role: "Research Volunteer",
    org: "BAUET",
    period: "Sep 2025 – Present",
    summary:
      "Endoscopy & PPE dataset annotation; audited 7,695 clinical records.",
  },
  {
    role: "Researcher",
    org: "LezyLabs",
    period: "Oct 2025 – May 2026",
    summary:
      "Child & public safety dataset curation, training & evaluation in Roboflow.",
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
          ? "relative z-20 flex h-full w-full flex-col justify-between overflow-y-auto border-l border-[#2e3233] bg-[#141718] shadow-[-18px_0_45px_rgba(0,0,0,0.45)]"
          : "relative flex h-full max-h-[100dvh] w-full max-w-[400px] flex-col justify-between overflow-y-auto border-l border-[#2e3233] bg-[#141718] shadow-[0_0_50px_rgba(0,0,0,0.7)]"
      }
      style={{
        fontFamily:
          '"Roboto", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      }}
    >
      {/* Top Formal Header Band — fills top of the right blackspace column */}
      <div className="relative shrink-0 overflow-hidden border-b border-[#262a2c] bg-[#111314]">
        {/* Subtle decorative curved red accent echoing demo templates */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-[#d62223]/[0.14]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 h-full w-[3px] bg-[#d62223]"
        />

        {/* Minimize / Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label={isDocked ? "Minimize resume panel" : "Close resume panel"}
          title={isDocked ? "Minimize resume" : "Close"}
          className="absolute top-3 right-3 z-10 flex h-7 w-7 items-center justify-center rounded text-[#8e9294] transition-colors duration-150 hover:bg-[#222628] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d62223]"
        >
          {isDocked ? (
            <PanelRightClose className="h-4 w-4" strokeWidth={1.7} />
          ) : (
            <X className="h-4 w-4" strokeWidth={1.8} />
          )}
        </button>

        {/* Circular Formal White-Background Photo + Name */}
        <div className="relative flex items-center gap-4 px-5 pt-5 pb-4 xl:px-6 xl:pt-6">
          <div className="relative h-[78px] w-[78px] shrink-0 overflow-hidden rounded-full bg-[#e9e9e6] shadow-[0_6px_18px_rgba(0,0,0,0.48)] ring-2 ring-[#ebeae7]/85 xl:h-[90px] xl:w-[90px]">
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

          <div className="min-w-0 pr-6">
            <h2 className="truncate text-[21px] font-bold leading-tight tracking-[-0.02em] text-white xl:text-[24px]">
              {PROFILE_DATA.name}
            </h2>
            <p className="mt-1 text-[11.5px] font-medium leading-snug text-[#d62223] xl:text-[12.5px]">
              Co-Founder, Foxbat Intelligence
            </p>
            <p className="mt-0.5 text-[11px] leading-snug text-[#8e9294] xl:text-[11.5px]">
              B.Sc. in ICE · BAUET
            </p>
          </div>
        </div>

        {/* Contact Block: ONLY Phone, Email, Location */}
        <div className="flex flex-col gap-1.5 border-t border-[#222628] bg-[#0e1011]/80 px-5 py-3 xl:px-6">
          <a
            href={`tel:${PROFILE_DATA.phone.replace(/[^+\d]/g, "")}`}
            className="inline-flex items-center gap-2.5 text-[12px] leading-snug text-[#cfd3d5] transition-colors hover:text-white"
          >
            <Phone className="h-3.5 w-3.5 shrink-0 text-[#d62223]" strokeWidth={1.8} aria-hidden="true" />
            <span>{PROFILE_DATA.phone}</span>
          </a>
          <a
            href={`mailto:${PROFILE_DATA.email}`}
            className="inline-flex items-center gap-2.5 text-[12px] leading-snug text-[#cfd3d5] transition-colors hover:text-white"
          >
            <Mail className="h-3.5 w-3.5 shrink-0 text-[#d62223]" strokeWidth={1.8} aria-hidden="true" />
            <span className="truncate">{PROFILE_DATA.email}</span>
          </a>
          <div className="inline-flex items-center gap-2.5 text-[12px] leading-snug text-[#a6aaac]">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#d62223]" strokeWidth={1.8} aria-hidden="true" />
            <span>{PROFILE_DATA.location}</span>
          </div>
        </div>
      </div>

      {/* Main Resume Body: What I Can Do, Skills, Experience */}
      <div className="flex flex-1 flex-col justify-between gap-4 px-5 py-4 xl:gap-5 xl:px-6 xl:py-5">
        {/* 1. What I Can Do */}
        <section aria-label="What I can do">
          <div className="mb-2.5 flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#d62223]" />
            <h3 className="text-[11px] font-bold uppercase tracking-[0.12em] text-white xl:text-[11.5px]">
              What I Can Do
            </h3>
            <span className="h-[1px] flex-1 bg-[#262a2c]" />
          </div>

          <ul className="flex flex-col gap-2">
            {CAPABILITIES.map((cap) => (
              <li key={cap.title} className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="mt-[6px] inline-block h-1 w-1 shrink-0 rounded-full bg-[#d62223]/85"
                />
                <p className="text-[11.5px] leading-[1.45] text-[#9fa3a5] xl:text-[12px]">
                  <strong className="font-semibold text-[#eceeef]">
                    {cap.title}:
                  </strong>{" "}
                  {cap.detail}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* 2. Skills (Clean Minimal Chips — No Fake Proficiency Bars) */}
        <section aria-label="Core skills">
          <div className="mb-2.5 flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#d62223]" />
            <h3 className="text-[11px] font-bold uppercase tracking-[0.12em] text-white xl:text-[11.5px]">
              Skills
            </h3>
            <span className="h-[1px] flex-1 bg-[#262a2c]" />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {MINI_RESUME_SKILLS.map((skill) => (
              <span
                key={skill}
                className="rounded border border-[#2a2e30] bg-[#1a1d1e] px-2 py-0.5 text-[10.5px] font-medium leading-[1.4] text-[#d2d5d7] xl:px-2.5 xl:py-1 xl:text-[11px]"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* 3. Experience Timeline */}
        <section aria-label="Experience">
          <div className="mb-2.5 flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#d62223]" />
            <h3 className="text-[11px] font-bold uppercase tracking-[0.12em] text-white xl:text-[11.5px]">
              Experience
            </h3>
            <span className="h-[1px] flex-1 bg-[#262a2c]" />
          </div>

          <div className="relative ml-1 flex flex-col gap-3 border-l border-[#2a2e30] pl-3.5 xl:gap-3.5">
            {MINI_RESUME_EXPERIENCE.map((item) => (
              <div key={item.org} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[18px] top-[5px] h-[7px] w-[7px] rounded-full bg-[#d62223]"
                />
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-[12px] font-bold leading-snug text-white xl:text-[12.5px]">
                    {item.role}
                  </p>
                  <span className="shrink-0 text-[10px] font-medium text-[#d62223] xl:text-[10.5px]">
                    {item.period}
                  </span>
                </div>
                <p className="text-[11px] font-medium leading-snug text-[#c7cbcd] xl:text-[11.5px]">
                  {item.org}
                </p>
                <p className="mt-0.5 text-[10.8px] leading-[1.42] text-[#8e9294] xl:text-[11.2px]">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Bottom Compact Action Bar */}
      <div className="shrink-0 border-t border-[#262a2c] bg-[#111314] px-5 py-3 xl:px-6 xl:py-3.5">
        <a
          href={PROFILE_DATA.cvUrl}
          download="Atia_Sanjida_CV.pdf"
          className="flex w-full items-center justify-center gap-2 rounded border border-[#d62223]/75 bg-[#d62223]/15 px-3 py-2 text-[12px] font-medium text-white transition-colors duration-150 hover:bg-[#d62223] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d62223]"
        >
          <Download className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
          <span>Download Full CV</span>
        </a>
      </div>
    </aside>
  );
}
