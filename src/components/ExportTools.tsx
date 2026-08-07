"use client";

import React, { useRef, useState } from "react";
import { FileText, Download, Upload, Loader2 } from "lucide-react";
import { useTacticalStore } from "@/store/tacticalStore";
import { useToastStore } from "@/store/toastStore";
import { exportToJSON } from "@/lib/exportToJSON";
import { parseAndValidateJSON } from "@/lib/importFromJSON";
import { exportToPDF } from "@/lib/exportToPDF";

export default function ExportTools() {
  const {
    selectedFormationId,
    players,
    lines,
    zones,
    buildUpPhase,
    finalThirdPhase,
    aiReport,
    setFormation,
  } = useTacticalStore();

  const { addToast } = useToastStore();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isExportingPDF, setIsExportingPDF] = useState(false);

  const handleExportJSON = () => {
    try {
      exportToJSON({
        selectedFormationId,
        players,
        lines,
        zones,
        buildUpPhase,
        finalThirdPhase,
        aiReport,
      });
      addToast("Tactic exported to JSON!", "success");
    } catch (err) {
      console.error("JSON export error:", err);
      addToast("Failed to export JSON file", "error");
    }
  };

  const handleExportPDF = async () => {
    setIsExportingPDF(true);
    try {
      const pitchContainer = document.querySelector("#tactical-pitch-container") as HTMLElement;
      if (!pitchContainer) {
        addToast("Pitch canvas container missing", "error");
        return;
      }
      await exportToPDF({
        formationId: selectedFormationId,
        aiReport,
        canvasContainerElement: pitchContainer,
      });
      addToast("PDF tactical report downloaded!", "success");
    } catch (err) {
      console.error("Failed to generate PDF:", err);
      addToast("Failed to generate PDF report", "error");
    } finally {
      setIsExportingPDF(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      const result = parseAndValidateJSON(text);

      if (result.success && result.data) {
        useTacticalStore.getState().pushHistory();
        setFormation(result.data.selectedFormationId);
        useTacticalStore.setState({
          players: result.data.players,
          lines: result.data.lines,
          zones: result.data.zones,
          buildUpPhase: result.data.buildUpPhase,
          finalThirdPhase: result.data.finalThirdPhase,
          aiReport: result.data.aiReport,
        });
        addToast("Tactical plan loaded from JSON!", "success");
      } else {
        addToast(result.error || "Invalid JSON file", "error");
      }
    };

    reader.onerror = () => {
      addToast("Failed to read uploaded file", "error");
    };

    reader.readAsText(file);
    e.target.value = "";
  };

  return (
    <div className="w-[140px] flex flex-col space-y-2 pt-2 border-t border-zinc-900">
      <span className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase px-1">
        Export & Save
      </span>

      <div className="flex flex-col space-y-1.5">
        {/* Hidden File Input */}
        <input
          type="file"
          ref={fileInputRef}
          accept=".json"
          onChange={handleFileChange}
          className="hidden"
        />

        {/* Export PDF Button */}
        <button
          onClick={handleExportPDF}
          disabled={isExportingPDF}
          title="Export complete tactical report as PDF"
          className="w-full py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-start gap-2.5 bg-[#1a1a1a] text-zinc-200 border border-zinc-800/80 hover:bg-zinc-800/80 hover:text-white transition-all cursor-pointer disabled:opacity-50"
        >
          {isExportingPDF ? (
            <Loader2 className="w-3.5 h-3.5 text-amber-400 animate-spin" />
          ) : (
            <FileText className="w-3.5 h-3.5 text-amber-400" />
          )}
          <span>{isExportingPDF ? "PDF..." : "Export PDF"}</span>
        </button>

        {/* Save JSON Button */}
        <button
          onClick={handleExportJSON}
          title="Download tactic file as JSON"
          className="w-full py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-start gap-2.5 bg-[#1a1a1a] text-zinc-200 border border-zinc-800/80 hover:bg-zinc-800/80 hover:text-white transition-all cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 text-sky-400" />
          <span>Save JSON</span>
        </button>

        {/* Load JSON Button */}
        <button
          onClick={() => fileInputRef.current?.click()}
          title="Load tactic file from JSON"
          className="w-full py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-start gap-2.5 bg-[#1a1a1a] text-zinc-200 border border-zinc-800/80 hover:bg-zinc-800/80 hover:text-white transition-all cursor-pointer"
        >
          <Upload className="w-3.5 h-3.5 text-emerald-400" />
          <span>Load JSON</span>
        </button>
      </div>
    </div>
  );
}
