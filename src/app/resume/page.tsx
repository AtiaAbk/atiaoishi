"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Download, Printer } from "lucide-react";
import { PROFILE_DATA } from "@/data/profile";

export default function ResumeViewerPage() {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = PROFILE_DATA.resumeUrl;
    link.download = "Atia_Sanjida_Resume.pdf";
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex h-screen w-full flex-col bg-[#141718] text-white">
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-white/[0.08] bg-[#111314] px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#1a1d1f] px-3 py-1.5 text-xs font-medium text-[#d4d8de] transition hover:border-portfolio-primary/60 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Home</span>
          </Link>
          <span className="hidden font-mono text-xs text-[#9da3a8] sm:inline">
            Atia_Sanjida_Resume.pdf &middot; <span className="text-white">1-Page ATS Resume</span>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-[#1a1d1f] px-3 py-1.5 text-xs font-medium text-[#d4d8de] transition hover:border-white/25 hover:text-white sm:inline-flex"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Print</span>
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 rounded-full bg-portfolio-primary px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#e04b42]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download Resume</span>
          </button>
        </div>
      </div>

      <div className="relative flex-1 bg-[#1e2022]">
        <object
          data={PROFILE_DATA.resumeUrl}
          type="application/pdf"
          aria-label="Atia Sanjida — Resume"
          className="h-full w-full"
        >
          <iframe
            src={PROFILE_DATA.resumeUrl}
            title="Atia Sanjida — Resume"
            className="h-full w-full border-0"
          />
        </object>
      </div>
    </div>
  );
}
