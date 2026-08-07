import { Player } from "@/types/Player";

export interface FormationPreset {
  name: string;
  description: string;
  players: Player[];
}

export const FORMATION_433: FormationPreset = {
  name: "4-3-3",
  description: "Standard balanced attacking 4-3-3 formation",
  players: [
    { id: "p1", number: 1, name: "Goalkeeper", x: 0.05, y: 0.5, team: "home" },
    { id: "p2", number: 2, name: "Right Back", x: 0.2, y: 0.15, team: "home" },
    { id: "p4", number: 4, name: "Center Back", x: 0.2, y: 0.38, team: "home" },
    { id: "p5", number: 5, name: "Center Back", x: 0.2, y: 0.62, team: "home" },
    { id: "p3", number: 3, name: "Left Back", x: 0.2, y: 0.85, team: "home" },
    { id: "p8", number: 8, name: "RCM", x: 0.45, y: 0.25, team: "home" },
    { id: "p6", number: 6, name: "CDM", x: 0.45, y: 0.5, team: "home" },
    { id: "p10", number: 10, name: "LCM", x: 0.45, y: 0.75, team: "home" },
    { id: "p7", number: 7, name: "Right Wing", x: 0.7, y: 0.2, team: "home" },
    { id: "p9", number: 9, name: "Striker", x: 0.7, y: 0.5, team: "home" },
    { id: "p11", number: 11, name: "Left Wing", x: 0.7, y: 0.8, team: "home" },
  ],
};

export const FORMATION_442: FormationPreset = {
  name: "4-4-2",
  description: "Classic dual-striker flat 4-4-2 formation",
  players: [
    { id: "p1", number: 1, name: "Goalkeeper", x: 0.05, y: 0.5, team: "home" },
    { id: "p2", number: 2, name: "Right Back", x: 0.2, y: 0.15, team: "home" },
    { id: "p5", number: 5, name: "Center Back", x: 0.2, y: 0.38, team: "home" },
    { id: "p6", number: 6, name: "Center Back", x: 0.2, y: 0.62, team: "home" },
    { id: "p3", number: 3, name: "Left Back", x: 0.2, y: 0.85, team: "home" },
    { id: "p7", number: 7, name: "Right Midfielder", x: 0.45, y: 0.15, team: "home" },
    { id: "p8", number: 8, name: "Central Midfielder", x: 0.45, y: 0.38, team: "home" },
    { id: "p4", number: 4, name: "Central Midfielder", x: 0.45, y: 0.62, team: "home" },
    { id: "p11", number: 11, name: "Left Midfielder", x: 0.45, y: 0.85, team: "home" },
    { id: "p9", number: 9, name: "Striker", x: 0.72, y: 0.38, team: "home" },
    { id: "p10", number: 10, name: "Striker", x: 0.72, y: 0.62, team: "home" },
  ],
};

export const FORMATION_343: FormationPreset = {
  name: "3-4-3",
  description: "High-pressing wide attacking 3-4-3 formation",
  players: [
    { id: "p1", number: 1, name: "Goalkeeper", x: 0.05, y: 0.5, team: "home" },
    { id: "p4", number: 4, name: "Center Back", x: 0.2, y: 0.25, team: "home" },
    { id: "p5", number: 5, name: "Center Back", x: 0.2, y: 0.5, team: "home" },
    { id: "p6", number: 6, name: "Center Back", x: 0.2, y: 0.75, team: "home" },
    { id: "p2", number: 2, name: "Right Midfielder", x: 0.42, y: 0.12, team: "home" },
    { id: "p8", number: 8, name: "Central Midfielder", x: 0.42, y: 0.38, team: "home" },
    { id: "p10", number: 10, name: "Central Midfielder", x: 0.42, y: 0.62, team: "home" },
    { id: "p3", number: 3, name: "Left Midfielder", x: 0.42, y: 0.88, team: "home" },
    { id: "p7", number: 7, name: "Right Wing", x: 0.7, y: 0.2, team: "home" },
    { id: "p9", number: 9, name: "Striker", x: 0.7, y: 0.5, team: "home" },
    { id: "p11", number: 11, name: "Left Wing", x: 0.7, y: 0.8, team: "home" },
  ],
};

export const FORMATION_4231: FormationPreset = {
  name: "4-2-3-1",
  description: "Modern fluid double-pivot 4-2-3-1 formation",
  players: [
    { id: "p1", number: 1, name: "Goalkeeper", x: 0.05, y: 0.5, team: "home" },
    { id: "p2", number: 2, name: "Right Back", x: 0.2, y: 0.15, team: "home" },
    { id: "p4", number: 4, name: "Center Back", x: 0.2, y: 0.38, team: "home" },
    { id: "p5", number: 5, name: "Center Back", x: 0.2, y: 0.62, team: "home" },
    { id: "p3", number: 3, name: "Left Back", x: 0.2, y: 0.85, team: "home" },
    { id: "p6", number: 6, name: "Defensive Midfielder", x: 0.38, y: 0.38, team: "home" },
    { id: "p8", number: 8, name: "Defensive Midfielder", x: 0.38, y: 0.62, team: "home" },
    { id: "p7", number: 7, name: "Right Attacking Mid", x: 0.57, y: 0.2, team: "home" },
    { id: "p10", number: 10, name: "Central Attacking Mid", x: 0.57, y: 0.5, team: "home" },
    { id: "p11", number: 11, name: "Left Attacking Mid", x: 0.57, y: 0.8, team: "home" },
    { id: "p9", number: 9, name: "Striker", x: 0.75, y: 0.5, team: "home" },
  ],
};

export const FORMATION_352: FormationPreset = {
  name: "3-5-2",
  description: "Wing-back dominant 3-5-2 formation",
  players: [
    { id: "p1", number: 1, name: "Goalkeeper", x: 0.05, y: 0.5, team: "home" },
    { id: "p4", number: 4, name: "Center Back", x: 0.2, y: 0.25, team: "home" },
    { id: "p5", number: 5, name: "Center Back", x: 0.2, y: 0.5, team: "home" },
    { id: "p6", number: 6, name: "Center Back", x: 0.2, y: 0.75, team: "home" },
    { id: "p2", number: 2, name: "Right Wing Back", x: 0.45, y: 0.1, team: "home" },
    { id: "p8", number: 8, name: "Central Midfielder", x: 0.45, y: 0.3, team: "home" },
    { id: "p10", number: 10, name: "Central Midfielder", x: 0.45, y: 0.5, team: "home" },
    { id: "p6m", number: 6, name: "Central Midfielder", x: 0.45, y: 0.7, team: "home" },
    { id: "p3", number: 3, name: "Left Wing Back", x: 0.45, y: 0.9, team: "home" },
    { id: "p9", number: 9, name: "Striker", x: 0.72, y: 0.38, team: "home" },
    { id: "p11", number: 11, name: "Striker", x: 0.72, y: 0.62, team: "home" },
  ],
};

export const FORMATIONS: FormationPreset[] = [
  FORMATION_433,
  FORMATION_442,
  FORMATION_343,
  FORMATION_4231,
  FORMATION_352,
];

export const FORMATION_MAP: Record<string, FormationPreset> = {
  "4-3-3": FORMATION_433,
  "4-4-2": FORMATION_442,
  "3-4-3": FORMATION_343,
  "4-2-3-1": FORMATION_4231,
  "3-5-2": FORMATION_352,
};
