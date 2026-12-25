"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";

const HASH_ROUTES: Record<string, string> = {
  "#about": "/about",
  "#skills": "/skills",
  "#projects": "/projects",
  "#research": "/research",
  "#certificates": "/experience",
  "#experience": "/experience",
  "#contact": "/contact",
};

export default function PortfolioHomePage() {
  const router = useRouter();

  useEffect(() => {
    const hash = window.location.hash.toLowerCase();
    const target = HASH_ROUTES[hash];
    if (target) {
      router.replace(target);
    }
  }, [router]);

  return (
    <div className="min-h-[100svh] bg-[#1d2024] text-white">
      <Navbar variant="hero" />
      <main>
        <HeroSection />
      </main>
    </div>
  );
}
