import React from "react";
import type { Metadata } from "next";
import { AboutTemplatePage } from "@/components/AboutTemplatePage";

export const metadata: Metadata = {
  title: "About Me | Atia Sanjida",
  description:
    "About Atia Sanjida — Information and Communication Engineering (ICE) student at BAUET exploring Linux, Ubuntu Server, networking, DevOps and cybersecurity.",
};

export default function AboutPage() {
  return <AboutTemplatePage />;
}
