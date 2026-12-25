"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Download, Printer } from "lucide-react";
import { PROFILE_DATA } from "@/data/profile";
import { generateDatedCvBlob } from "@/lib/cv/datedCv";

export default function CvViewerPage() {
  const [pdfUrl, setPdfUrl] = useState<string>(PROFILE_DATA.cvUrl);
  const [ready, setReady] = useState<boolean>(false);

  const now = new Date();
  const dateLabel = [
    String(now.getDate()).padStart(2, "0"),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getFullYear()),
  ].join(" / ");

  useEffect(() => {
    let active = true;
    let objectUrl: string | null = null;

    generateDatedCvBlob(PROFILE_DATA.cvUrl)
      .then((blob) => {
        if (!active) return;
        objectUrl = URL.createObjectURL(blob);
        setPdfUrl(objectUrl);
        setReady(true);
      })
      .catch(() => {
        if (active) setReady(true);
      });

    return () => {
      active = false;
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, []);

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = "Atia_Sanjida_CV.pdf";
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
            href="/about"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#1a1d1f] px-3 py-1.5 text-xs font-medium text-[#d4d8de] transition hover:border-portfolio-primary/60 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>About</span>
          </Link>
          <span className="hidden font-mono text-xs text-[#9da3a8] sm:inline">
            Atia_Sanjida_CV.pdf · Date: <span className="text-white">{dateLabel}</span>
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
            <span>Download CV</span>
          </button>
        </div>
      </div>

      <div className="relative flex-1 bg-[#1e2022]">
        {!ready ? (
          <div className="absolute inset-0 flex items-center justify-center bg-[#141718] font-mono text-xs text-[#9da3a8]">
            Preparing dated CV ({dateLabel})...
          </div>
        ) : (
          <object
            data={pdfUrl}
            type="application/pdf"
            aria-label="Atia Sanjida — Curriculum Vitae"
            className="h-full w-full"
          >
            <iframe
              src={PROFILE_DATA.cvUrl}
              title="Atia Sanjida — Curriculum Vitae"
              className="h-full w-full border-0"
            />
          </object>
        )}
      </div>
    </div>
  );
}
