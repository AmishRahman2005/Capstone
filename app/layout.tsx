import type { Metadata } from "next";
import { Sora, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Amish Rahman — AI Product Engineer & Systems Architect",
  description:
    "Portfolio of Amish Rahman (B.Tech CSE at NMAMIT Nitte). Building intelligent systems, ML forecasters, and high-craft digital web applications.",
  keywords: [
    "Amish Rahman",
    "Amish Rahman Portfolio",
    "NMAMIT Nitte",
    "AI Product Engineer",
    "StartUp Forge",
    "FIFA World Cup 2026 AI Forecaster",
    "PitchIQ Analytics",
    "HackOps HealthHub",
    "React.js",
    "Next.js 15",
    "FastAPI",
    "Gemini AI",
  ],
  authors: [{ name: "Amish Rahman" }],
  creator: "Amish Rahman",
  openGraph: {
    title: "Amish Rahman — AI Product Engineer & Systems Architect",
    description:
      "Craftsmanship, technical depth, and intelligent web applications built by Amish Rahman.",
    url: "https://amishrahman.ai",
    siteName: "Amish Rahman AI Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Amish Rahman — AI Product Engineer",
    description: "Building intelligent systems & handcrafted web experiences.",
    creator: "@amishrahman_ai",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Amish Rahman",
    jobTitle: "AI Product Engineer & Software Engineer",
    alumniOf: "NMAM Institute of Technology (NMAMIT), Nitte",
    email: "amishrahmanind@gmail.com",
    telephone: "+91-7783801730",
    url: "https://amishrahman.ai",
    knowsAbout: [
      "Artificial Intelligence",
      "Machine Learning",
      "Full Stack Web Development",
      "React.js",
      "Next.js",
      "Node.js",
      "FastAPI",
      "Monte Carlo Simulation",
    ],
    sameAs: [
      "https://github.com/amishrahman",
      "https://linkedin.com/in/amishrahman",
      "https://leetcode.com/u/amishrahman",
    ],
  };

  return (
    <html
      lang="en"
      className={`${sora.variable} ${manrope.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-grain antialiased selection:bg-[#CC6A32] selection:text-white">
        {children}
      </body>
    </html>
  );
}
