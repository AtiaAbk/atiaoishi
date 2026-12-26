import React from "react";
import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection";
import { ServicesSection } from "@/components/ServicesSection";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Hire & Services | Atia Sanjida (Oishi)",
};

export default function HirePage() {
  return (
    <div className="ambient-subpage-bg flex min-h-screen flex-col text-portfolio-text">
      <main className="flex-1 pt-20">
        <ContactSection showQrCard={false} />
        <div className="border-t border-white/[0.06]">
          <ServicesSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
