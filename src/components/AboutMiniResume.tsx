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
  mode: "side" | "drawer";
  scale?: number;
  onClose: () => void;
}

export function AboutMiniResume({
  mode,
  scale = 1,
  onClose,
}: AboutMiniResumeProps) {
  const isSide = mode === "side";

  const px = (n: number) => (isSide ? `calc(${n}px * var(--s))` : `${n}px`);

  return (
    <aside
      aria-label="Quick Resume Snapshot"
      className={
        isSide
          ? "relative z-[2] flex h-[calc(822px*var(--s))] w-[calc(396px*var(--s))] shrink-0 flex-col justify-between overflow-hidden border border-[#2e3233] bg-[#1c1f20]"
          : "relative flex h-full max-h-[100dvh] w-full max-w-[400px] flex-col justify-between overflow-y-auto border-l border-[#2e3233] bg-[#1c1f20] shadow-[0_0_50px_rgba(0,0,0,0.65)]"
      }
      style={{
        fontFamily:
          '"Roboto", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        boxShadow: isSide
          ? `0 ${20 * scale}px ${50 * scale}px rgba(0,0,0,0.48)`
          : undefined,
      }}
    >
      {/* Top Formal Header Band (inspired by clean circular-portrait resume layout) */}
      <div className="relative overflow-hidden border-b border-[#2e3233] bg-[#171a1b]">
        {/* Subtle decorative curved corner band matching the theme */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -right-10 rounded-full bg-[#d62223]/[0.14]"
          style={{ width: px(150), height: px(150) }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 h-full bg-[#d62223]"
          style={{ width: px(3) }}
        />

        {/* Collapse / Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label={isSide ? "Minimize resume panel" : "Close resume panel"}
          title={isSide ? "Minimize resume" : "Close"}
          className="absolute z-10 flex items-center justify-center rounded text-[#8e9294] transition-colors duration-150 hover:bg-[#25292b] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d62223]"
          style={{
            top: px(12),
            right: px(12),
            width: px(28),
            height: px(28),
          }}
        >
          {isSide ? (
            <PanelRightClose
              style={{ width: px(15), height: px(15) }}
              strokeWidth={1.7}
            />
          ) : (
            <X style={{ width: px(17), height: px(17) }} strokeWidth={1.8} />
          )}
        </button>

        {/* Circular Formal White-Background Photo + Name */}
        <div
          className="relative flex items-center"
          style={{
            padding: `${px(22)} ${px(22)} ${px(18)}`,
            gap: px(16),
          }}
        >
          <div
            className="relative shrink-0 overflow-hidden rounded-full bg-[#e9e9e6]"
            style={{
              width: px(86),
              height: px(86),
              boxShadow: `0 0 0 ${px(2)} rgba(235,235,232,0.82), 0 ${px(6)} ${px(18)} rgba(0,0,0,0.45)`,
            }}
          >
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

          <div className="min-w-0 pr-5">
            <h2
              className="truncate font-bold tracking-[-0.02em] text-white"
              style={{ fontSize: px(23), lineHeight: px(27) }}
            >
              {PROFILE_DATA.name}
            </h2>
            <p
              className="font-medium text-[#d62223]"
              style={{
                fontSize: px(11.5),
                lineHeight: px(16),
                marginTop: px(3),
              }}
            >
              Co-Founder, Foxbat Intelligence
            </p>
            <p
              className="text-[#8e9294]"
              style={{
                fontSize: px(11),
                lineHeight: px(15),
                marginTop: px(2),
              }}
            >
              B.Sc. in ICE · BAUET
            </p>
          </div>
        </div>

        {/* Contact Block: ONLY Phone, Email, Location */}
        <div
          className="border-t border-[#262a2c] bg-[#141718]/75"
          style={{
            padding: `${px(10)} ${px(22)}`,
            display: "flex",
            flexDirection: "column",
            gap: px(5),
          }}
        >
          <a
            href={`tel:${PROFILE_DATA.phone.replace(/[^+\d]/g, "")}`}
            className="inline-flex items-center text-[#c7cbcd] transition-colors hover:text-white"
            style={{ fontSize: px(11.5), lineHeight: px(16), gap: px(8) }}
          >
            <Phone
              className="shrink-0 text-[#d62223]"
              style={{ width: px(12), height: px(12) }}
              strokeWidth={1.8}
              aria-hidden="true"
            />
            <span>{PROFILE_DATA.phone}</span>
          </a>
          <a
            href={`mailto:${PROFILE_DATA.email}`}
            className="inline-flex items-center text-[#c7cbcd] transition-colors hover:text-white"
            style={{ fontSize: px(11.5), lineHeight: px(16), gap: px(8) }}
          >
            <Mail
              className="shrink-0 text-[#d62223]"
              style={{ width: px(12), height: px(12) }}
              strokeWidth={1.8}
              aria-hidden="true"
            />
            <span className="truncate">{PROFILE_DATA.email}</span>
          </a>
          <div
            className="inline-flex items-center text-[#a6aaac]"
            style={{ fontSize: px(11.5), lineHeight: px(16), gap: px(8) }}
          >
            <MapPin
              className="shrink-0 text-[#d62223]"
              style={{ width: px(12), height: px(12) }}
              strokeWidth={1.8}
              aria-hidden="true"
            />
            <span>{PROFILE_DATA.location}</span>
          </div>
        </div>
      </div>

      {/* Main Compact Resume Body: What I Can Do, Skills, Experience */}
      <div
        className="flex flex-1 flex-col justify-between"
        style={{ padding: `${px(18)} ${px(22)}`, gap: px(14) }}
      >
        {/* 1. What I Can Do */}
        <section aria-label="What I can do">
          <div
            className="flex items-center"
            style={{ gap: px(8), marginBottom: px(9) }}
          >
            <span
              className="inline-block rounded-full bg-[#d62223]"
              style={{ width: px(6), height: px(6) }}
            />
            <h3
              className="font-bold uppercase tracking-[0.1em] text-white"
              style={{ fontSize: px(11.5), lineHeight: px(15) }}
            >
              What I Can Do
            </h3>
            <span className="h-[1px] flex-1 bg-[#2e3233]" />
          </div>

          <ul
            style={{
              display: "flex",
              flexDirection: "column",
              gap: px(7),
            }}
          >
            {CAPABILITIES.map((cap) => (
              <li
                key={cap.title}
                className="flex items-start"
                style={{ gap: px(8) }}
              >
                <span
                  aria-hidden="true"
                  className="mt-[0.42em] inline-block shrink-0 rounded-full bg-[#d62223]/80"
                  style={{ width: px(4), height: px(4) }}
                />
                <p
                  className="text-[#9fa3a5]"
                  style={{ fontSize: px(11.5), lineHeight: px(15.5) }}
                >
                  <strong className="font-semibold text-[#eceeef]">
                    {cap.title}:
                  </strong>{" "}
                  {cap.detail}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* 2. Skills (Clean Chips — No Fake Proficiency Bars) */}
        <section aria-label="Core skills">
          <div
            className="flex items-center"
            style={{ gap: px(8), marginBottom: px(9) }}
          >
            <span
              className="inline-block rounded-full bg-[#d62223]"
              style={{ width: px(6), height: px(6) }}
            />
            <h3
              className="font-bold uppercase tracking-[0.1em] text-white"
              style={{ fontSize: px(11.5), lineHeight: px(15) }}
            >
              Skills
            </h3>
            <span className="h-[1px] flex-1 bg-[#2e3233]" />
          </div>

          <div
            className="flex flex-wrap"
            style={{ gap: px(5) }}
          >
            {MINI_RESUME_SKILLS.map((skill) => (
              <span
                key={skill}
                className="rounded border border-[#2e3233] bg-[#16191a] font-medium text-[#d2d5d7]"
                style={{
                  padding: `${px(2.5)} ${px(7)}`,
                  fontSize: px(10.5),
                  lineHeight: px(14),
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* 3. Experience Timeline */}
        <section aria-label="Experience">
          <div
            className="flex items-center"
            style={{ gap: px(8), marginBottom: px(9) }}
          >
            <span
              className="inline-block rounded-full bg-[#d62223]"
              style={{ width: px(6), height: px(6) }}
            />
            <h3
              className="font-bold uppercase tracking-[0.1em] text-white"
              style={{ fontSize: px(11.5), lineHeight: px(15) }}
            >
              Experience
            </h3>
            <span className="h-[1px] flex-1 bg-[#2e3233]" />
          </div>

          <div
            className="relative border-l border-[#2e3233]"
            style={{
              marginLeft: px(3),
              paddingLeft: px(14),
              display: "flex",
              flexDirection: "column",
              gap: px(11),
            }}
          >
            {MINI_RESUME_EXPERIENCE.map((item) => (
              <div key={item.org} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute rounded-full bg-[#d62223]"
                  style={{
                    width: px(7),
                    height: px(7),
                    left: isSide ? "calc(-18px * var(--s))" : "-18px",
                    top: px(4.5),
                  }}
                />
                <div
                  className="flex items-baseline justify-between"
                  style={{ gap: px(8) }}
                >
                  <p
                    className="font-bold text-white"
                    style={{ fontSize: px(12), lineHeight: px(16) }}
                  >
                    {item.role}
                  </p>
                  <span
                    className="shrink-0 font-medium text-[#d62223]"
                    style={{ fontSize: px(10), lineHeight: px(14) }}
                  >
                    {item.period}
                  </span>
                </div>
                <p
                  className="font-medium text-[#c7cbcd]"
                  style={{ fontSize: px(10.8), lineHeight: px(14) }}
                >
                  {item.org}
                </p>
                <p
                  className="text-[#8e9294]"
                  style={{
                    fontSize: px(10.6),
                    lineHeight: px(14.5),
                    marginTop: px(2),
                  }}
                >
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Bottom Compact Action Bar */}
      <div
        className="border-t border-[#2e3233] bg-[#171a1b]"
        style={{ padding: `${px(12)} ${px(22)}` }}
      >
        <a
          href={PROFILE_DATA.cvUrl}
          download="Atia_Sanjida_CV.pdf"
          className="flex w-full items-center justify-center rounded border border-[#d62223]/70 bg-[#d62223]/15 font-medium text-white transition-colors duration-150 hover:bg-[#d62223] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d62223]"
          style={{
            gap: px(7),
            padding: `${px(7)} ${px(12)}`,
            fontSize: px(12),
            lineHeight: px(16),
          }}
        >
          <Download
            style={{ width: px(13), height: px(13) }}
            strokeWidth={1.8}
            aria-hidden="true"
          />
          <span>Download Full CV</span>
        </a>
      </div>
    </aside>
  );
}
