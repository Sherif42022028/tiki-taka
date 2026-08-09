import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import "./globals.css";
import { Crest, Wordmark } from "@/components/branding";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "TikiTaka-Lab | La Masia Positional Play Sandbox",
  description: "Interactive Tactical Sandbox & AI Positional Analyst for Football Coaches",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0A0E1A] text-zinc-100 min-h-screen flex flex-col`}
      >
        <header className="w-full h-14 border-b border-[#1e293b] bg-[#111827]/90 backdrop-blur-md sticky top-0 z-50 px-6 flex items-center justify-between shadow-lg">
          <Link href="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
            <Crest size={32} animated />
            <Wordmark size="md" />
          </Link>

          <div className="hidden sm:flex items-center gap-2 text-xs font-mono font-semibold text-[#EDBB00] px-3 py-1 rounded-full bg-[#0A0E1A] border border-[#EDBB00]/30 shadow-inner">
            <span>LA MASIA POSITIONAL PLAY MODEL</span>
          </div>
        </header>

        <main className="flex-1 flex flex-col">{children}</main>

        <footer className="w-full border-t border-[#1e293b] py-4 px-6 text-center text-xs text-zinc-400 bg-[#0A0E1A] flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>
            Built with <span className="text-[#EDBB00] font-bold">Antigravity</span>
          </span>
          <span className="text-[11px] text-zinc-500 italic">
            Inspired by positional play philosophy. Not affiliated with FC Barcelona.
          </span>
        </footer>
      </body>
    </html>
  );
}
