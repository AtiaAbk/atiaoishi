import React from "react";
import type { Metadata } from "next";
import { ServicesSection } from "@/components/ServicesSection";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Services & Resources | Atia Sanjida (Oishi)",
};

export default function ServicesPage() {
  return (
    <div className="ambient-subpage-bg flex min-h-screen flex-col text-portfolio-text">
      <main className="flex-1 pt-20">
        <ServicesSection />
      </main>
      <Footer />
    </div>
  );
}
