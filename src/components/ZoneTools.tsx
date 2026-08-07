"use client";

import React from "react";
import { BoxSelect, Trash2 } from "lucide-react";
import { EditorTool } from "@/types/TacticalElements";
import { useTacticalStore } from "@/store/tacticalStore";

const ZONE_COLORS = [
  { name: "Yellow", value: "#FACC15" },
  { name: "Red", value: "#EF4444" },
  { name: "Blue", value: "#3B82F6" },
  { name: "Green", value: "#22C55E" },
];

interface ZoneToolsProps {
  activeTool: EditorTool;
  selectedColor: string;
  zoneLabel: string;
  onToolChange: (tool: EditorTool) => void;
  onColorChange: (color: string) => void;
  onLabelChange: (label: string) => void;
  onClearZones: () => void;
}

export default function ZoneTools({
  activeTool,
  selectedColor,
  zoneLabel,
  onToolChange,
  onColorChange,
  onLabelChange,
  onClearZones,
}: ZoneToolsProps) {
  const { zones } = useTacticalStore();

  return (
    <div className="w-[140px] flex flex-col space-y-2 pt-2 border-t border-zinc-900">
      <span className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase px-1">
        Tactical Zones
      </span>

      <div className="flex flex-col space-y-1.5">
        {/* Draw Zone Tool Button */}
        <button
          onClick={() => onToolChange("zone")}
          title="Draw Tactical Zone (Z)"
          className={`w-full py-1.5 px-2.5 rounded-lg text-xs font-semibold flex items-center justify-start gap-2 transition-all cursor-pointer ${
            activeTool === "zone"
              ? "bg-[#F7B538] text-zinc-950 font-bold shadow-md shadow-amber-500/20"
              : "bg-[#1a1a1a] text-zinc-300 hover:bg-zinc-800"
          }`}
        >
          <BoxSelect className="w-3.5 h-3.5 shrink-0 text-amber-400" />
          <span>Draw Zone</span>
        </button>

        {/* Zone Label Input */}
        <div className="flex flex-col space-y-1">
          <label htmlFor="zone-label-input" className="text-[10px] text-zinc-400 font-medium px-1">
            Zone Label
          </label>
          <input
            id="zone-label-input"
            type="text"
            placeholder="e.g. Half-Space"
            value={zoneLabel}
            onChange={(e) => onLabelChange(e.target.value)}
            className="w-full px-2 py-1 rounded bg-[#09090b] border border-zinc-800 text-xs text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-[#F7B538]"
          />
        </div>

        {/* Color Palette Selector */}
        <div className="flex flex-col space-y-1">
          <span className="text-[10px] text-zinc-400 font-medium px-1">Color</span>
          <div className="flex items-center gap-1.5 px-1">
            {ZONE_COLORS.map((c) => (
              <button
                key={c.value}
                onClick={() => onColorChange(c.value)}
                title={c.name}
                className={`w-4 h-4 rounded-full transition-transform cursor-pointer ${
                  selectedColor === c.value
                    ? "scale-125 ring-2 ring-white ring-offset-1 ring-offset-zinc-900"
                    : "opacity-70 hover:opacity-100"
                }`}
                style={{ backgroundColor: c.value }}
              />
            ))}
          </div>
        </div>

        {/* Clear Zones Button */}
        <button
          onClick={onClearZones}
          title="Clear all tactical zones"
          className="w-full py-1.5 px-2.5 rounded-lg text-xs font-semibold flex items-center justify-start gap-2 bg-[#1a1a1a] text-zinc-400 hover:bg-red-950/40 hover:text-red-300 transition-all cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5 shrink-0 text-zinc-500" />
          <span>Clear Zones</span>
        </button>
      </div>

      {/* Helper Text */}
      {zones.length === 0 && (
        <span className="text-[10px] text-zinc-500 px-1 leading-tight italic">
          Press Z, then drag an area to highlight space.
        </span>
      )}
    </div>
  );
}
