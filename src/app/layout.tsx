import type { Metadata } from "next";
import { Manrope, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Atia Sanjida | AI, Software Engineering & Cybersecurity Portfolio",
  description:
    "Personal engineering portfolio of Atia Sanjida (Oishi) — B.Sc. Information & Communication Engineering student at BAUET building AI, computer vision, full-stack web, and cybersecurity solutions.",
  keywords: [
    "Atia Sanjida",
    "Atia Sanjida Oishi",
    "AtiaAbk",
    "BAUET",
    "AI & Software Developer",
    "Computer Vision",
    "Cybersecurity Explorer",
    "Foxbat Intelligence",
  ],
  authors: [{ name: "Atia Sanjida", url: "https://github.com/AtiaAbk" }],
  metadataBase: new URL("https://atiaoishi.pages.dev"),
  openGraph: {
    title: "Atia Sanjida — Engineering Ideas Into Intelligent Solutions",
    description:
      "AI & Software Developer, Cybersecurity Explorer, and B.Sc. ICE Student at BAUET. Explore verified GitHub projects, research, and technical capabilities.",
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
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="bg-portfolio-bg font-sans text-portfolio-text selection:bg-portfolio-primary/35 selection:text-white">
        {children}
      </body>
    </html>
  );
}
