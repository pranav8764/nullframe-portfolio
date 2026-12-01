"use client";

import type { ProjectCityBuildingKind, ProjectCityPalette, Vec3 } from "@/data/projectCityConfig";

type BlockProps = { size: Vec3; at: Vec3; color?: string; glow?: boolean };

function Block({ size, at, color = "#8d9daa", glow = false }: BlockProps) {
  return (
    <mesh castShadow={!glow} receiveShadow position={at}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={glow ? 0.24 : 0.58} metalness={glow ? 0.35 : 0.18}
        emissive={glow ? color : "#000000"} emissiveIntensity={glow ? 0.45 : 0} />
    </mesh>
  );
}

// Floor bands wrap every elevation, keeping the architecture readable throughout the tour.
function Tower({ at, width, depth, height, floors, accent, minimal = false }: {
  at: Vec3; width: number; depth: number; height: number; floors: number; accent: string; minimal?: boolean;
}) {
  return (
    <group position={at}>
      <Block size={[width, height, depth]} at={[0, height / 2, 0]} color="#244452" />
      {Array.from({ length: floors + 1 }, (_, i) => (
        <Block key={i} size={[width + 0.045, 0.035, depth + 0.045]} at={[0, height * i / floors, 0]} color="#a1afb8" />
      ))}
      {[-1, 1].map((side) => (
        <group key={side}>
          <Block size={[0.038, height, depth + 0.05]} at={[side * width / 2, height / 2, 0]} color="#b7c2c6" />
          {!minimal && [-0.25, 0, 0.25].map((x, i) => (
            <Block key={x} size={[0.018, height, 0.024]} at={[x * width, height / 2, side * (depth / 2 + 0.014)]} color="#77909e" />
          ))}
          {Array.from({ length: minimal ? 1 : floors }, (_, i) => (
            <Block key={i} size={[width * 0.25, height / floors * 0.45, 0.012]}
              at={[(i % 2 ? -0.2 : 0.2) * width, height * (i + 0.5) / floors, side * (depth / 2 + 0.009)]}
              color={i % 3 === 0 ? "#efd6a1" : accent} glow />
          ))}
        </group>
      ))}
      <Block size={[width + 0.09, 0.045, depth + 0.09]} at={[0, height + 0.03, 0]} color="#c0c9cc" />
      <Block size={[width * 0.7, 0.025, depth * 0.65]} at={[0, height + 0.065, 0]} color="#314651" />
      <Block size={[width + 0.055, 0.014, 0.018]} at={[0, height - 0.035, depth / 2 + 0.033]} color={accent} glow />
    </group>
  );
}

function Planter({ at }: { at: Vec3 }) {
  return <group position={at}>
    <Block size={[0.18, 0.075, 0.18]} at={[0, 0.0375, 0]} color="#8b9b9b" />
    <mesh position={[0, 0.17, 0]} castShadow>
      <icosahedronGeometry args={[0.12, 1]} />
      <meshStandardMaterial color="#4f8568" roughness={0.9} />
    </mesh>
  </group>;
}

export function CampusArchitecture({ kind, width, height, palette, minimal }: {
  kind: ProjectCityBuildingKind; width: number; height: number; palette: ProjectCityPalette; minimal: boolean;
}) {
  const accent = palette.accent;
  const towerProps = { accent, minimal };
  return (
    <group position={[0, -height / 2 + 0.065, 0]}>
      <Block size={[width * 2.04, 0.08, width * 1.6]} at={[0, 0, 0]} color="#34434b" />
      <Block size={[width * 1.94, 0.025, width * 1.5]} at={[0, 0.05, 0]} color="#738188" />
      <Block size={[width * 0.7, 0.03, 0.18]} at={[0, 0.045, width * 0.82]} color="#aeb7b8" />
      <Block size={[width * 0.7, 0.02, 0.14]} at={[0, 0.025, width * 0.96]} color="#738188" />

      {kind === "collaborationHub" && <>
        <Tower {...towerProps} at={[-width * 0.48, 0.065, -0.04]} width={width * 0.66} depth={width * 0.82} height={height * 0.63} floors={4} />
        <Tower {...towerProps} at={[width * 0.43, 0.065, 0.03]} width={width * 0.63} depth={width * 0.72} height={height * 0.45} floors={3} />
        <Block size={[width * 0.4, 0.16, width * 0.35]} at={[0, height * 0.35, 0]} color="#49808a" glow />
        <Block size={[width * 0.44, 0.025, width * 0.4]} at={[0, height * 0.35 + 0.09, 0]} color="#c0c9cc" />
      </>}

      {kind === "securityBastion" && <>
        <Tower {...towerProps} at={[0, 0.065, 0]} width={width * 1.2} depth={width * 0.95} height={height * 0.38} floors={3} />
        {[-1, 1].map(side => <group key={side}>
          <Block size={[width * 0.16, height * 0.51, width * 1.04]} at={[side * width * 0.56, height * 0.255 + 0.065, 0]} color="#7b8890" />
          <Block size={[0.026, height * 0.38, 0.02]} at={[side * width * 0.56, height * 0.27, width * 0.53]} color={accent} glow />
        </group>)}
        <Block size={[width * 0.62, 0.13, width * 0.45]} at={[0, height * 0.43, -0.08]} color="#354754" />
        <Block size={[width * 0.55, 0.025, width * 0.39]} at={[0, height * 0.43 + 0.075, -0.08]} color={accent} glow />
      </>}

      {kind === "analysisTower" && <>
        <Tower {...towerProps} at={[0, 0.065, 0]} width={width * 1.08} depth={width * 0.95} height={height * 0.23} floors={2} />
        <Tower {...towerProps} at={[-0.04, height * 0.23 + 0.11, -0.035]} width={width * 0.76} depth={width * 0.68} height={height * 0.42} floors={4} />
        <Block size={[width * 0.36, 0.12, width * 0.36]} at={[-0.04, height * 0.65 + 0.22, -0.035]} color="#758591" />
        <mesh position={[-0.04, height * 0.65 + 0.33, -0.035]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[width * 0.22, 0.018, 8, 32]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.6} />
        </mesh>
      </>}

      {kind === "wellnessDome" && <>
        <mesh castShadow receiveShadow position={[0, height * 0.13 + 0.065, 0]}>
          <cylinderGeometry args={[width * 0.58, width * 0.66, height * 0.26, 32]} />
          <meshStandardMaterial color="#9bafa7" roughness={0.65} />
        </mesh>
        <mesh position={[0, height * 0.26 + 0.07, 0]}>
          <cylinderGeometry args={[width * 0.69, width * 0.69, 0.045, 32]} />
          <meshStandardMaterial color="#cfdbce" roughness={0.6} />
        </mesh>
        <mesh castShadow position={[0, height * 0.26 + 0.09, 0]}>
          <sphereGeometry args={[width * 0.57, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#4a978a" metalness={0.32} roughness={0.22} />
        </mesh>
        {[0, Math.PI / 3, Math.PI * 2 / 3].map(angle => <mesh key={angle} position={[0, height * 0.26 + 0.09, 0]} rotation={[0, angle, 0]}>
          <torusGeometry args={[width * 0.576, 0.012, 6, 32, Math.PI]} />
          <meshStandardMaterial color="#d4e2ce" roughness={0.5} />
        </mesh>)}
        {!minimal && [-1, 1].map(side => <Planter key={side} at={[side * width * 0.78, 0.07, width * 0.4]} />)}
      </>}

      {kind === "controlSpire" && <>
        <Tower {...towerProps} at={[0, 0.065, 0]} width={width * 1.04} depth={width * 0.94} height={height * 0.19} floors={2} />
        <Tower {...towerProps} at={[0, height * 0.19 + 0.11, -0.03]} width={width * 0.55} depth={width * 0.53} height={height * 0.47} floors={5} />
        <Tower {...towerProps} at={[0, height * 0.66 + 0.14, -0.03]} width={width * 0.91} depth={width * 0.78} height={height * 0.1} floors={1} />
        <Block size={[0.025, height * 0.18, 0.025]} at={[0, height * 0.85 + 0.2, -0.03]} color="#b8c6d0" />
        <mesh position={[0, height * 0.94 + 0.2, -0.03]}>
          <sphereGeometry args={[0.035, 12, 8]} />
          <meshBasicMaterial color={accent} />
        </mesh>
      </>}

      {kind === "mobilityTerminal" && <>
        <Tower {...towerProps} at={[0, 0.065, -width * 0.23]} width={width * 1.48} depth={width * 0.62} height={height * 0.26} floors={2} />
        <Block size={[width * 1.65, 0.045, width * 0.7]} at={[0, height * 0.26 + 0.12, width * 0.24]} color="#ced0c7" />
        {[-0.65, 0.65].map(x => <Block key={x} size={[0.035, height * 0.26, 0.035]} at={[x * width, height * 0.13 + 0.07, width * 0.52]} color="#a5b2b5" />)}
        {!minimal && [-0.45, 0, 0.45].map(x => <group key={x} position={[x * width, 0.085, width * 0.31]}>
          <Block size={[width * 0.27, 0.016, width * 0.4]} at={[0, 0, 0]} color="#40535e" />
          <Block size={[0.025, 0.17, 0.045]} at={[0, 0.08, -width * 0.12]} color={accent} glow />
        </group>)}
        <Block size={[width * 1.4, 0.022, 0.026]} at={[0, height * 0.26 + 0.12, width * 0.6]} color={accent} glow />
      </>}

      {/* The entrance faces the approaching camera and gives every model a human scale. */}
      {kind !== "mobilityTerminal" && <>
        <Block size={[width * 0.25, 0.23, 0.055]} at={[0, 0.18, width * 0.5]} color="#234553" />
        <Block size={[0.012, 0.23, 0.065]} at={[0, 0.18, width * 0.5]} color="#d1d6d0" />
        <Block size={[width * 0.49, 0.025, width * 0.34]} at={[0, 0.31, width * 0.5]} color="#ccd2cf" />
        <Block size={[width * 0.4, 0.012, 0.02]} at={[0, 0.29, width * 0.65]} color="#ffe0aa" glow />
      </>}
      {!minimal && <Planter at={[-width * 0.81, 0.07, -width * 0.57]} />}
    </group>
  );
}
