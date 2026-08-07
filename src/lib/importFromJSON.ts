import { TacticalExportData } from "./exportToJSON";

export function parseAndValidateJSON(
  jsonText: string
): { success: boolean; data?: TacticalExportData; error?: string } {
  try {
    const data = JSON.parse(jsonText);

    if (!data || typeof data !== "object") {
      return { success: false, error: "Invalid JSON format" };
    }

    if (!Array.isArray(data.players)) {
      return { success: false, error: "Missing or invalid 'players' array" };
    }

    // Hydrate fallback fields if old or partial file
    const validatedData: TacticalExportData = {
      version: data.version || "1.0.0",
      timestamp: data.timestamp || new Date().toISOString(),
      selectedFormationId: data.selectedFormationId || "4-3-3",
      players: data.players,
      lines: Array.isArray(data.lines) ? data.lines : [],
      zones: Array.isArray(data.zones) ? data.zones : [],
      buildUpPhase: data.buildUpPhase || null,
      finalThirdPhase: data.finalThirdPhase || null,
      aiReport: data.aiReport || null,
    };

    return { success: true, data: validatedData };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to parse JSON file";
    return { success: false, error: message };
  }
}
