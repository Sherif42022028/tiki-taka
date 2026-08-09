"use client";

import React, { useEffect, useState } from "react";
import { Stage, Layer, Rect, Line, Circle, Arc, Arrow, Text, Group } from "react-konva";
import Konva from "konva";
import { Player } from "@/types/Player";
import { TacticalLine, TacticalZone, EditorTool } from "@/types/TacticalElements";
import PlayerNode from "./PlayerNode";

interface PitchCanvasProps {
  width?: number;
  height?: number;
  players?: Player[];
  lines?: TacticalLine[];
  zones?: TacticalZone[];
  previewLine?: TacticalLine | null;
  previewZone?: TacticalZone | null;
  activeTool?: EditorTool;
  onPlayerMove?: (id: string, newX: number, newY: number) => void;
  onStageMouseDown?: (normX: number, normY: number) => void;
  onStageMouseMove?: (normX: number, normY: number) => void;
  onStageMouseUp?: (normX: number, normY: number) => void;
  onStageClick?: (normX: number, normY: number) => void;
  className?: string;
}

export default function PitchCanvas({
  width = 900,
  height = 600,
  players = [],
  lines = [],
  zones = [],
  previewLine = null,
  previewZone = null,
  activeTool = "select",
  onPlayerMove,
  onStageMouseDown,
  onStageMouseMove,
  onStageMouseUp,
  onStageClick,
  className = "",
}: PitchCanvasProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div
        className={`bg-[#2D5016] rounded-xl flex items-center justify-center border border-zinc-800 ${className}`}
        style={{ width, height }}
      >
        <span className="text-zinc-400 text-sm font-medium">Loading Tactical Pitch Canvas...</span>
      </div>
    );
  }

  // Regulation football pitch dimensions in meters
  const PITCH_LENGTH_M = 105;
  const PITCH_WIDTH_M = 68;

  // Padding inside canvas around the pitch
  const margin = 24;

  const availableWidth = width - margin * 2;
  const availableHeight = height - margin * 2;

  const scaleX = availableWidth / PITCH_LENGTH_M;
  const scaleY = availableHeight / PITCH_WIDTH_M;
  const scale = Math.min(scaleX, scaleY);

  const pitchWidthPx = PITCH_LENGTH_M * scale;
  const pitchHeightPx = PITCH_WIDTH_M * scale;

  const offsetX = (width - pitchWidthPx) / 2;
  const offsetY = (height - pitchHeightPx) / 2;

  const strokeColor = "#FFFFFF";
  const strokeWidth = 2;
  const pitchBgColor = "#2D5016";

  // Markings in meters
  const penaltyBoxDepthM = 16.5;
  const penaltyBoxWidthM = 40.32;
  const penaltyBoxTopYM = (PITCH_WIDTH_M - penaltyBoxWidthM) / 2;

  const goalAreaDepthM = 5.5;
  const goalAreaWidthM = 18.32;
  const goalAreaTopYM = (PITCH_WIDTH_M - goalAreaWidthM) / 2;

  const penaltySpotM = 11;
  const centerCircleRadiusM = 9.15;
  const cornerArcRadiusM = 1;

  // Grass mowing stripes
  const numStripes = 10;
  const stripeWidthPx = pitchWidthPx / numStripes;

  const handlePlayerDragEnd = (id: string, newX: number, newY: number) => {
    if (onPlayerMove) {
      onPlayerMove(id, newX, newY);
    }
  };

  const getNormalizedPosFromPointer = (e: Konva.KonvaEventObject<MouseEvent>) => {
    const stage = e.target.getStage();
    if (!stage) return null;
    const pointer = stage.getPointerPosition();
    if (!pointer) return null;

    const normX = Math.max(0, Math.min(1, (pointer.x - offsetX) / pitchWidthPx));
    const normY = Math.max(0, Math.min(1, (pointer.y - offsetY) / pitchHeightPx));

    return { normX, normY };
  };

  const handleMouseDown = (e: Konva.KonvaEventObject<MouseEvent>) => {
    if (activeTool === "select") return;
    const pos = getNormalizedPosFromPointer(e);
    if (pos && onStageMouseDown) {
      onStageMouseDown(pos.normX, pos.normY);
    }
  };

  const handleMouseMove = (e: Konva.KonvaEventObject<MouseEvent>) => {
    if (activeTool === "select") return;
    const pos = getNormalizedPosFromPointer(e);
    if (pos && onStageMouseMove) {
      onStageMouseMove(pos.normX, pos.normY);
    }
  };

  const handleMouseUp = (e: Konva.KonvaEventObject<MouseEvent>) => {
    if (activeTool === "select") return;
    const pos = getNormalizedPosFromPointer(e);
    if (pos && onStageMouseUp) {
      onStageMouseUp(pos.normX, pos.normY);
    }
  };

  const handleStageClick = (e: Konva.KonvaEventObject<MouseEvent>) => {
    if (activeTool === "select") return;
    const pos = getNormalizedPosFromPointer(e);
    if (pos && onStageClick) {
      onStageClick(pos.normX, pos.normY);
    }
  };

  const allLinesToRender = previewLine ? [...lines, previewLine] : lines;
  const allZonesToRender = previewZone ? [...zones, previewZone] : zones;

  return (
    <div
      className={`overflow-hidden rounded-xl border border-zinc-800 shadow-2xl bg-[#0a0a0a] ${
        activeTool !== "select" ? "cursor-crosshair" : ""
      } ${className}`}
    >
      <Stage
        width={width}
        height={height}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onClick={handleStageClick}
      >
        {/* Layer 1: Pitch Markings & Background */}
        <Layer>
          {/* Canvas Background */}
          <Rect x={0} y={0} width={width} height={height} fill={pitchBgColor} />

          {/* Grass Striped Pattern */}
          {Array.from({ length: numStripes }).map((_, i) => (
            <Rect
              key={i}
              x={offsetX + i * stripeWidthPx}
              y={offsetY}
              width={stripeWidthPx}
              height={pitchHeightPx}
              fill={i % 2 === 0 ? "rgba(255, 255, 255, 0.03)" : "transparent"}
            />
          ))}

          {/* Outer Boundary */}
          <Rect
            x={offsetX}
            y={offsetY}
            width={pitchWidthPx}
            height={pitchHeightPx}
            stroke={strokeColor}
            strokeWidth={strokeWidth}
          />

          {/* Halfway Line */}
          <Line
            points={[
              offsetX + (PITCH_LENGTH_M / 2) * scale,
              offsetY,
              offsetX + (PITCH_LENGTH_M / 2) * scale,
              offsetY + pitchHeightPx,
            ]}
            stroke={strokeColor}
            strokeWidth={strokeWidth}
          />

          {/* Center Circle */}
          <Circle
            x={offsetX + (PITCH_LENGTH_M / 2) * scale}
            y={offsetY + (PITCH_WIDTH_M / 2) * scale}
            radius={centerCircleRadiusM * scale}
            stroke={strokeColor}
            strokeWidth={strokeWidth}
          />

          {/* Center Spot */}
          <Circle
            x={offsetX + (PITCH_LENGTH_M / 2) * scale}
            y={offsetY + (PITCH_WIDTH_M / 2) * scale}
            radius={3}
            fill={strokeColor}
          />

          {/* Subtle Watermark Crest in Center of Pitch */}
          <Group
            x={offsetX + (PITCH_LENGTH_M / 2) * scale}
            y={offsetY + (PITCH_WIDTH_M / 2) * scale}
            opacity={0.12}
          >
            <Circle radius={45} stroke="#EDBB00" strokeWidth={2} strokeScaleEnabled={false} />
            <Text
              text="TT"
              fontSize={32}
              fontStyle="bold"
              fontFamily="sans-serif"
              fill="#EDBB00"
              align="center"
              verticalAlign="middle"
              x={-30}
              y={-18}
              width={60}
            />
          </Group>

          {/* Left Penalty Box */}
          <Rect
            x={offsetX}
            y={offsetY + penaltyBoxTopYM * scale}
            width={penaltyBoxDepthM * scale}
            height={penaltyBoxWidthM * scale}
            stroke={strokeColor}
            strokeWidth={strokeWidth}
          />

          {/* Right Penalty Box */}
          <Rect
            x={offsetX + (PITCH_LENGTH_M - penaltyBoxDepthM) * scale}
            y={offsetY + penaltyBoxTopYM * scale}
            width={penaltyBoxDepthM * scale}
            height={penaltyBoxWidthM * scale}
            stroke={strokeColor}
            strokeWidth={strokeWidth}
          />

          {/* Left Goal Area */}
          <Rect
            x={offsetX}
            y={offsetY + goalAreaTopYM * scale}
            width={goalAreaDepthM * scale}
            height={goalAreaWidthM * scale}
            stroke={strokeColor}
            strokeWidth={strokeWidth}
          />

          {/* Right Goal Area */}
          <Rect
            x={offsetX + (PITCH_LENGTH_M - goalAreaDepthM) * scale}
            y={offsetY + goalAreaTopYM * scale}
            width={goalAreaDepthM * scale}
            height={goalAreaWidthM * scale}
            stroke={strokeColor}
            strokeWidth={strokeWidth}
          />

          {/* Left Penalty Spot */}
          <Circle
            x={offsetX + penaltySpotM * scale}
            y={offsetY + (PITCH_WIDTH_M / 2) * scale}
            radius={2.5}
            fill={strokeColor}
          />

          {/* Right Penalty Spot */}
          <Circle
            x={offsetX + (PITCH_LENGTH_M - penaltySpotM) * scale}
            y={offsetY + (PITCH_WIDTH_M / 2) * scale}
            radius={2.5}
            fill={strokeColor}
          />

          {/* Left Penalty Arc */}
          <Arc
            x={offsetX + penaltySpotM * scale}
            y={offsetY + (PITCH_WIDTH_M / 2) * scale}
            innerRadius={centerCircleRadiusM * scale}
            outerRadius={centerCircleRadiusM * scale}
            angle={106}
            rotation={-53}
            stroke={strokeColor}
            strokeWidth={strokeWidth}
          />

          {/* Right Penalty Arc */}
          <Arc
            x={offsetX + (PITCH_LENGTH_M - penaltySpotM) * scale}
            y={offsetY + (PITCH_WIDTH_M / 2) * scale}
            innerRadius={centerCircleRadiusM * scale}
            outerRadius={centerCircleRadiusM * scale}
            angle={106}
            rotation={127}
            stroke={strokeColor}
            strokeWidth={strokeWidth}
          />

          {/* Corner Arcs */}
          <Arc
            x={offsetX}
            y={offsetY}
            innerRadius={cornerArcRadiusM * scale}
            outerRadius={cornerArcRadiusM * scale}
            angle={90}
            rotation={0}
            stroke={strokeColor}
            strokeWidth={strokeWidth}
          />
          <Arc
            x={offsetX + pitchWidthPx}
            y={offsetY}
            innerRadius={cornerArcRadiusM * scale}
            outerRadius={cornerArcRadiusM * scale}
            angle={90}
            rotation={90}
            stroke={strokeColor}
            strokeWidth={strokeWidth}
          />
          <Arc
            x={offsetX + pitchWidthPx}
            y={offsetY + pitchHeightPx}
            innerRadius={cornerArcRadiusM * scale}
            outerRadius={cornerArcRadiusM * scale}
            angle={90}
            rotation={180}
            stroke={strokeColor}
            strokeWidth={strokeWidth}
          />
          <Arc
            x={offsetX}
            y={offsetY + pitchHeightPx}
            innerRadius={cornerArcRadiusM * scale}
            outerRadius={cornerArcRadiusM * scale}
            angle={90}
            rotation={270}
            stroke={strokeColor}
            strokeWidth={strokeWidth}
          />
        </Layer>

        {/* Layer 2: Tactical Zones */}
        <Layer>
          {allZonesToRender.map((zone) => {
            const zx = offsetX + zone.x * pitchWidthPx;
            const zy = offsetY + zone.y * pitchHeightPx;
            const zw = zone.width * pitchWidthPx;
            const zh = zone.height * pitchHeightPx;
            const isPreview = zone.id === "preview";

            return (
              <Group key={zone.id}>
                {/* Zone Area Rectangle */}
                <Rect
                  x={zx}
                  y={zy}
                  width={zw}
                  height={zh}
                  fill={zone.color}
                  opacity={isPreview ? 0.2 : 0.25}
                  stroke={zone.color}
                  strokeWidth={2}
                  dash={isPreview ? [6, 4] : undefined}
                  cornerRadius={4}
                />

                {/* Zone Label Tag Pill */}
                {zone.label && (
                  <Group x={zx + zw / 2} y={zy + zh / 2}>
                    <Rect
                      x={-(zone.label.length * 3.5 + 8)}
                      y={-10}
                      width={zone.label.length * 7 + 16}
                      height={20}
                      fill="rgba(9, 9, 11, 0.85)"
                      stroke={zone.color}
                      strokeWidth={1}
                      cornerRadius={10}
                    />
                    <Text
                      text={zone.label}
                      fontSize={11}
                      fontStyle="bold"
                      fontFamily="sans-serif"
                      fill="#FFFFFF"
                      align="center"
                      verticalAlign="middle"
                      x={-50}
                      y={-8}
                      width={100}
                      height={16}
                    />
                  </Group>
                )}
              </Group>
            );
          })}
        </Layer>

        {/* Layer 3: Player Nodes */}
        <Layer>
          {players.map((player) => (
            <PlayerNode
              key={player.id}
              player={player}
              pitchOffsetX={offsetX}
              pitchOffsetY={offsetY}
              pitchWidthPx={pitchWidthPx}
              pitchHeightPx={pitchHeightPx}
              interactionEnabled={activeTool === "select"}
              onDragEnd={handlePlayerDragEnd}
            />
          ))}
        </Layer>

        {/* Layer 4: Tactical Arrows & Lines */}
        <Layer>
          {allLinesToRender.map((line) => {
            const x1 = offsetX + line.x1 * pitchWidthPx;
            const y1 = offsetY + line.y1 * pitchHeightPx;
            const x2 = offsetX + line.x2 * pitchWidthPx;
            const y2 = offsetY + line.y2 * pitchHeightPx;

            if (line.type === "arrow") {
              return (
                <Arrow
                  key={line.id}
                  points={[x1, y1, x2, y2]}
                  stroke={line.color || "#EF4444"}
                  strokeWidth={4}
                  fill={line.color || "#EF4444"}
                  pointerLength={10}
                  pointerWidth={10}
                  opacity={line.id === "preview" ? 0.6 : 0.85}
                  lineCap="round"
                  lineJoin="round"
                />
              );
            }

            return (
              <Line
                key={line.id}
                points={[x1, y1, x2, y2]}
                stroke={line.color || "#EF4444"}
                strokeWidth={4}
                opacity={line.id === "preview" ? 0.6 : 0.85}
                lineCap="round"
                lineJoin="round"
              />
            );
          })}
        </Layer>
      </Stage>
    </div>
  );
}
