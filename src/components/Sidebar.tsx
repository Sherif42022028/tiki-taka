"use client";

import React, { useState } from "react";
import FormationSelector from "./FormationSelector";
import DrawingTools from "./DrawingTools";
import ZoneTools from "./ZoneTools";
import ExportTools from "./ExportTools";
import { useTacticalStore } from "@/store/tacticalStore";
import { useToastStore } from "@/store/toastStore";
import { analyzeTacticsLocally } from "@/lib/tacticalFallback";
import { Sparkles, RotateCcw, Save, Check, UserCheck, Undo2, Redo2 } from "lucide-react";

export default function Sidebar() {
  const {
    selectedFormationId,
    setFormation,
    players,
    zones,
    activeTool,
    setTool,
    clearLines,
    selectedZoneColor,
    zoneLabel,
    setZoneColor,
    setZoneLabel,
    clearZones,
    resetFormation,
    saveSnapshot,
    setAiReport,
    isAnalyzing,
    setIsAnalyzing,
    useLocalRules,
    setAnalysisError,
    undo,
    redo,
    canUndo,
    canRedo,
  } = useTacticalStore();

  const { addToast } = useToastStore();
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveSnapshot = () => {
    saveSnapshot();
    setSavedSuccess(true);
    addToast("Tactic snapshot saved!", "success");
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  const handleUndo = () => {
    if (canUndo()) {
      undo();
      addToast("Undo action", "info", 1500);
    }
  };

  const handleRedo = () => {
    if (canRedo()) {
      redo();
      addToast("Redo action", "info", 1500);
    }
  };

  const handleAnalyzeWithAI = async () => {
    setIsAnalyzing(true);
    setAnalysisError(null);

    // If local rules toggle is checked, skip API
    if (useLocalRules) {
      setTimeout(() => {
        const localReport = analyzeTacticsLocally(players, zones);
        setAiReport(localReport);
        setIsAnalyzing(false);
        addToast("Local rule-based analysis generated", "success");
      }, 400);
      return;
    }

    try {
      const payload = {
        formationId: selectedFormationId,
        players: players.map((p) => ({
          id: p.id,
          number: p.number,
          name: p.name,
          x: p.x,
          y: p.y,
        })),
        zones: zones.map((z) => ({
          label: z.label,
          x: z.x,
          y: z.y,
          width: z.width,
          height: z.height,
          color: z.color,
        })),
      };

      const res = await fetch("/api/analyze-tactics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || data.useFallback) {
        console.warn("API route returned error/fallback. Running local rule engine.");
        const fallbackReport = analyzeTacticsLocally(players, zones);
        setAiReport(fallbackReport);
        if (data.error) {
          setAnalysisError(`API Notice: ${data.error}`);
          addToast(`AI API Notice: ${data.error} (Using local rules)`, "warning", 4000);
        }
      } else {
        setAiReport(data);
        addToast("AI Positional analysis generated!", "success");
      }
    } catch (err: unknown) {
      console.error("AI Analysis fetch error:", err);
      const fallbackReport = analyzeTacticsLocally(players, zones);
      setAiReport(fallbackReport);
      setAnalysisError("Network timeout - using local rule-based analysis");
      addToast("Network timeout - using local rule engine", "warning", 4000);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <aside className="w-[200px] h-[calc(100vh-65px)] bg-[#111827] border-r border-[#1e293b] p-2.5 flex flex-col justify-between shrink-0 overflow-y-auto">
      <div className="space-y-4">
        {/* Analyze with AI Main Action Button with Blaugrana Glow */}
        <button
          onClick={handleAnalyzeWithAI}
          disabled={isAnalyzing}
          className="w-full py-2.5 px-3 rounded-xl btn-blaugrana-glow text-white font-extrabold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50 border border-[#EDBB00]/40"
        >
          <Sparkles className={`w-4 h-4 text-[#EDBB00] ${isAnalyzing ? "animate-spin" : ""}`} />
          <span className="text-[#EDBB00] tracking-wide">{isAnalyzing ? "Analyzing..." : "Analyze with AI"}</span>
        </button>

        {/* Formation & Reset/Save Controls */}
        <div className="space-y-2">
          <FormationSelector
            currentFormation={selectedFormationId}
            onFormationChange={setFormation}
          />
          <div className="flex items-center gap-1.5 pt-1">
            <button
              onClick={resetFormation}
              title="Reset player positions to default formation"
              className="flex-1 py-1.5 px-2 rounded-md bg-[#0F172A] hover:bg-[#1E293B] border border-zinc-800 text-[11px] text-zinc-300 flex items-center justify-center gap-1 transition-all cursor-pointer"
            >
              <RotateCcw className="w-3 h-3 text-zinc-400" />
              <span>Reset</span>
            </button>
            <button
              onClick={handleSaveSnapshot}
              title="Save current tactic snapshot"
              className="flex-1 py-1.5 px-2 rounded-md bg-[#0F172A] hover:bg-[#1E293B] border border-zinc-800 text-[11px] text-zinc-300 flex items-center justify-center gap-1 transition-all cursor-pointer"
            >
              {savedSuccess ? (
                <>
                  <Check className="w-3 h-3 text-emerald-400" />
                  <span className="text-emerald-400">Saved</span>
                </>
              ) : (
                <>
                  <Save className="w-3 h-3 text-zinc-400" />
                  <span>Save</span>
                </>
              )}
            </button>
          </div>

          {/* Undo / Redo Buttons */}
          <div className="flex items-center gap-1.5 pt-0.5">
            <button
              onClick={handleUndo}
              disabled={!canUndo()}
              aria-label="Undo action"
              title="Undo action (Ctrl+Z)"
              className="flex-1 py-1 px-2 rounded-md bg-[#0F172A] hover:bg-[#1E293B] border border-zinc-800 text-[11px] text-zinc-300 flex items-center justify-center gap-1 transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <Undo2 className="w-3 h-3 text-zinc-400" />
              <span>Undo</span>
            </button>
            <button
              onClick={handleRedo}
              disabled={!canRedo()}
              aria-label="Redo action"
              title="Redo action (Ctrl+Shift+Z)"
              className="flex-1 py-1 px-2 rounded-md bg-[#0F172A] hover:bg-[#1E293B] border border-zinc-800 text-[11px] text-zinc-300 flex items-center justify-center gap-1 transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <Redo2 className="w-3 h-3 text-zinc-400" />
              <span>Redo</span>
            </button>
          </div>
        </div>

        {/* Signature Blaugrana Gradient Divider */}
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#A50044] to-[#004D98] my-3 opacity-60" />

        {/* Drawing & Zone Toolbars */}
        <DrawingTools
          activeTool={activeTool}
          onToolChange={setTool}
          onClearArrows={clearLines}
        />

        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#004D98] to-[#A50044] my-3 opacity-60" />

        <ZoneTools
          activeTool={activeTool}
          selectedColor={selectedZoneColor}
          zoneLabel={zoneLabel}
          onToolChange={setTool}
          onColorChange={setZoneColor}
          onLabelChange={setZoneLabel}
          onClearZones={clearZones}
        />

        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#A50044] to-[#EDBB00] my-3 opacity-60" />

        {/* Export & Save Toolbar */}
        <ExportTools />

        {/* Live Player Coordinates List */}
        <div className="pt-2 border-t border-zinc-900 space-y-1.5">
          <div className="flex items-center justify-between px-1">
            <span className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase">
              Player Positions
            </span>
            <UserCheck className="w-3 h-3 text-zinc-500" />
          </div>
          <div className="max-h-36 overflow-y-auto space-y-1 pr-1 border border-zinc-800/80 rounded-lg p-1.5 bg-[#09090b]">
            {players.map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between text-[10px] px-1.5 py-1 rounded bg-[#18181b] text-zinc-300 font-mono"
              >
                <div className="flex items-center gap-1.5 truncate">
                  <span className="w-3.5 h-3.5 rounded-full bg-[#A50044] text-white flex items-center justify-center text-[9px] font-bold shrink-0 border border-[#EDBB00]">
                    {p.number}
                  </span>
                  <span className="truncate text-zinc-200">{p.name}</span>
                </div>
                <span className="text-zinc-400 text-[9px] shrink-0 font-sans">
                  ({p.x.toFixed(2)}, {p.y.toFixed(2)})
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Wordmark */}
      <div className="py-2 mt-4 border-t border-zinc-900 text-center shrink-0">
        <span className="text-[10px] font-bold tracking-widest text-[#EDBB00] uppercase opacity-70">
          La Masia Engine
        </span>
      </div>
    </aside>
  );
}
