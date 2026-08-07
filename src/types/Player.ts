export interface Player {
  id: string;
  number: number;
  name: string;
  x: number; // Normalized coordinate 0-1 relative to pitch length
  y: number; // Normalized coordinate 0-1 relative to pitch width
  team: "home" | "away";
}
