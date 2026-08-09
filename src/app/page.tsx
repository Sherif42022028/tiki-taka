import Link from "next/link";
import { ArrowRight, Target, Brain, Film } from "lucide-react";
import { Crest, Wordmark } from "@/components/branding";

export default function LandingPage() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 text-center bg-[#0A0E1A] relative overflow-hidden min-h-[calc(100vh-65px)]">
      {/* Background Pitch Lines Pattern */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none flex items-center justify-center">
        <svg width="800" height="600" viewBox="0 0 800 600" fill="none" stroke="#FFFFFF" strokeWidth="2">
          <rect x="50" y="50" width="700" height="500" />
          <line x1="400" y1="50" x2="400" y2="550" />
          <circle cx="400" cy="300" r="80" />
          <rect x="50" y="180" width="120" height="240" />
          <rect x="630" y="180" width="120" height="240" />
        </svg>
      </div>

      {/* Subtle Animated Blaugrana Background Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#A50044]/15 via-transparent to-[#004D98]/15 pointer-events-none" />

      {/* Hero Content */}
      <div className="max-w-4xl space-y-8 my-auto relative z-10 flex flex-col items-center animate-in fade-in zoom-in duration-500">
        {/* Large Centered Crest */}
        <Crest size={84} animated className="drop-shadow-[0_0_20px_rgba(237,187,0,0.4)]" />

        {/* Brand Wordmark */}
        <Wordmark size="lg" />

        {/* Heading & Subtitle */}
        <div className="space-y-4 max-w-2xl">
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-100 leading-tight">
            Interactive Positional Play &amp; Tactical Sandbox
          </h1>
          <p className="text-base sm:text-xl font-medium text-zinc-400 leading-relaxed">
            An AI-assisted tactical analysis lab inspired by La Masia&apos;s positional play philosophy
          </p>
        </div>

        {/* Primary Action Button */}
        <div className="pt-2">
          <Link
            href="/board"
            className="px-8 py-4 rounded-2xl btn-blaugrana-glow text-[#EDBB00] font-black text-lg flex items-center gap-3 transition-all border border-[#EDBB00]/50 shadow-2xl hover:scale-105 cursor-pointer"
          >
            <span>Open Tactical Board</span>
            <ArrowRight className="w-6 h-6 text-[#EDBB00]" />
          </Link>
        </div>

        {/* Feature Pills */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-6">
          <div className="px-4 py-2 rounded-full bg-[#111827] border border-[#EDBB00]/30 text-zinc-200 text-xs font-semibold flex items-center gap-2 shadow-lg">
            <Target className="w-4 h-4 text-[#EDBB00]" />
            <span>🎯 Tactical Canvas</span>
          </div>

          <div className="px-4 py-2 rounded-full bg-[#111827] border border-[#EDBB00]/30 text-zinc-200 text-xs font-semibold flex items-center gap-2 shadow-lg">
            <Brain className="w-4 h-4 text-emerald-400" />
            <span>🧠 AI Coach Analysis</span>
          </div>

          <div className="px-4 py-2 rounded-full bg-[#111827] border border-[#EDBB00]/30 text-zinc-200 text-xs font-semibold flex items-center gap-2 shadow-lg">
            <Film className="w-4 h-4 text-sky-400" />
            <span>🎬 Animation Playback</span>
          </div>
        </div>
      </div>
    </div>
  );
}
