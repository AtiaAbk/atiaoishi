import React from "react";
import type { Metadata } from "next";
import { ExperienceSection } from "@/components/ExperienceSection";
import { CertificatesSection } from "@/components/CertificatesSection";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Experience & Training | Atia Sanjida (Oishi)",
};

export default function ExperiencePage() {
  return (
    <div className="ambient-subpage-bg flex min-h-screen flex-col text-portfolio-text">
      <main className="flex-1 pt-20">
        <ExperienceSection />
        <CertificatesSection />
      </main>
      <Footer />
    </div>
  );
}
