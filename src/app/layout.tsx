import type { Metadata, Viewport } from "next";
import { PersistentTopNav } from "@/components/PersistentTopNav";
import { FloatingResumeButton } from "@/components/FloatingResumeButton";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Atia Sanjida (Oishi) | Systems, Defensive Security & Applied AI",
  description:
    "Atia Sanjida (Oishi) — Independent Systems Engineering Learner & B.Sc. in Information & Communication Engineering Undergrad exploring Cybersecurity, Systems Engineering, and Python & AI/ML.",
  keywords: [
    "Atia Sanjida",
    "Atia Sanjida Oishi",
    "AtiaAbk",
    "Information & Communication Engineering",
    "Systems Engineering",
    "Defensive Security",
    "Python & AI/ML",
  ],
  authors: [{ name: "Atia Sanjida (Oishi)", url: "https://github.com/AtiaAbk" }],
  metadataBase: new URL("https://atiaoishi.pages.dev"),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "Atia Sanjida (Oishi) — Systems, Defensive Security & Applied AI",
    description:
      "Independent Systems Engineering Learner & B.Sc. in Information & Communication Engineering Undergrad.",
    url: "https://atiaoishi.pages.dev",
    siteName: "Atia Sanjida",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Manrope:wght@600;700;800&family=Roboto:ital,wght@0,400;0,500;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-portfolio-bg font-sans text-portfolio-text selection:bg-portfolio-primary/35 selection:text-white">
        <PersistentTopNav />
        <FloatingResumeButton />
        {children}
      </body>
    </html>
  );
}
