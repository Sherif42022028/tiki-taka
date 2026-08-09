"use client";

import React from "react";
import Crest from "./Crest";

interface WordmarkProps {
  size?: "sm" | "md" | "lg";
  showCrest?: boolean;
  className?: string;
}

export default function Wordmark({
  size = "md",
  showCrest = false,
  className = "",
}: WordmarkProps) {
  const sizeClasses = {
    sm: "text-base tracking-tight",
    md: "text-xl tracking-tight",
    lg: "text-3xl sm:text-5xl tracking-tight",
  };

  const crestSizes = {
    sm: 24,
    md: 32,
    lg: 56,
  };

  return (
    <div className={`inline-flex items-center gap-2.5 font-black ${className}`}>
      {showCrest && <Crest size={crestSizes[size]} animated />}
      <div className={`flex items-baseline ${sizeClasses[size]}`}>
        <span className="bg-gradient-to-r from-[#A50044] via-[#7A0030] to-[#004D98] bg-clip-text text-transparent font-black">
          TikiTaka
        </span>
        <span className="text-[#EDBB00] font-light ml-1 drop-shadow-[0_0_8px_rgba(237,187,0,0.3)]">
          Lab
        </span>
      </div>
    </div>
  );
}
