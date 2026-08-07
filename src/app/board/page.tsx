"use client";

import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Sidebar from "@/components/Sidebar";
import ReportPanel from "@/components/ReportPanel";
import PhasePanel from "@/components/PhasePanel";
import ErrorBoundary from "@/components/ErrorBoundary";
import ToastProvider from "@/components/ToastProvider";
import { useTacticalStore } from "@/store/tacticalStore";
import { useToastStore } from "@/store/toastStore";
import { useKeyframePlayback } from "@/hooks/useKeyframePlayback";
import { TacticalLine, TacticalZone } from "@/types/TacticalElements";
import { parseAndValidateJSON } from "@/lib/importFromJSON";
import { RotateCcw, X, Check, HelpCircle, Smartphone, ArrowRight } from "lucide-react";

const PitchCanvas = dynamic(() => import("@/components/PitchCanvas"), {
  ssr: false,
  loading: () => (
    <div className="w-[900px] h-[600px] bg-[#2D5016] rounded-xl flex items-center justify-center border border-zinc-800">
      <span className="text-zinc-300 text-sm font-medium">Loading Tactical Canvas...</span>
    </div>
  ),
});

export default function BoardPage() {
  const {
    selectedFormationId,
    players,
    lines,
    zones,
    activeTool,
    selectedZoneColor,
    zoneLabel,
    buildUpPhase,
    finalThirdPhase,
    aiReport,
    updatePlayerPosition,
    setTool,
    addLine,
    addZone,
    isPlaying,
    setPlaying,
    playbackProgress,
    setFormation,
    undo,
    redo,
    canUndo,
    canRedo,
    pushHistory,
  } = useTacticalStore();

  const { addToast } = useToastStore();
  const { interpolatedPlayers, activeZones } = useKeyframePlayback();

  // Modal & Help state
  const [showHelpModal, setShowHelpModal] = useState(false);

  // Mobile Guard state
  const [showMobileGuard, setShowMobileGuard] = useState(false);

  // Session Recovery State
  const [autosaveData, setAutosaveData] = useState<string | null>(null);
  const [showRecoveryBanner, setShowRecoveryBanner] = useState(false);

  // Arrow drawing preview state
  const [drawingStart, setDrawingStart] = useState<{ x: number; y: number } | null>(null);
  const [drawingCurrent, setDrawingCurrent] = useState<{ x: number; y: number } | null>(null);

  // Zone drawing preview state
  const [zoneStart, setZoneStart] = useState<{ x: number; y: number } | null>(null);
  const [zoneCurrent, setZoneCurrent] = useState<{ x: number; y: number } | null>(null);

  // Mobile Guard Check (< 768px)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const isMobile = window.innerWidth < 768;
    const hasDismissed = sessionStorage.getItem("tikitaka_dismissed_mobile_guard");
    if (isMobile && !hasDismissed) {
      setShowMobileGuard(true);
    }
  }, []);

  const handleDismissMobileGuard = () => {
    setShowMobileGuard(false);
    if (typeof window !== "undefined") {
      sessionStorage.setItem("tikitaka_dismissed_mobile_guard", "true");
    }
  };

  // Check for auto-saved session on load
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const saved = localStorage.getItem("tikitaka_autosave");
      if (saved) {
        setAutosaveData(saved);
        setShowRecoveryBanner(true);
      }
    } catch (err) {
      console.error("Failed to read autosave:", err);
    }
  }, []);

  // Debounced Auto-Save to localStorage
  const isFirstRender = useRef(true);
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const timer = setTimeout(() => {
      try {
        const payload = {
          selectedFormationId,
          players,
          lines,
          zones,
          buildUpPhase,
          finalThirdPhase,
          aiReport,
        };
        localStorage.setItem("tikitaka_autosave", JSON.stringify(payload));
      } catch (err) {
        console.error("Auto-save failed:", err);
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [selectedFormationId, players, lines, zones, buildUpPhase, finalThirdPhase, aiReport]);

  const handleRecoverSession = () => {
    if (!autosaveData) return;
    const result = parseAndValidateJSON(autosaveData);
    if (result.success && result.data) {
      pushHistory();
      setFormation(result.data.selectedFormationId);
      useTacticalStore.setState({
        players: result.data.players,
        lines: result.data.lines,
        zones: result.data.zones,
        buildUpPhase: result.data.buildUpPhase,
        finalThirdPhase: result.data.finalThirdPhase,
        aiReport: result.data.aiReport,
      });
      addToast("Previous tactical session recovered!", "success");
    }
    setShowRecoveryBanner(false);
  };

  const handleDismissRecovery = () => {
    setShowRecoveryBanner(false);
    try {
      localStorage.removeItem("tikitaka_autosave");
      addToast("Session recovery dismissed", "info");
    } catch (err) {
      console.error("Failed to remove autosave:", err);
    }
  };

  // Keyboard Shortcuts Listener (D, Z, Space, Esc, Ctrl+Z, Ctrl+Y, Ctrl+Shift+Z)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const targetElement = e.target as HTMLElement;
      const targetTag = targetElement?.tagName;
      const isEditable =
        targetElement?.isContentEditable || ["INPUT", "TEXTAREA"].includes(targetTag);

      if (isEditable) return;

      const isCmdOrCtrl = e.metaKey || e.ctrlKey;

      // Undo: Ctrl+Z / Cmd+Z (without Shift)
      if (isCmdOrCtrl && (e.key === "z" || e.key === "Z") && !e.shiftKey) {
        e.preventDefault();
        if (canUndo()) {
          undo();
          addToast("Undo action", "info", 1500);
        }
        return;
      }

      // Redo: Ctrl+Shift+Z / Cmd+Shift+Z or Ctrl+Y / Cmd+Y
      if (
        (isCmdOrCtrl && (e.key === "z" || e.key === "Z") && e.shiftKey) ||
        (isCmdOrCtrl && (e.key === "y" || e.key === "Y"))
      ) {
        e.preventDefault();
        if (canRedo()) {
          redo();
          addToast("Redo action", "info", 1500);
        }
        return;
      }

      if (e.key === "d" || e.key === "D") {
        setTool(activeTool === "arrow" ? "select" : "arrow");
        resetPreviews();
      } else if (e.key === "z" || e.key === "Z") {
        setTool(activeTool === "zone" ? "select" : "zone");
        resetPreviews();
      } else if (e.code === "Space") {
        e.preventDefault();
        const canPlay = Boolean(buildUpPhase && finalThirdPhase);
        if (canPlay) {
          setTool("select");
          setPlaying(!isPlaying);
        }
      } else if (e.key === "Escape") {
        if (showHelpModal) {
          setShowHelpModal(false);
        } else if (drawingStart || zoneStart) {
          resetPreviews();
        } else {
          setTool("select");
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    activeTool,
    drawingStart,
    zoneStart,
    setTool,
    buildUpPhase,
    finalThirdPhase,
    isPlaying,
    setPlaying,
    showHelpModal,
    undo,
    redo,
    canUndo,
    canRedo,
    addToast,
  ]);

  const resetPreviews = () => {
    setDrawingStart(null);
    setDrawingCurrent(null);
    setZoneStart(null);
    setZoneCurrent(null);
  };

  // Player Drag End Handler (pushes history before updating)
  const handlePlayerMove = (id: string, x: number, y: number) => {
    pushHistory();
    updatePlayerPosition(id, x, y);
  };

  // Stage Mouse Handlers for Arrow & Zone Drawing
  const handleStageMouseDown = (normX: number, normY: number) => {
    if (activeTool === "zone") {
      setZoneStart({ x: normX, y: normY });
      setZoneCurrent({ x: normX, y: normY });
    }
  };

  const handleStageMouseMove = (normX: number, normY: number) => {
    if (activeTool === "arrow" && drawingStart) {
      setDrawingCurrent({ x: normX, y: normY });
    } else if (activeTool === "zone" && zoneStart) {
      setZoneCurrent({ x: normX, y: normY });
    }
  };

  const handleStageMouseUp = (normX: number, normY: number) => {
    if (activeTool === "zone" && zoneStart) {
      const minX = Math.max(0, Math.min(1, Math.min(zoneStart.x, normX)));
      const minY = Math.max(0, Math.min(1, Math.min(zoneStart.y, normY)));
      const maxX = Math.max(0, Math.min(1, Math.max(zoneStart.x, normX)));
      const maxY = Math.max(0, Math.min(1, Math.max(zoneStart.y, normY)));

      const w = maxX - minX;
      const h = maxY - minY;

      if (w >= 0.01 && h >= 0.01) {
        const newZone: TacticalZone = {
          id: `zone-${Date.now()}`,
          x: minX,
          y: minY,
          width: w,
          height: h,
          color: selectedZoneColor,
          label: zoneLabel.trim(),
        };
        addZone(newZone);
      }

      setZoneStart(null);
      setZoneCurrent(null);
    }
  };

  const handleStageClick = (normX: number, normY: number) => {
    if (activeTool === "arrow") {
      if (!drawingStart) {
        setDrawingStart({ x: normX, y: normY });
        setDrawingCurrent({ x: normX, y: normY });
      } else {
        const newLine: TacticalLine = {
          id: `line-${Date.now()}`,
          x1: drawingStart.x,
          y1: drawingStart.y,
          x2: normX,
          y2: normY,
          color: "#EF4444",
          type: "arrow",
        };
        addLine(newLine);
        setDrawingStart(null);
        setDrawingCurrent(null);
      }
    }
  };

  const previewLine: TacticalLine | null =
    drawingStart && drawingCurrent
      ? {
          id: "preview",
          x1: drawingStart.x,
          y1: drawingStart.y,
          x2: drawingCurrent.x,
          y2: drawingCurrent.y,
          color: "#EF4444",
          type: "arrow",
        }
      : null;

  const previewZone: TacticalZone | null =
    zoneStart && zoneCurrent
      ? {
          id: "preview",
          x: Math.min(zoneStart.x, zoneCurrent.x),
          y: Math.min(zoneStart.y, zoneCurrent.y),
          width: Math.abs(zoneCurrent.x - zoneStart.x),
          height: Math.abs(zoneCurrent.y - zoneStart.y),
          color: selectedZoneColor,
          label: zoneLabel.trim(),
        }
      : null;

  const isAnimating = isPlaying || playbackProgress > 0;

  return (
    <div className="flex flex-row flex-1 min-h-[calc(100vh-65px)] bg-[#0a0a0a] relative">
      {/* Toast Notification Provider */}
      <ToastProvider />

      {/* Mobile Screen Guard Modal (< 768px) */}
      {showMobileGuard && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-6 text-center">
          <div className="bg-[#111111] border border-amber-500/40 rounded-2xl p-6 max-w-sm w-full space-y-4 shadow-2xl">
            <div className="w-12 h-12 rounded-full bg-amber-500/20 text-[#F7B538] flex items-center justify-center mx-auto">
              <Smartphone className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-zinc-100">
                Desktop / Tablet Recommended
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                TikiTaka-Lab works best on desktop or tablet screens for interactive pitch dragging and drawing tools.
              </p>
            </div>
            <button
              onClick={handleDismissMobileGuard}
              className="w-full py-2.5 px-4 rounded-xl bg-[#F7B538] hover:bg-amber-400 text-zinc-950 font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-amber-500/20"
            >
              <span>Continue anyway</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Left Navigation Sidebar */}
      <ErrorBoundary fallbackTitle="Sidebar Error">
        <Sidebar />
      </ErrorBoundary>

      {/* Top-Right Keyboard Shortcuts Modal Trigger */}
      <button
        onClick={() => setShowHelpModal(true)}
        aria-label="Keyboard Shortcuts"
        title="Keyboard Shortcuts"
        className="fixed top-20 right-20 z-40 p-2 rounded-xl bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-white transition-all shadow-xl cursor-pointer"
      >
        <HelpCircle className="w-5 h-5 text-[#F7B538]" />
      </button>

      {/* Keyboard Shortcuts Modal */}
      {showHelpModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#111111] border border-zinc-800 rounded-2xl p-6 max-w-sm w-full space-y-4 shadow-2xl relative">
            <button
              onClick={() => setShowHelpModal(false)}
              className="absolute top-4 right-4 text-zinc-500 hover:text-zinc-300 p-1 rounded-md"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 border-b border-zinc-800 pb-3">
              <HelpCircle className="w-5 h-5 text-[#F7B538]" />
              <h3 className="text-base font-bold text-zinc-100">
                Keyboard Shortcuts
              </h3>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between p-2 rounded-lg bg-zinc-900 border border-zinc-800">
                <span className="text-zinc-300">Draw Arrow</span>
                <kbd className="px-2 py-0.5 rounded bg-zinc-800 font-mono text-amber-400 font-bold">
                  D
                </kbd>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-zinc-900 border border-zinc-800">
                <span className="text-zinc-300">Draw Zone</span>
                <kbd className="px-2 py-0.5 rounded bg-zinc-800 font-mono text-amber-400 font-bold">
                  Z
                </kbd>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-zinc-900 border border-zinc-800">
                <span className="text-zinc-300">Play / Pause Animation</span>
                <kbd className="px-2 py-0.5 rounded bg-zinc-800 font-mono text-amber-400 font-bold">
                  Space
                </kbd>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-zinc-900 border border-zinc-800">
                <span className="text-zinc-300">Undo Action</span>
                <kbd className="px-2 py-0.5 rounded bg-zinc-800 font-mono text-amber-400 font-bold">
                  Ctrl + Z
                </kbd>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-zinc-900 border border-zinc-800">
                <span className="text-zinc-300">Redo Action</span>
                <kbd className="px-2 py-0.5 rounded bg-zinc-800 font-mono text-amber-400 font-bold">
                  Ctrl + Shift + Z
                </kbd>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-zinc-900 border border-zinc-800">
                <span className="text-zinc-300">Cancel / Select</span>
                <kbd className="px-2 py-0.5 rounded bg-zinc-800 font-mono text-amber-400 font-bold">
                  Esc
                </kbd>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Canvas Workspace & Phase Panel */}
      <main className="flex-1 flex flex-col items-center justify-between p-4 space-y-4 overflow-x-auto">
        {/* Session Recovery Toast Banner */}
        {showRecoveryBanner && (
          <div className="w-full max-w-[900px] bg-zinc-900/90 border border-amber-500/40 rounded-xl px-4 py-2 flex items-center justify-between shadow-xl">
            <div className="flex items-center gap-2 text-xs text-zinc-200">
              <RotateCcw className="w-3.5 h-3.5 text-[#F7B538]" />
              <span>Previous tactical session detected in local storage.</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleRecoverSession}
                className="px-3 py-1 rounded-lg bg-[#F7B538] hover:bg-amber-400 text-zinc-950 text-xs font-bold flex items-center gap-1 cursor-pointer transition-all"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Recover</span>
              </button>
              <button
                onClick={handleDismissRecovery}
                className="p-1 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 cursor-pointer transition-all"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Pitch Canvas Container */}
        <div id="tactical-pitch-container" className="w-full flex justify-center pt-2">
          <ErrorBoundary fallbackTitle="Tactical Pitch Error">
            <PitchCanvas
              width={900}
              height={600}
              players={interpolatedPlayers}
              lines={lines}
              zones={activeZones}
              previewLine={previewLine}
              previewZone={previewZone}
              activeTool={isAnimating ? "select" : activeTool}
              onPlayerMove={handlePlayerMove}
              onStageMouseDown={handleStageMouseDown}
              onStageMouseMove={handleStageMouseMove}
              onStageMouseUp={handleStageMouseUp}
              onStageClick={handleStageClick}
            />
          </ErrorBoundary>
        </div>

        {/* Phase Panel Control Bar */}
        <PhasePanel />
      </main>

      {/* Right AI Tactical Report Panel */}
      <ErrorBoundary fallbackTitle="Report Panel Error">
        <ReportPanel />
      </ErrorBoundary>
    </div>
  );
}
