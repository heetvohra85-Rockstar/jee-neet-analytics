import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "JEE/NEET Analytics — Cyberpunk Dashboard",
  description:
    "Track your JEE/NEET mock test performance with AI-powered study planning",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full`}
    >
      <body className="min-h-full cyber-grid antialiased">
        <header className="border-b border-cyber-border bg-cyber-surface/80 backdrop-blur-sm sticky top-0 z-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
              <span className="text-cyber-neon-cyan text-glow-cyan">JEE</span>
              <span className="text-cyber-text-dim">/</span>
              <span className="text-cyber-neon-pink text-glow-pink">NEET</span>
              <span className="text-cyber-text ml-2">Analytics</span>
            </h1>
            <nav className="flex gap-4 text-sm">
              <Link
                href="/"
                className="text-cyber-text-dim hover:text-cyber-neon-cyan transition-colors"
              >
                Dashboard
              </Link>
              <Link
                href="/study-plan"
                className="text-cyber-text-dim hover:text-cyber-neon-pink transition-colors"
              >
                AI Study Plan
              </Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          {children}
        </main>
      </body>
    </html>
  );
}
