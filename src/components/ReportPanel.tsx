"use client";

import React, { useState } from "react";
import {
  Sparkles,
  Copy,
  Check,
  AlertTriangle,
  Bot,
  Cpu,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";
import { useTacticalStore } from "@/store/tacticalStore";

export default function ReportPanel() {
  const {
    aiReport,
    isAnalyzing,
    analysisError,
    useLocalRules,
    setUseLocalRules,
  } = useTacticalStore();

  const [copied, setCopied] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleCopy = () => {
    if (!aiReport) return;
    const text = `TikiTaka-Lab Tactical Analysis (${
      aiReport.isRuleBased ? "Local Rules" : "AI Positional Play"
    })\n\nSTRENGTHS:\n${aiReport.strengths
      .map((s) => `• ${s}`)
      .join("\n")}\n\nWEAKNESSES:\n${aiReport.weaknesses
      .map((w) => `• ${w}`)
      .join("\n")}\n\nRECOMMENDATIONS:\n${aiReport.recommendations
      .map((r) => `• ${r}`)
      .join("\n")}`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (isCollapsed) {
    return (
      <button
        onClick={() => setIsCollapsed(false)}
        className="fixed right-4 top-20 z-40 bg-[#111111] border border-amber-500/40 text-amber-400 p-2.5 rounded-xl shadow-2xl flex items-center gap-2 hover:bg-zinc-900 transition-all cursor-pointer"
        title="Open Tactical Analysis Panel"
      >
        <Sparkles className="w-4 h-4 text-[#F7B538]" />
        <span className="text-xs font-bold text-zinc-200">Analysis Report</span>
        <ChevronLeft className="w-4 h-4 text-zinc-400" />
      </button>
    );
  }

  return (
    <aside className="w-80 h-[calc(100vh-65px)] bg-[#111111] border-l border-[#222222] p-4 flex flex-col justify-between shrink-0 overflow-y-auto z-30">
      <div className="space-y-4">
        {/* Header Title & Collapse */}
        <div className="flex items-center justify-between pb-2 border-b border-zinc-800/80">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#F7B538]" />
            <h2 className="text-sm font-bold text-zinc-100 tracking-tight">
              Tactical Report
            </h2>
          </div>
          <button
            onClick={() => setIsCollapsed(true)}
            className="text-zinc-500 hover:text-zinc-300 p-1 rounded-md transition-colors"
            title="Minimize Panel"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* API vs Local Rules Toggle */}
        <div className="flex items-center justify-between px-2.5 py-2 rounded-lg bg-zinc-900/80 border border-zinc-800 text-xs">
          <span className="text-zinc-400 font-medium">Analysis Mode</span>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={useLocalRules}
              onChange={(e) => setUseLocalRules(e.target.checked)}
              className="accent-[#F7B538] rounded w-3.5 h-3.5 cursor-pointer"
            />
            <span className="text-[11px] text-zinc-300 font-semibold">
              Local Rules
            </span>
          </label>
        </div>

        {/* Badge Indicator */}
        {aiReport && (
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-[10px] font-semibold">
              {aiReport.isRuleBased ? (
                <>
                  <Cpu className="w-3 h-3 text-amber-400" />
                  <span className="text-amber-300">Rule-based local analysis</span>
                </>
              ) : (
                <>
                  <Bot className="w-3 h-3 text-emerald-400" />
                  <span className="text-emerald-300">AI Positional Analysis (Groq)</span>
                </>
              )}
            </div>

            <button
              onClick={handleCopy}
              className="p-1.5 rounded-md bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 text-xs flex items-center gap-1 transition-all cursor-pointer"
              title="Copy report text"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-[10px] text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-zinc-400" />
                  <span className="text-[10px]">Copy</span>
                </>
              )}
            </button>
          </div>
        )}

        {/* Loading Skeleton */}
        {isAnalyzing && (
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-2 text-xs text-amber-400 animate-pulse">
              <Sparkles className="w-4 h-4 animate-spin" />
              <span>Analyzing positional structure...</span>
            </div>
            <div className="h-16 bg-zinc-900 rounded-lg animate-pulse border border-zinc-800/50" />
            <div className="h-16 bg-zinc-900 rounded-lg animate-pulse border border-zinc-800/50" />
            <div className="h-16 bg-zinc-900 rounded-lg animate-pulse border border-zinc-800/50" />
          </div>
        )}

        {/* Error State */}
        {!isAnalyzing && analysisError && (
          <div className="p-3 rounded-xl bg-red-950/40 border border-red-800/60 text-xs space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-semibold">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Analysis Notice</span>
            </div>
            <p className="text-red-300/80 text-[11px]">{analysisError}</p>
          </div>
        )}

        {/* Empty Placeholder */}
        {!isAnalyzing && !analysisError && !aiReport && (
          <div className="text-center py-10 px-4 space-y-3 border border-dashed border-zinc-800/80 rounded-xl bg-zinc-950/50">
            <Sparkles className="w-8 h-8 text-zinc-600 mx-auto opacity-40" />
            <p className="text-xs text-zinc-400 leading-relaxed">
              Run <strong className="text-[#F7B538]">Analyze with AI</strong> to receive strengths, weaknesses, and recommendations.
            </p>
          </div>
        )}

        {/* Report Content */}
        {!isAnalyzing && aiReport && (
          <div className="space-y-4 pt-1">
            {/* Strengths */}
            <div className="space-y-1.5">
              <h3 className="text-[11px] font-bold tracking-wider text-emerald-400 uppercase">
                Strengths
              </h3>
              <ul className="space-y-1">
                {aiReport.strengths.map((item, idx) => (
                  <li
                    key={idx}
                    className="text-xs text-zinc-300 bg-emerald-950/20 border border-emerald-900/40 p-2.5 rounded-lg leading-relaxed"
                  >
                    • {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Weaknesses */}
            <div className="space-y-1.5">
              <h3 className="text-[11px] font-bold tracking-wider text-amber-400 uppercase">
                Weaknesses
              </h3>
              <ul className="space-y-1">
                {aiReport.weaknesses.map((item, idx) => (
                  <li
                    key={idx}
                    className="text-xs text-zinc-300 bg-amber-950/20 border border-amber-900/40 p-2.5 rounded-lg leading-relaxed"
                  >
                    • {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Recommendations */}
            <div className="space-y-1.5">
              <h3 className="text-[11px] font-bold tracking-wider text-sky-400 uppercase">
                Recommendations
              </h3>
              <ul className="space-y-1">
                {aiReport.recommendations.map((item, idx) => (
                  <li
                    key={idx}
                    className="text-xs text-zinc-300 bg-sky-950/20 border border-sky-900/40 p-2.5 rounded-lg leading-relaxed font-medium"
                  >
                    • {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>

      <div className="pt-4 border-t border-zinc-900 text-center">
        <span className="text-[10px] text-zinc-600">
          La Masia Positional Play Model
        </span>
      </div>
    </aside>
  );
}
