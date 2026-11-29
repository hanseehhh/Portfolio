import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Backdrop, SplashCursor } from "@/components/ui";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Portfolio of Hans, a full-stack developer building fast, accessible, and delightful web experiences.",
  authors: [{ name: "Hans" }],
  keywords: ["developer", "portfolio", "next.js", "react", "typescript"],
  openGraph: {
    title: "Hans — Full-Stack Developer",
    description: "Portfolio of Hans, a full-stack developer.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-zinc-900`}
      >
        {/* Backdrop is fixed at z-0; everything after it is lifted to z-10
            so the layers never paint over the content. */}
        <Backdrop />
        <SplashCursor />
        <Navbar />
        <main className="relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
