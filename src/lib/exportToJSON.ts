import { Player } from "@/types/Player";
import { TacticalLine, TacticalZone } from "@/types/TacticalElements";
import { PhaseSnapshot, TacticalReport } from "@/store/tacticalStore";

export interface TacticalExportData {
  version: string;
  timestamp: string;
  selectedFormationId: string;
  players: Player[];
  lines: TacticalLine[];
  zones: TacticalZone[];
  buildUpPhase: PhaseSnapshot | null;
  finalThirdPhase: PhaseSnapshot | null;
  aiReport: TacticalReport | null;
}

export function exportToJSON(data: {
  selectedFormationId: string;
  players: Player[];
  lines: TacticalLine[];
  zones: TacticalZone[];
  buildUpPhase: PhaseSnapshot | null;
  finalThirdPhase: PhaseSnapshot | null;
  aiReport: TacticalReport | null;
}) {
  const exportPayload: TacticalExportData = {
    version: "1.0.0",
    timestamp: new Date().toISOString(),
    ...data,
  };

  const jsonString = JSON.stringify(exportPayload, null, 2);
  const blob = new Blob([jsonString], { type: "application/json" });
  const url = URL.createObjectURL(blob);

  const dateStr = new Date().toISOString().split("T")[0];
  const filename = `tactics-${data.selectedFormationId}-${dateStr}.json`;

  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
