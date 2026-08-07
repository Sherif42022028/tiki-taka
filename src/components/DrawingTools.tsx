"use client";

import React from "react";
import { Move, ArrowRight, Trash2 } from "lucide-react";
import { EditorTool } from "@/types/TacticalElements";
import { useTacticalStore } from "@/store/tacticalStore";

interface DrawingToolsProps {
  activeTool: EditorTool;
  onToolChange: (tool: EditorTool) => void;
  onClearArrows: () => void;
}

export default function DrawingTools({
  activeTool,
  onToolChange,
  onClearArrows,
}: DrawingToolsProps) {
  const { lines } = useTacticalStore();

  return (
    <div className="w-[140px] flex flex-col space-y-2 pt-2 border-t border-zinc-900">
      <span className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase px-1">
        Drawing Tools
      </span>

      <div className="flex flex-col space-y-1">
        {/* Select Tool Button */}
        <button
          onClick={() => onToolChange("select")}
          title="Select / Move Players"
          className={`w-full py-1.5 px-2.5 rounded-lg text-xs font-semibold flex items-center justify-start gap-2 transition-all cursor-pointer ${
            activeTool === "select"
              ? "bg-[#F7B538] text-zinc-950 font-bold shadow-md shadow-amber-500/20"
              : "bg-[#1a1a1a] text-zinc-300 hover:bg-zinc-800"
          }`}
        >
          <Move className="w-3.5 h-3.5 shrink-0" />
          <span>Select</span>
        </button>

        {/* Draw Arrow Button */}
        <button
          onClick={() => onToolChange("arrow")}
          title="Draw Tactical Movement Arrow (D)"
          className={`w-full py-1.5 px-2.5 rounded-lg text-xs font-semibold flex items-center justify-start gap-2 transition-all cursor-pointer ${
            activeTool === "arrow"
              ? "bg-[#F7B538] text-zinc-950 font-bold shadow-md shadow-amber-500/20"
              : "bg-[#1a1a1a] text-zinc-300 hover:bg-zinc-800"
          }`}
        >
          <ArrowRight className="w-3.5 h-3.5 shrink-0 text-red-400" />
          <span>Draw Arrow</span>
        </button>

        {/* Clear Arrows Button */}
        <button
          onClick={onClearArrows}
          title="Clear all drawn arrows"
          className="w-full py-1.5 px-2.5 rounded-lg text-xs font-semibold flex items-center justify-start gap-2 bg-[#1a1a1a] text-zinc-400 hover:bg-red-950/40 hover:text-red-300 transition-all cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5 shrink-0 text-zinc-500" />
          <span>Clear Arrows</span>
        </button>
      </div>

      {/* Helper Text */}
      {lines.length === 0 && (
        <span className="text-[10px] text-zinc-500 px-1 leading-tight italic">
          Press D, then click two points on the pitch.
        </span>
      )}
    </div>
  );
}
