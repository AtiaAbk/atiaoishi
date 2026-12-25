import React from "react";
import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Contact | Atia Sanjida (Oishi)",
};

export default function ContactPage() {
  return (
    <div className="ambient-subpage-bg flex min-h-screen flex-col text-portfolio-text">
      <main className="flex-1 pt-20">
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
