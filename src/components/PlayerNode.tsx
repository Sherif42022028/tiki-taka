"use client";

import React, { useState, memo } from "react";
import { Group, Circle, Text, Label, Tag } from "react-konva";
import Konva from "konva";
import { Player } from "@/types/Player";

interface PlayerNodeProps {
  player: Player;
  pitchOffsetX: number;
  pitchOffsetY: number;
  pitchWidthPx: number;
  pitchHeightPx: number;
  interactionEnabled?: boolean;
  onDragEnd: (id: string, newX: number, newY: number) => void;
}

function PlayerNodeComponent({
  player,
  pitchOffsetX,
  pitchOffsetY,
  pitchWidthPx,
  pitchHeightPx,
  interactionEnabled = true,
  onDragEnd,
}: PlayerNodeProps) {
  const [isHovered, setIsHovered] = useState(false);

  const radius = 18;
  const posX = pitchOffsetX + player.x * pitchWidthPx;
  const posY = pitchOffsetY + player.y * pitchHeightPx;

  const teamColor = player.team === "home" ? "#A50044" : "#DC2626";

  const handleDragEnd = (e: Konva.KonvaEventObject<DragEvent>) => {
    const node = e.target;
    const rawX = node.x();
    const rawY = node.y();

    // Convert pixel position back to normalized (0-1) coordinates
    const normX = Math.max(0, Math.min(1, (rawX - pitchOffsetX) / pitchWidthPx));
    const normY = Math.max(0, Math.min(1, (rawY - pitchOffsetY) / pitchHeightPx));

    // Clamp node position visually to pitch boundaries
    node.x(pitchOffsetX + normX * pitchWidthPx);
    node.y(pitchOffsetY + normY * pitchHeightPx);

    onDragEnd(player.id, normX, normY);
  };

  return (
    <Group
      x={posX}
      y={posY}
      draggable={interactionEnabled}
      listening={interactionEnabled}
      onDragEnd={handleDragEnd}
      onMouseEnter={(e) => {
        if (!interactionEnabled) return;
        const stage = e.target.getStage();
        if (stage) stage.container().style.cursor = "pointer";
        setIsHovered(true);
      }}
      onMouseLeave={(e) => {
        if (!interactionEnabled) return;
        const stage = e.target.getStage();
        if (stage) stage.container().style.cursor = "default";
        setIsHovered(false);
      }}
      scaleX={interactionEnabled && isHovered ? 1.15 : 1}
      scaleY={interactionEnabled && isHovered ? 1.15 : 1}
    >
      {/* Outer Gold Ring */}
      <Circle
        radius={radius + 2.5}
        fill="transparent"
        stroke="#EDBB00"
        strokeWidth={1.5}
        shadowColor="#EDBB00"
        shadowBlur={isHovered ? 15 : 0}
        shadowOpacity={isHovered ? 0.9 : 0}
      />

      {/* Player Main Circle */}
      <Circle
        radius={radius}
        fill={teamColor}
        stroke="#FFFFFF"
        strokeWidth={2}
        shadowColor="black"
        shadowBlur={isHovered ? 8 : 4}
        shadowOpacity={0.4}
      />

      {/* Jersey Number */}
      <Text
        text={player.number.toString()}
        fontSize={13}
        fontStyle="bold"
        fontFamily="sans-serif"
        fill="#FFFFFF"
        align="center"
        verticalAlign="middle"
        x={-radius}
        y={-radius}
        width={radius * 2}
        height={radius * 2}
      />

      {/* Hover Name Tooltip */}
      {interactionEnabled && isHovered && (
        <Label y={-34}>
          <Tag
            fill="#0A0E1A"
            stroke="#EDBB00"
            strokeWidth={1}
            cornerRadius={6}
            pointerDirection="down"
            pointerWidth={6}
            pointerHeight={6}
            shadowColor="#EDBB00"
            shadowBlur={8}
            shadowOpacity={0.4}
          />
          <Text
            text={`${player.name} (#${player.number})`}
            fontSize={11}
            fontStyle="bold"
            fontFamily="sans-serif"
            fill="#F8FAFC"
            padding={6}
            align="center"
          />
        </Label>
      )}
    </Group>
  );
}

export default memo(PlayerNodeComponent);
