import React from "react";
import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Contact | Atia Sanjida (Oishi)",
};

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-portfolio-bg text-portfolio-text">
      <main className="flex-1 pt-20">
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
