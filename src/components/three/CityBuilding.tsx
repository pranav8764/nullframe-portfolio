"use client";

import { Html } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef, useState, useEffect, type RefObject } from "react";
import type { Group } from "three";
import { CampusArchitecture } from "./CampusArchitecture";
import type {
  ProjectCityBuildingKind,
  ProjectCityPalette,
  Vec3
} from "@/data/projectCityConfig";

type CityBuildingProps = {
  buildingType: ProjectCityBuildingKind;
  htmlPortal?: RefObject<HTMLElement | null>;
  label: string;
  labelPosition: Vec3;
  labelsVisible: boolean;
  minimal?: boolean;
  onOpen?: () => void;
  palette: ProjectCityPalette;
  projectId: string;
  status: string;
  position: Vec3;
  height: number;
  width?: number;
  progress: number;
};

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

function hexToRgba(hex: string, alpha: number) {
  const value = hex.replace("#", "");
  const bigint = Number.parseInt(value, 16);
  const red = (bigint >> 16) & 255;
  const green = (bigint >> 8) & 255;
  const blue = bigint & 255;
  return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
}

export function CityBuilding({
  buildingType,
  htmlPortal,
  label,
  labelPosition,
  labelsVisible,
  minimal = false,
  onOpen,
  palette,
  projectId,
  status,
  position,
  height,
  width = 0.72,
  progress
}: CityBuildingProps) {
  const groupRef = useRef<Group>(null);
  const [hovered, setHovered] = useState(false);
  const hoverScaleRef = useRef(1.0);
  const reveal = clamp01((progress - 0.06) / 0.08);
  const materials = palette;

  useEffect(() => {
    if (hovered) {
      document.body.style.cursor = "pointer";
    } else {
      document.body.style.cursor = "default";
    }
    return () => {
      document.body.style.cursor = "default";
    };
  }, [hovered]);

  useFrame(({ invalidate }) => {
    if (groupRef.current) {
      groupRef.current.position.y = position[1] + reveal * height * 0.5;
      const targetScale = hovered ? 1.04 : 1.0;
      hoverScaleRef.current += (targetScale - hoverScaleRef.current) * 0.16;
      if (Math.abs(targetScale - hoverScaleRef.current) > 0.0001) invalidate();
      const currentScale = reveal * hoverScaleRef.current;
      groupRef.current.scale.set(currentScale, currentScale, currentScale);
    }
  });

  const Sign = ({ text, pos }: { text: string; pos: Vec3 }) =>
    reveal < 0.3 || !labelsVisible ? null : (
      <Html
        center
        portal={htmlPortal as RefObject<HTMLElement> | undefined}
        position={pos}
        zIndexRange={[50, 40]}
        style={{ pointerEvents: "auto" }}
      >
        <button
          aria-label={`Open ${text} project journey`}
          className="group relative w-36 cursor-pointer rounded-lg border bg-slate-950/90 px-3 py-2.5 text-center font-mono shadow-[0_0_24px_rgba(0,0,0,0.8)] backdrop-blur-sm transition duration-200 hover:-translate-y-1 hover:shadow-[0_0_36px_rgba(0,0,0,0.9)] focus-visible:outline focus-visible:outline-2"
          data-testid={`journey-hotspot-${projectId}`}
          style={{
            borderColor: hexToRgba(materials.accent, 0.85),
            boxShadow: `0 8px 24px rgba(0,0,0,0.3), inset 0 1px 0 ${hexToRgba(materials.accent, 0.12)}`,
            outlineColor: materials.accent
          }}
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onOpen?.();
          }}
          onPointerDown={(event) => event.stopPropagation()}
        >
          <span
            className="block text-[0.7rem] font-bold uppercase tracking-[0.14em] leading-snug text-null-text"
          >
            {text}
          </span>
          <span
            className="mx-auto mt-1.5 block h-px w-10 transition-all duration-300 group-hover:w-16"
            style={{ backgroundColor: materials.accent }}
          />
          <span className="mt-1.5 block truncate text-[0.55rem] uppercase tracking-wider opacity-80 text-null-muted">
            {status}
          </span>
        </button>
      </Html>
    );

  return (
    <group
      position={[position[0], position[1], position[2]]}
      ref={groupRef}
      onClick={(event) => {
        event.stopPropagation();
        onOpen?.();
      }}
      onPointerOver={(event) => {
        event.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={(event) => {
        event.stopPropagation();
        setHovered(false);
      }}
    >
      <CampusArchitecture kind={buildingType} width={width} height={height} palette={palette} minimal={minimal} />
      <Sign text={label} pos={labelPosition} />
    </group>
  );
}
