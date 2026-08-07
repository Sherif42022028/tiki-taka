"use client";

import React, { useState } from "react";
import {
  Play,
  Pause,
  RotateCcw,
  Camera,
  Download,
  Trash2,
  HelpCircle,
} from "lucide-react";
import { useTacticalStore } from "@/store/tacticalStore";
import { useToastStore } from "@/store/toastStore";

export default function PhasePanel() {
  const {
    buildUpPhase,
    finalThirdPhase,
    isPlaying,
    playbackProgress,
    playbackSpeed,
    captureBuildUpPhase,
    captureFinalThirdPhase,
    clearBuildUpPhase,
    clearFinalThirdPhase,
    loadBuildUpPhaseToLive,
    loadFinalThirdPhaseToLive,
    setPlaying,
    setPlaybackProgress,
    setPlaybackSpeed,
    setTool,
  } = useTacticalStore();

  const { addToast } = useToastStore();

  const [confirmClearBuildUp, setConfirmClearBuildUp] = useState(false);
  const [confirmClearFinalThird, setConfirmClearFinalThird] = useState(false);

  const hasBothPhases = Boolean(buildUpPhase && finalThirdPhase);

  const handleCaptureBuildUp = () => {
    captureBuildUpPhase();
    addToast("Build-up phase captured!", "success");
  };

  const handleCaptureFinalThird = () => {
    captureFinalThirdPhase();
    addToast("Final Third phase captured!", "success");
  };

  const handlePlayToggle = () => {
    if (!hasBothPhases) return;
    if (!isPlaying) {
      setTool("select");
      if (playbackProgress >= 1) {
        setPlaybackProgress(0);
      }
      setPlaying(true);
    } else {
      setPlaying(false);
    }
  };

  const handleScrubberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!hasBothPhases) return;
    if (isPlaying) setPlaying(false);
    setPlaybackProgress(parseFloat(e.target.value));
  };

  const handleResetProgress = () => {
    if (isPlaying) setPlaying(false);
    setPlaybackProgress(0);
  };

  return (
    <div className="w-full max-w-[900px] flex flex-col space-y-2">
      {/* Control Strip Container */}
      <div className="w-full bg-[#111111] border border-[#222222] rounded-2xl p-3 flex flex-wrap items-center justify-between gap-4 shadow-xl">
        {/* 1. Build-up Phase Card */}
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-zinc-900/90 border border-zinc-800 shrink-0">
          <div className="flex flex-col space-y-1">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-bold text-zinc-200">Build-up</span>
              <span
                className={`text-[9px] px-1.5 py-0.5 rounded font-semibold uppercase ${
                  buildUpPhase
                    ? "bg-[#F7B538] text-zinc-950 font-bold"
                    : "bg-zinc-800 text-zinc-500"
                }`}
              >
                {buildUpPhase ? "Captured" : "Empty"}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={handleCaptureBuildUp}
                title="Capture live board state into Build-up phase"
                className="py-1 px-2 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-[10px] font-medium flex items-center gap-1 cursor-pointer transition-all"
              >
                <Camera className="w-3 h-3 text-[#F7B538]" />
                <span>Capture</span>
              </button>

              {buildUpPhase && (
                <>
                  <button
                    onClick={loadBuildUpPhaseToLive}
                    title="Load Build-up snapshot to live board"
                    className="py-1 px-2 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-[10px] font-medium flex items-center gap-1 cursor-pointer transition-all"
                  >
                    <Download className="w-3 h-3 text-sky-400" />
                    <span>Load</span>
                  </button>

                  <button
                    onClick={() => {
                      if (confirmClearBuildUp) {
                        clearBuildUpPhase();
                        setConfirmClearBuildUp(false);
                      } else {
                        setConfirmClearBuildUp(true);
                        setTimeout(() => setConfirmClearBuildUp(false), 3000);
                      }
                    }}
                    title="Clear Build-up snapshot"
                    className="p-1 rounded bg-zinc-800 hover:bg-red-950/50 text-zinc-400 hover:text-red-400 text-[10px] cursor-pointer transition-all"
                  >
                    {confirmClearBuildUp ? (
                      <span className="text-red-400 font-bold text-[9px]">Confirm</span>
                    ) : (
                      <Trash2 className="w-3 h-3" />
                    )}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* 2. Timeline Scrubber (Center) */}
        <div className="flex-1 min-w-[220px] flex flex-col space-y-1.5 px-2">
          <div className="flex items-center justify-between text-[10px] font-bold text-zinc-400">
            <span className={playbackProgress === 0 ? "text-[#F7B538]" : ""}>
              Build-up (0%)
            </span>
            <span className="font-mono text-zinc-500">
              {(playbackProgress * 100).toFixed(0)}%
            </span>
            <span className={playbackProgress === 1 ? "text-[#F7B538]" : ""}>
              Final Third (100%)
            </span>
          </div>

          <input
            type="range"
            min={0}
            max={1}
            step={0.005}
            value={playbackProgress}
            onChange={handleScrubberChange}
            disabled={!hasBothPhases}
            className="w-full accent-[#F7B538] bg-zinc-800 h-2 rounded-lg cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
          />
        </div>

        {/* 3. Final Third Phase Card */}
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-zinc-900/90 border border-zinc-800 shrink-0">
          <div className="flex flex-col space-y-1">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-bold text-zinc-200">Final Third</span>
              <span
                className={`text-[9px] px-1.5 py-0.5 rounded font-semibold uppercase ${
                  finalThirdPhase
                    ? "bg-[#F7B538] text-zinc-950 font-bold"
                    : "bg-zinc-800 text-zinc-500"
                }`}
              >
                {finalThirdPhase ? "Captured" : "Empty"}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={handleCaptureFinalThird}
                title="Capture live board state into Final Third phase"
                className="py-1 px-2 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-[10px] font-medium flex items-center gap-1 cursor-pointer transition-all"
              >
                <Camera className="w-3 h-3 text-[#F7B538]" />
                <span>Capture</span>
              </button>

              {finalThirdPhase && (
                <>
                  <button
                    onClick={loadFinalThirdPhaseToLive}
                    title="Load Final Third snapshot to live board"
                    className="py-1 px-2 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-[10px] font-medium flex items-center gap-1 cursor-pointer transition-all"
                  >
                    <Download className="w-3 h-3 text-sky-400" />
                    <span>Load</span>
                  </button>

                  <button
                    onClick={() => {
                      if (confirmClearFinalThird) {
                        clearFinalThirdPhase();
                        setConfirmClearFinalThird(false);
                      } else {
                        setConfirmClearFinalThird(true);
                        setTimeout(() => setConfirmClearFinalThird(false), 3000);
                      }
                    }}
                    title="Clear Final Third snapshot"
                    className="p-1 rounded bg-zinc-800 hover:bg-red-950/50 text-zinc-400 hover:text-red-400 text-[10px] cursor-pointer transition-all"
                  >
                    {confirmClearFinalThird ? (
                      <span className="text-red-400 font-bold text-[9px]">Confirm</span>
                    ) : (
                      <Trash2 className="w-3 h-3" />
                    )}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* 4. Controls (Right) */}
        <div className="flex items-center gap-2 shrink-0 border-l border-zinc-800 pl-3">
          {/* Play/Pause Button */}
          <button
            onClick={handlePlayToggle}
            disabled={!hasBothPhases}
            title={!hasBothPhases ? "Capture both phases first" : isPlaying ? "Pause" : "Play Animation"}
            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all cursor-pointer ${
              !hasBothPhases
                ? "bg-zinc-800 text-zinc-600 cursor-not-allowed opacity-50"
                : isPlaying
                ? "bg-[#F7B538] text-zinc-950 shadow-lg shadow-amber-500/20"
                : "bg-zinc-800 hover:bg-zinc-700 text-zinc-200"
            }`}
          >
            {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
          </button>

          {/* Speed Selector */}
          <div className="flex items-center p-0.5 rounded-lg bg-zinc-900 border border-zinc-800 text-[10px]">
            {([0.5, 1, 2] as const).map((spd) => (
              <button
                key={spd}
                onClick={() => setPlaybackSpeed(spd)}
                className={`px-1.5 py-1 rounded font-mono font-semibold cursor-pointer transition-all ${
                  playbackSpeed === spd
                    ? "bg-[#F7B538] text-zinc-950 font-bold"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {spd}x
              </button>
            ))}
          </div>

          {/* Reset Progress Button */}
          <button
            onClick={handleResetProgress}
            title="Reset progress to 0%"
            className="p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-zinc-200 cursor-pointer transition-all"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Helper Text */}
      <div className="flex items-center justify-center gap-1.5 text-[11px] text-zinc-500">
        <HelpCircle className="w-3.5 h-3.5 text-zinc-500" />
        <span>
          {!hasBothPhases
            ? "Capture Build-up and Final Third to enable playback."
            : "Position your team → Capture Build-up → Reposition for Final Third → Capture → Press Play"}
        </span>
      </div>
    </div>
  );
}
