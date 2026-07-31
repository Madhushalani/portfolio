import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Space_Grotesk, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Loader from "@/components/Loader";
import CursorEffect from "@/components/CursorEffect";
import VitalLine from "@/components/VitalLine";
import { profile } from "@/lib/data";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display"
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body"
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono"
});

const siteUrl = "https://madhushalini-official.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${profile.name} | Health ICT Undergraduate & Web Developer`,
  description: profile.tagline,
  keywords: [
    "Madhushalini",
    "Health Information and Communication Technology",
    "Health ICT",
    "Web Developer",
    "Next.js Developer",
    "Gampaha Wickramarachchi University of Indigenous Medicine",
    "Healthcare IT Sri Lanka"
  ],
  authors: [{ name: profile.name }],
  openGraph: {
    title: `${profile.name} | Health ICT Undergraduate & Web Developer`,
    description: profile.tagline,
    url: siteUrl,
    siteName: profile.name,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: profile.name
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} | Health ICT Undergraduate & Web Developer`,
    description: profile.tagline,
    images: ["/og-image.png"]
  }
};

export default function RootLayout({
  children
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="bg-deep font-body text-ink antialiased">
        <Loader />
        <CursorEffect />
        <VitalLine />
        {children}
      </body>
    </html>
  );
}
