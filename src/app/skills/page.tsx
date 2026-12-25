import React from "react";
import type { Metadata } from "next";
import { SkillsSection } from "@/components/SkillsSection";
import { FloatingServicesButton } from "@/components/FloatingServicesButton";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Skills | Atia Sanjida (Oishi)",
};

export default function SkillsPage() {
  return (
    <div className="ambient-subpage-bg flex min-h-screen flex-col text-portfolio-text">
      <main className="flex-1 pt-20">
        <SkillsSection />
      </main>
      <FloatingServicesButton />
      <Footer />
    </div>
  );
}
