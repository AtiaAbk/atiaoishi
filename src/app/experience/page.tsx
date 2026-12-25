import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { ExperienceSection } from "@/components/ExperienceSection";
import { CertificatesSection } from "@/components/CertificatesSection";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Experience & Training | Atia Sanjida (Oishi)",
};

export default function ExperiencePage() {
  return (
    <div className="flex min-h-screen flex-col bg-portfolio-bg text-portfolio-text">
      <Navbar />
      <main className="flex-1 pt-20">
        <ExperienceSection />
        <CertificatesSection />
      </main>
      <Footer />
    </div>
  );
}
