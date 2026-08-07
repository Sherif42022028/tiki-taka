"use client";

import React from "react";
import { FORMATIONS } from "@/data/formations";

interface FormationSelectorProps {
  currentFormation: string;
  onFormationChange: (formationName: string) => void;
}

export default function FormationSelector({
  currentFormation,
  onFormationChange,
}: FormationSelectorProps) {
  return (
    <div className="w-[140px] flex flex-col space-y-2">
      <span className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase px-1">
        Formation
      </span>
      <div className="flex flex-col space-y-1.5">
        {FORMATIONS.map((preset) => {
          const isActive = currentFormation === preset.name;
          return (
            <button
              key={preset.name}
              onClick={() => onFormationChange(preset.name)}
              className={`w-full py-2 px-3 rounded-lg text-xs font-semibold text-center transition-all duration-200 cursor-pointer ${
                isActive
                  ? "bg-[#F7B538] text-zinc-950 shadow-md shadow-amber-500/20 font-bold"
                  : "bg-[#1a1a1a] text-zinc-200 border border-zinc-800/80 hover:bg-zinc-800/80 hover:text-white"
              }`}
            >
              {preset.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
