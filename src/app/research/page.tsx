import React from "react";
import type { Metadata } from "next";
import { ResearchSection } from "@/components/ResearchSection";
import { CertificatesSection } from "@/components/CertificatesSection";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Research | Atia Sanjida (Oishi)",
};

export default function ResearchPage() {
  return (
    <div className="ambient-subpage-bg flex min-h-screen flex-col text-portfolio-text">
      <main className="flex-1 pt-20">
        <ResearchSection />
        <CertificatesSection />
      </main>
      <Footer />
    </div>
  );
}
