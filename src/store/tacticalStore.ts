import { create } from "zustand";
import { Player } from "@/types/Player";
import { TacticalLine, TacticalZone, EditorTool } from "@/types/TacticalElements";
import { FORMATION_MAP } from "@/data/formations";

export interface TacticalReport {
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
  isRuleBased?: boolean;
}

export interface PhaseSnapshot {
  players: Player[];
  zones: TacticalZone[];
}

export interface HistorySnapshot {
  selectedFormationId: string;
  players: Player[];
  lines: TacticalLine[];
  zones: TacticalZone[];
  buildUpPhase: PhaseSnapshot | null;
  finalThirdPhase: PhaseSnapshot | null;
}

interface TacticalState {
  selectedFormationId: string;
  players: Player[];
  lines: TacticalLine[];
  zones: TacticalZone[];
  activeTool: EditorTool;
  selectedZoneColor: string;
  zoneLabel: string;
  savedSnapshot: {
    players: Player[];
    lines: TacticalLine[];
    zones: TacticalZone[];
  } | null;
  aiReport: TacticalReport | null;
  isAnalyzing: boolean;
  useLocalRules: boolean;
  analysisError: string | null;

  // Phase Animation State
  buildUpPhase: PhaseSnapshot | null;
  finalThirdPhase: PhaseSnapshot | null;
  isPlaying: boolean;
  playbackProgress: number; // 0 to 1
  playbackSpeed: 0.5 | 1 | 2;
  activePhase: "buildUp" | "finalThird" | "live";

  // Undo / Redo History State
  past: HistorySnapshot[];
  future: HistorySnapshot[];

  // Actions
  setFormation: (name: string) => void;
  updatePlayerPosition: (id: string, x: number, y: number) => void;
  resetFormation: () => void;
  saveSnapshot: () => void;
  setTool: (tool: EditorTool) => void;
  setLines: (lines: TacticalLine[]) => void;
  addLine: (line: TacticalLine) => void;
  clearLines: () => void;
  setZones: (zones: TacticalZone[]) => void;
  addZone: (zone: TacticalZone) => void;
  clearZones: () => void;
  setZoneColor: (color: string) => void;
  setZoneLabel: (label: string) => void;
  setAiReport: (report: TacticalReport | null) => void;
  setIsAnalyzing: (analyzing: boolean) => void;
  setUseLocalRules: (useLocal: boolean) => void;
  setAnalysisError: (error: string | null) => void;

  // Animation Actions
  captureBuildUpPhase: () => void;
  captureFinalThirdPhase: () => void;
  clearBuildUpPhase: () => void;
  clearFinalThirdPhase: () => void;
  loadBuildUpPhaseToLive: () => void;
  loadFinalThirdPhaseToLive: () => void;
  setActivePhase: (phase: "buildUp" | "finalThird" | "live") => void;
  setPlaying: (isPlaying: boolean) => void;
  setPlaybackProgress: (progress: number) => void;
  setPlaybackSpeed: (speed: 0.5 | 1 | 2) => void;

  // Undo / Redo Actions
  pushHistory: () => void;
  undo: () => void;
  redo: () => void;
  canUndo: () => boolean;
  canRedo: () => boolean;
  clearHistory: () => void;
}

const getSnapshot = (state: TacticalState): HistorySnapshot => ({
  selectedFormationId: state.selectedFormationId,
  players: JSON.parse(JSON.stringify(state.players)),
  lines: JSON.parse(JSON.stringify(state.lines)),
  zones: JSON.parse(JSON.stringify(state.zones)),
  buildUpPhase: state.buildUpPhase ? JSON.parse(JSON.stringify(state.buildUpPhase)) : null,
  finalThirdPhase: state.finalThirdPhase ? JSON.parse(JSON.stringify(state.finalThirdPhase)) : null,
});

export const useTacticalStore = create<TacticalState>((set, get) => ({
  selectedFormationId: "4-3-3",
  players: FORMATION_MAP["4-3-3"].players,
  lines: [],
  zones: [],
  activeTool: "select",
  selectedZoneColor: "#FACC15",
  zoneLabel: "",
  savedSnapshot: null,
  aiReport: null,
  isAnalyzing: false,
  useLocalRules: false,
  analysisError: null,

  // Animation Initial State
  buildUpPhase: null,
  finalThirdPhase: null,
  isPlaying: false,
  playbackProgress: 0,
  playbackSpeed: 1,
  activePhase: "live",

  // Undo / Redo Initial State
  past: [],
  future: [],

  pushHistory: () => {
    const current = getSnapshot(get());
    set((state) => {
      const past = [...state.past, current];
      if (past.length > 40) past.shift(); // Max 40 history entries
      return { past, future: [] };
    });
  },

  undo: () => {
    const { past, future } = get();
    if (past.length === 0) return;

    const previous = past[past.length - 1];
    const newPast = past.slice(0, past.length - 1);
    const currentSnapshot = getSnapshot(get());

    set({
      past: newPast,
      future: [currentSnapshot, ...future],
      selectedFormationId: previous.selectedFormationId,
      players: previous.players,
      lines: previous.lines,
      zones: previous.zones,
      buildUpPhase: previous.buildUpPhase,
      finalThirdPhase: previous.finalThirdPhase,
    });
  },

  redo: () => {
    const { past, future } = get();
    if (future.length === 0) return;

    const next = future[0];
    const newFuture = future.slice(1);
    const currentSnapshot = getSnapshot(get());

    set({
      past: [...past, currentSnapshot],
      future: newFuture,
      selectedFormationId: next.selectedFormationId,
      players: next.players,
      lines: next.lines,
      zones: next.zones,
      buildUpPhase: next.buildUpPhase,
      finalThirdPhase: next.finalThirdPhase,
    });
  },

  canUndo: () => get().past.length > 0,
  canRedo: () => get().future.length > 0,
  clearHistory: () => set({ past: [], future: [] }),

  setFormation: (name: string) => {
    if (FORMATION_MAP[name]) {
      get().pushHistory();
      set({
        selectedFormationId: name,
        players: FORMATION_MAP[name].players,
      });
    }
  },

  updatePlayerPosition: (id: string, x: number, y: number) => {
    // Note: Caller pushes history on drag end
    set((state) => ({
      players: state.players.map((p) => (p.id === id ? { ...p, x, y } : p)),
    }));
  },

  resetFormation: () => {
    const formationId = get().selectedFormationId;
    if (FORMATION_MAP[formationId]) {
      get().pushHistory();
      set({ players: FORMATION_MAP[formationId].players });
    }
  },

  saveSnapshot: () => {
    const snapshot = {
      players: get().players,
      lines: get().lines,
      zones: get().zones,
    };
    set({ savedSnapshot: snapshot });
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("tikitaka_snapshot", JSON.stringify(snapshot));
      } catch (err) {
        console.error("Failed to save snapshot to localStorage:", err);
      }
    }
  },

  setTool: (tool: EditorTool) => set({ activeTool: tool }),
  setLines: (lines: TacticalLine[]) => set({ lines }),
  addLine: (line: TacticalLine) => {
    get().pushHistory();
    set((state) => ({ lines: [...state.lines, line] }));
  },
  clearLines: () => {
    if (get().lines.length > 0) get().pushHistory();
    set({ lines: [] });
  },

  setZones: (zones: TacticalZone[]) => set({ zones }),
  addZone: (zone: TacticalZone) => {
    get().pushHistory();
    set((state) => ({ zones: [...state.zones, zone] }));
  },
  clearZones: () => {
    if (get().zones.length > 0) get().pushHistory();
    set({ zones: [] });
  },

  setZoneColor: (color: string) => set({ selectedZoneColor: color }),
  setZoneLabel: (label: string) => set({ zoneLabel: label }),

  setAiReport: (report: TacticalReport | null) => set({ aiReport: report }),
  setIsAnalyzing: (analyzing: boolean) => set({ isAnalyzing: analyzing }),
  setUseLocalRules: (useLocal: boolean) => set({ useLocalRules: useLocal }),
  setAnalysisError: (error: string | null) => set({ analysisError: error }),

  // Phase Capture Actions
  captureBuildUpPhase: () => {
    get().pushHistory();
    set((state) => ({
      buildUpPhase: {
        players: JSON.parse(JSON.stringify(state.players)),
        zones: JSON.parse(JSON.stringify(state.zones)),
      },
    }));
  },

  captureFinalThirdPhase: () => {
    get().pushHistory();
    set((state) => ({
      finalThirdPhase: {
        players: JSON.parse(JSON.stringify(state.players)),
        zones: JSON.parse(JSON.stringify(state.zones)),
      },
    }));
  },

  clearBuildUpPhase: () => {
    if (get().buildUpPhase) get().pushHistory();
    set({ buildUpPhase: null });
  },
  clearFinalThirdPhase: () => {
    if (get().finalThirdPhase) get().pushHistory();
    set({ finalThirdPhase: null });
  },

  loadBuildUpPhaseToLive: () => {
    const phase = get().buildUpPhase;
    if (phase) {
      get().pushHistory();
      set({
        players: JSON.parse(JSON.stringify(phase.players)),
        zones: JSON.parse(JSON.stringify(phase.zones)),
        activePhase: "live",
      });
    }
  },

  loadFinalThirdPhaseToLive: () => {
    const phase = get().finalThirdPhase;
    if (phase) {
      get().pushHistory();
      set({
        players: JSON.parse(JSON.stringify(phase.players)),
        zones: JSON.parse(JSON.stringify(phase.zones)),
        activePhase: "live",
      });
    }
  },

  setActivePhase: (phase: "buildUp" | "finalThird" | "live") => set({ activePhase: phase }),
  setPlaying: (isPlaying: boolean) => set({ isPlaying }),
  setPlaybackProgress: (progress: number) =>
    set({ playbackProgress: Math.max(0, Math.min(1, progress)) }),
  setPlaybackSpeed: (speed: 0.5 | 1 | 2) => set({ playbackSpeed: speed }),
}));
