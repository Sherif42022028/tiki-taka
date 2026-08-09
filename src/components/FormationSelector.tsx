"use client";

import React from "react";
import { FORMATIONS } from "@/data/formations";

interface FormationSelectorProps {
  currentFormation: string;
  onFormationChange: (name: string) => void;
}

export default function FormationSelector({
  currentFormation,
  onFormationChange,
}: FormationSelectorProps) {
  const activeFormationObj = FORMATIONS.find((f) => f.name === currentFormation);

  return (
    <div className="w-[140px] flex flex-col space-y-1.5">
      <label htmlFor="formation-select" className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase px-1">
        Formation
      </label>

      {/* Grid of Quick Buttons for Formations */}
      <div className="grid grid-cols-3 gap-1">
        {FORMATIONS.map((f) => {
          const isSelected = f.name === currentFormation;
          return (
            <button
              key={f.name}
              onClick={() => onFormationChange(f.name)}
              className={`py-1 px-1.5 rounded-md text-[11px] font-bold font-mono transition-all cursor-pointer ${
                isSelected
                  ? "bg-blaugrana text-white border-2 border-[#EDBB00] shadow-md shadow-amber-500/20 scale-95"
                  : "bg-[#1e293b] text-zinc-300 hover:bg-zinc-800 hover:text-white border border-zinc-800"
              }`}
              title={f.description}
            >
              {f.name}
            </button>
          );
        })}
      </div>

      {/* Active Formation Description */}
      {activeFormationObj && (
        <span className="text-[9px] text-zinc-400 px-1 leading-tight italic">
          {activeFormationObj.description}
        </span>
      )}
    </div>
  );
}
