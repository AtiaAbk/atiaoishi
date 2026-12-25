import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { ResearchSection } from "@/components/ResearchSection";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Research | Atia Sanjida (Oishi)",
};

export default function ResearchPage() {
  return (
    <div className="flex min-h-screen flex-col bg-portfolio-bg text-portfolio-text">
      <Navbar />
      <main className="flex-1 pt-20">
        <ResearchSection />
      </main>
      <Footer />
    </div>
  );
}
