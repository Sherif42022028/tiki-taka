import Link from "next/link";
import { ArrowRight, Sparkles, Move, BoxSelect, Cpu } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-radial from-zinc-900 via-[#0a0a0a] to-[#0a0a0a] min-h-[calc(100vh-65px)]">
      <div className="max-w-4xl space-y-8 my-auto">
        {/* Badge Header */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-[#F7B538] text-xs font-semibold uppercase tracking-wider shadow-lg shadow-amber-500/10">
          <Sparkles className="w-3.5 h-3.5" />
          <span>La Masia Positional Play Engine</span>
        </div>

        {/* Main Heading */}
        <div className="space-y-4">
          <h1 className="text-4xl sm:text-7xl font-black tracking-tight text-white leading-none">
            Interactive Tactical Sandbox
          </h1>
          <p className="text-xl sm:text-2xl font-medium text-zinc-400 max-w-2xl mx-auto">
            Plan, Analyze, Animate — Next-Gen Football Coaching Software
          </p>
        </div>

        {/* Call to Action Button */}
        <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/board"
            className="px-8 py-4 rounded-2xl bg-[#F7B538] hover:bg-amber-400 text-zinc-950 font-extrabold text-base flex items-center gap-3 transition-all shadow-xl shadow-amber-500/20 hover:scale-105 cursor-pointer"
          >
            <span>Open Tactical Board</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-12 text-left">
          <div className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-[#F7B538]">
              <Move className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-zinc-100">105m Regulation Pitch</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Drag 11v11 players smoothly across standard regulation pitch markings with normalized coordinates.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-[#F7B538]">
              <BoxSelect className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-zinc-100">Tactical Arrows & Zones</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Highlight half-spaces, pressing triggers, and movement channels with custom colors and labels.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-[#F7B538]">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-zinc-100">AI Positional Analyst</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Instant AI tactical report evaluating defensive depth, compactness, and suggested meter shifts.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
