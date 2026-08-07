import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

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
  title: "TikiTaka-Lab",
  description: "Interactive Tactical Sandbox - Plan, Analyze, Animate",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0a0a0a] text-zinc-100 min-h-screen flex flex-col`}
      >
        <header className="w-full border-b border-zinc-800/80 bg-[#0a0a0a]/80 backdrop-blur-md sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 font-bold text-lg">
              ⚽
            </div>
            <h1 className="text-xl font-bold tracking-tight text-white">
              TikiTaka-Lab
            </h1>
          </div>
        </header>

        <main className="flex-1 flex flex-col">{children}</main>

        <footer className="w-full border-t border-zinc-800/80 py-6 px-6 text-center text-sm text-zinc-500 bg-[#0a0a0a]">
          Built with <span className="text-emerald-400 font-medium">Antigravity</span>
        </footer>
      </body>
    </html>
  );
}
