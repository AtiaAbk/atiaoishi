import React from "react";
import { AtSign, Github, Linkedin, Mail, MessageSquare } from "lucide-react";
import { PROFILE_DATA } from "@/data/profile";

const FOOTER_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Research", href: "#research" },
  { label: "Certificates", href: "#certificates" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-portfolio-border bg-[#080C18] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="font-heading text-lg font-bold text-portfolio-text">
              {PROFILE_DATA.fullName}
            </p>
            <p className="mt-1 text-xs text-portfolio-muted sm:text-sm">
              Python &amp; AI/ML Researcher • Cybersecurity Explorer • B.Sc. ICE Student at BAUET
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium text-portfolio-muted transition hover:text-portfolio-text sm:text-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE_DATA.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub (@AtiaAbk)"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-portfolio-border bg-portfolio-secondary text-portfolio-muted transition hover:border-portfolio-lavender hover:text-portfolio-text"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE_DATA.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn (Atia Sanjida)"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-portfolio-border bg-portfolio-secondary text-portfolio-muted transition hover:border-portfolio-lavender hover:text-portfolio-text"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={PROFILE_DATA.socials.twitter}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter / X (@AtiaOishe)"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-portfolio-border bg-portfolio-secondary text-portfolio-muted transition hover:border-portfolio-lavender hover:text-portfolio-text"
            >
              <AtSign className="h-4 w-4" />
            </a>
            <a
              href={PROFILE_DATA.socials.discord}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Discord (atia_abk)"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-portfolio-border bg-portfolio-secondary text-portfolio-muted transition hover:border-portfolio-lavender hover:text-portfolio-text"
            >
              <MessageSquare className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PROFILE_DATA.email}`}
              aria-label="Email Atia Sanjida"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-portfolio-border bg-portfolio-secondary text-portfolio-muted transition hover:border-portfolio-lavender hover:text-portfolio-text"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-portfolio-border/60 pt-6 text-xs text-portfolio-muted sm:flex-row sm:items-center">
          <p>© {year} Atia Sanjida. All rights reserved.</p>
          <p>
            Verified project metadata &amp; contact channels sourced from{" "}
            <a
              href={PROFILE_DATA.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-portfolio-lavender hover:underline"
            >
              github.com/AtiaAbk
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
