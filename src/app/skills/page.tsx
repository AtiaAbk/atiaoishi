import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { SkillsSection } from "@/components/SkillsSection";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Skills | Atia Sanjida (Oishi)",
};

export default function SkillsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-portfolio-bg text-portfolio-text">
      <Navbar />
      <main className="flex-1 pt-20">
        <SkillsSection />
      </main>
      <Footer />
    </div>
  );
}
