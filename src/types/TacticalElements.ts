export type EditorTool = "select" | "arrow" | "zone";

export interface TacticalLine {
  id: string;
  x1: number; // Normalized coordinate 0-1 relative to pitch length
  y1: number; // Normalized coordinate 0-1 relative to pitch width
  x2: number; // Normalized coordinate 0-1
  y2: number; // Normalized coordinate 0-1
  color: string;
  type: "arrow" | "line";
}

export interface TacticalZone {
  id: string;
  x: number; // Normalized top-left 0-1
  y: number; // Normalized top-left 0-1
  width: number; // Normalized width 0-1
  height: number; // Normalized height 0-1
  color: string;
  label: string;
}
