import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Atia Sanjida | Python, AI/ML, Computer Vision & Cybersecurity Portfolio",
  description:
    "Personal engineering portfolio of Atia Sanjida (Oishi) — B.Sc. Information & Communication Engineering student at BAUET exploring Python, AI/ML, Computer Vision, and Cybersecurity.",
  keywords: [
    "Atia Sanjida",
    "Atia Sanjida Oishi",
    "AtiaAbk",
    "BAUET",
    "Python & AI/ML Researcher",
    "Computer Vision",
    "Cybersecurity Explorer",
    "Foxbat Intelligence",
  ],
  authors: [{ name: "Atia Sanjida", url: "https://github.com/AtiaAbk" }],
  metadataBase: new URL("https://atiaoishi.pages.dev"),
  openGraph: {
    title: "Atia Sanjida — Engineering Ideas Into Intelligent Solutions",
    description:
      "Python & AI/ML Researcher, Cybersecurity Explorer, and B.Sc. ICE Student at BAUET. Explore verified GitHub projects, research, and technical capabilities.",
    url: "https://atiaoishi.pages.dev",
    siteName: "Atia Sanjida Portfolio",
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
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Manrope:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-portfolio-bg font-sans text-portfolio-text selection:bg-portfolio-primary/35 selection:text-white">
        {children}
      </body>
    </html>
  );
}
