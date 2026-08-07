import { Player } from "@/types/Player";
import { TacticalZone } from "@/types/TacticalElements";
import { TacticalReport } from "@/store/tacticalStore";

export function analyzeTacticsLocally(
  players: Player[],
  zones: TacticalZone[] = []
): TacticalReport {
  const strengths: string[] = [];
  const weaknesses: string[] = [];
  const recommendations: string[] = [];

  // Categorize players
  const gk = players.find((p) => p.number === 1) || players[0];
  const defenders = players.filter(
    (p) => ["Right Back", "Center Back", "Left Back", "CB", "RB", "LB"].some((r) => p.name.includes(r)) || p.x <= 0.3
  );
  const midfielders = players.filter(
    (p) =>
      ["Midfielder", "RCM", "CDM", "LCM", "CM", "RM", "LM", "CAM"].some((r) => p.name.includes(r)) ||
      (p.x > 0.3 && p.x <= 0.6)
  );
  const forwards = players.filter(
    (p) => ["Wing", "Striker", "Forward", "ST", "RW", "LW"].some((r) => p.name.includes(r)) || p.x > 0.6
  );

  // 1. Goalkeeper Position Heuristics
  if (gk && gk.x > 0.12) {
    strengths.push("Sweeper-keeper positioning supports proactive sweeping outside penalty area.");
  } else if (gk && gk.x < 0.04) {
    weaknesses.push("Goalkeeper is positioned very deep on the goal line.");
  }

  // 2. Defensive Line Depth & Compactness Heuristics
  const defAvgX =
    defenders.length > 0
      ? defenders.reduce((sum, p) => sum + p.x, 0) / defenders.length
      : 0.2;

  const defMinY = defenders.length > 0 ? Math.min(...defenders.map((p) => p.y)) : 0.15;
  const defMaxY = defenders.length > 0 ? Math.max(...defenders.map((p) => p.y)) : 0.85;
  const defSpreadY = defMaxY - defMinY;

  if (defAvgX >= 0.28) {
    strengths.push("High defensive line supports aggressive mid-block pressing.");
  } else if (defAvgX <= 0.18) {
    weaknesses.push("Low defensive block leaves dangerous space in front of penalty box.");
    recommendations.push("Push backline ~6m higher up the pitch to maintain compactness.");
  } else {
    strengths.push("Defensive line maintains standard regulation depth.");
  }

  if (defSpreadY < 0.6) {
    weaknesses.push("Defensive line is overly narrow, leaving flanks exposed.");
    recommendations.push("Widen fullbacks ~4m toward touchlines.");
  } else {
    strengths.push("Good lateral defensive width across the backline.");
  }

  // 3. Midfield Compactness & Gaps
  const midAvgX =
    midfielders.length > 0
      ? midfielders.reduce((sum, p) => sum + p.x, 0) / midfielders.length
      : 0.45;
  const fwdAvgX =
    forwards.length > 0
      ? forwards.reduce((sum, p) => sum + p.x, 0) / forwards.length
      : 0.7;

  const defToMidGap = (midAvgX - defAvgX) * 105; // gap in meters
  const midToFwdGap = (fwdAvgX - midAvgX) * 105;

  if (defToMidGap > 25) {
    weaknesses.push("Large vertical gap between defense and midfield line.");
    recommendations.push("Shift CDM ~5m deeper to protect central half-space.");
  } else {
    strengths.push("Solid vertical compactness between backline and midfield.");
  }

  if (midToFwdGap > 30) {
    weaknesses.push("Forwards are isolated from midfield support during buildup.");
    recommendations.push("Advance LCM/RCM ~8m forward to occupy half-spaces.");
  }

  // 4. Half-Space & Zone Occupancy
  const halfSpaceZones = zones.filter((z) =>
    z.label.toLowerCase().includes("half")
  );
  if (halfSpaceZones.length > 0) {
    strengths.push("Tactical zones explicitly designated for half-space overloading.");
  } else {
    recommendations.push("Draw a zone in the right half-space to target opponent channel gaps.");
  }

  // Fallback defaults if list is brief
  if (strengths.length === 0) {
    strengths.push("Balanced initial position structure across all three zones.");
  }
  if (weaknesses.length === 0) {
    weaknesses.push("Minor risk of counter-attacks on rapid turnover transitions.");
  }
  if (recommendations.length === 0) {
    recommendations.push("Shift LCM ~3m inside to strengthen central passing lanes.");
  }

  return {
    strengths,
    weaknesses,
    recommendations,
    isRuleBased: true,
  };
}
