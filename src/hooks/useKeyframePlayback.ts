"use client";

import { useEffect, useRef } from "react";
import { useTacticalStore } from "@/store/tacticalStore";
import { Player } from "@/types/Player";
import { TacticalZone } from "@/types/TacticalElements";

export function useKeyframePlayback() {
  const {
    players: livePlayers,
    zones: liveZones,
    buildUpPhase,
    finalThirdPhase,
    isPlaying,
    playbackProgress,
    playbackSpeed,
    setPlaying,
    setPlaybackProgress,
  } = useTacticalStore();

  const animFrameIdRef = useRef<number | null>(null);
  const lastTimestampRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isPlaying) {
      if (animFrameIdRef.current !== null) {
        cancelAnimationFrame(animFrameIdRef.current);
        animFrameIdRef.current = null;
      }
      lastTimestampRef.current = null;
      return;
    }

    // Base duration for 0 to 1 progress is 3 seconds (3000ms)
    const baseDurationMs = 3000 / playbackSpeed;

    const animate = (timestamp: number) => {
      if (lastTimestampRef.current === null) {
        lastTimestampRef.current = timestamp;
      }

      const deltaMs = timestamp - lastTimestampRef.current;
      lastTimestampRef.current = timestamp;

      const currentProgress = useTacticalStore.getState().playbackProgress;
      const nextProgress = currentProgress + deltaMs / baseDurationMs;

      if (nextProgress >= 1) {
        setPlaybackProgress(1);
        setPlaying(false);
        lastTimestampRef.current = null;
      } else {
        setPlaybackProgress(nextProgress);
        animFrameIdRef.current = requestAnimationFrame(animate);
      }
    };

    animFrameIdRef.current = requestAnimationFrame(animate);

    return () => {
      if (animFrameIdRef.current !== null) {
        cancelAnimationFrame(animFrameIdRef.current);
        animFrameIdRef.current = null;
      }
      lastTimestampRef.current = null;
    };
  }, [isPlaying, playbackSpeed, setPlaying, setPlaybackProgress]);

  // Compute interpolated player positions
  const hasBothSnapshots = Boolean(buildUpPhase && finalThirdPhase);

  const interpolatedPlayers: Player[] = hasBothSnapshots
    ? (buildUpPhase!.players.map((startP) => {
        const endP =
          finalThirdPhase!.players.find(
            (p) => p.id === startP.id || p.number === startP.number
          ) || startP;

        const interpX = startP.x + (endP.x - startP.x) * playbackProgress;
        const interpY = startP.y + (endP.y - startP.y) * playbackProgress;

        return {
          ...startP,
          x: interpX,
          y: interpY,
        };
      }) as Player[])
    : livePlayers;

  // Determine active zones during playback
  const activeZones: TacticalZone[] =
    hasBothSnapshots && (isPlaying || playbackProgress > 0)
      ? playbackProgress < 0.5
        ? buildUpPhase!.zones
        : finalThirdPhase!.zones
      : liveZones;

  return {
    interpolatedPlayers,
    activeZones,
    hasBothSnapshots,
  };
}
