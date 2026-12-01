"use client";

import { Billboard } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { CanvasTexture, Color, Group, InstancedMesh, Object3D, SRGBColorSpace } from "three";
import type { ValleyEntry } from "@/data/valley";

type V3 = [number, number, number];
export function Block({ at, size, color = "#f7f5ec", rotation = 0 }: { at: V3; size: V3; color?: string; rotation?: number }) {
  return <mesh position={at} rotation={[0, rotation, 0]} castShadow receiveShadow>
    <boxGeometry args={size} />
    <meshStandardMaterial color={color} roughness={0.72} metalness={0.08} />
  </mesh>;
}

function Windows({ width, height, depth, floors = 4 }: { width: number; height: number; depth: number; floors?: number }) {
  const ref = useRef<InstancedMesh>(null);
  const count = floors * 12;
  useLayoutEffect(() => {
    if (!ref.current) return;
    const dummy = new Object3D();
    let i = 0;
    for (let floor = 0; floor < floors; floor++) {
      for (const side of [-1, 1]) {
        for (let column = 0; column < 3; column++) {
          const offset = (column - 1) * 0.27;
          dummy.position.set(offset * width, height * (floor + 0.5) / floors, side * (depth / 2 + 0.008));
          dummy.scale.set(width * 0.19, height / floors * 0.57, 0.018);
          dummy.updateMatrix();
          ref.current.setMatrixAt(i, dummy.matrix);
          ref.current.setColorAt(i++, new Color(floor === 1 && column === 2 ? "#ebd3a0" : "#70949f"));
          dummy.position.set(side * (width / 2 + 0.008), height * (floor + 0.5) / floors, offset * depth);
          dummy.scale.set(0.018, height / floors * 0.57, depth * 0.19);
          dummy.updateMatrix();
          ref.current.setMatrixAt(i, dummy.matrix);
          ref.current.setColorAt(i++, new Color(column === 0 ? "#91acaf" : "#638893"));
        }
      }
    }
    ref.current.instanceMatrix.needsUpdate = true;
    if (ref.current.instanceColor) ref.current.instanceColor.needsUpdate = true;
  }, [width, height, depth, floors]);
  return <instancedMesh ref={ref} args={[undefined, undefined, count]}>
    <boxGeometry args={[1, 1, 1]} /><meshStandardMaterial roughness={0.28} metalness={0.2} />
  </instancedMesh>;
}

function Office({ at = [0, 0, 0], width = 1.25, depth = 1, height, color, floors = 4 }: {
  at?: V3; width?: number; depth?: number; height: number; color: string; floors?: number;
}) {
  return <group position={at}>
    <Block at={[0, height / 2, 0]} size={[width, height, depth]} />
    <Windows width={width} height={height} depth={depth} floors={floors} />
    {Array.from({ length: floors + 1 }, (_, i) => <Block key={i} at={[0, height * i / floors, 0]} size={[width + 0.05, 0.035, depth + 0.05]} color="#dde0d6" />)}
    <Block at={[0, height + 0.06, 0]} size={[width + 0.16, 0.12, depth + 0.16]} color={color} />
    <Block at={[0, height + 0.14, 0]} size={[width * 0.6, 0.035, depth * 0.55]} color="#cad0cb" />
    <Block at={[0, 0.18, depth / 2 + 0.025]} size={[width * 0.23, 0.36, 0.04]} color="#345a64" />
    <Block at={[0, 0.38, depth / 2 + 0.13]} size={[width * 0.45, 0.045, 0.3]} color={color} />
  </group>;
}

export function Tree({ at, scale = 1 }: { at: V3; scale?: number }) {
  return <group position={at} scale={scale}>
    <Block at={[0, 0.16, 0]} size={[0.055, 0.32, 0.055]} color="#96715a" />
    <mesh position={[0, 0.42, 0]} castShadow><icosahedronGeometry args={[0.24, 1]} /><meshStandardMaterial color="#71a582" roughness={1} /></mesh>
    <mesh position={[0.05, 0.57, 0]} castShadow><icosahedronGeometry args={[0.16, 1]} /><meshStandardMaterial color="#8ab792" roughness={1} /></mesh>
  </group>;
}

function RooftopSign({ name, color, y }: { name: string; color: string; y: number }) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 768; canvas.height = 192;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#fffdf5"; ctx.fillRect(0, 0, 768, 192);
    ctx.fillStyle = color; ctx.fillRect(0, 0, 20, 192);
    ctx.fillStyle = "#34473f";
    ctx.font = "700 84px Arial, sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(name, 392, 103, 685);
    const map = new CanvasTexture(canvas); map.colorSpace = SRGBColorSpace;
    return map;
  }, [name, color]);
  useEffect(() => () => texture.dispose(), [texture]);
  return <>
    <Block at={[-0.38, y - 0.16, 0]} size={[0.028, 0.35, 0.028]} color="#78878b" />
    <Block at={[0.38, y - 0.16, 0]} size={[0.028, 0.35, 0.028]} color="#78878b" />
    <Billboard position={[0, y, 0]}>
      <mesh><planeGeometry args={[1.95, 0.49]} /><meshBasicMaterial map={texture} toneMapped={false} /></mesh>
    </Billboard>
  </>;
}

export function ValleyBuilding({ entry, index, reducedMotion, onOpen, onHover }: {
  entry: ValleyEntry; index: number; reducedMotion: boolean;
  onOpen: (entry: ValleyEntry) => void; onHover: (entry: ValleyEntry | null) => void;
}) {
  const group = useRef<Group>(null);
  const [hovered, setHovered] = useState(false);
  const elapsed = useRef(0);
  const { height: h, color: c, architecture: kind } = entry;
  useFrame((_, delta) => {
    if (!group.current) return;
    elapsed.current += delta;
    const t = reducedMotion ? 1 : Math.max(0, Math.min(1, (elapsed.current - index * 0.055) / 0.8));
    const reveal = 1 - Math.pow(1 - t, 3);
    group.current.scale.y = Math.max(0.001, reveal);
    group.current.position.y += ((hovered ? 0.1 : 0) - group.current.position.y) * 0.12;
  });
  return <group position={entry.position}>
    <group ref={group} onClick={e => {e.stopPropagation(); onOpen(entry);}}
      onPointerOver={e => {e.stopPropagation();setHovered(true);onHover(entry);}}
      onPointerOut={() => {setHovered(false);onHover(null);}}>
      <Block at={[0, 0.07, 0]} size={[2.52, 0.14, 2.45]} color={hovered ? "#e1dbc0" : "#e6e4d8"} />
      <Block at={[0, 0.15, 0]} size={[2.3, 0.025, 2.22]} color="#cbd6bd" />
      <group position={[0, 0.17, 0]}>
        {kind === "warehouse" && <>
          <Office height={h * 0.55} width={1.8} depth={1.35} color={c} floors={2} />
          {[-0.55, 0, 0.55].map(x => <group key={x} position={[x, h * 0.55 + 0.12, 0]}>
            <mesh rotation={[0, 0, Math.PI / 4]} castShadow><boxGeometry args={[0.42, 0.42, 1.34]} /><meshStandardMaterial color={c} roughness={0.8} /></mesh>
          </group>)}
          <Block at={[-0.65, h * 0.8, -0.42]} size={[0.16, h * 0.4, 0.16]} color="#d6c4ac" />
          <Block at={[0.48, 0.12, 0.93]} size={[0.8, 0.24, 0.27]} color="#5e9496" />
        </>}
        {kind === "spire" && <>
          <Office height={h * 0.18} width={1.55} depth={1.32} color={c} floors={2} />
          <Office at={[0, h * 0.18 + 0.12, 0]} height={h * 0.54} width={0.78} depth={0.78} color={c} floors={5} />
          <Office at={[0, h * 0.72 + 0.25, 0]} height={h * 0.12} width={1.2} depth={1.05} color={c} floors={1} />
          <Block at={[0, h * 0.97, 0]} size={[0.04, 0.5, 0.04]} color="#535f75" />
        </>}
        {kind === "twins" && <>
          <Office at={[-0.54, 0, -0.08]} height={h} width={0.76} depth={1.1} color={c} floors={5} />
          <Office at={[0.54, 0, 0.1]} height={h * 0.73} width={0.76} depth={1.1} color={c} floors={4} />
          <Block at={[0, h * 0.5, 0.1]} size={[0.42, 0.24, 0.48]} color="#91bcc4" />
          <Block at={[0, h * 0.5 + 0.13, 0.1]} size={[0.46, 0.025, 0.5]} color="#f4f3e9" />
        </>}
        {kind === "fortress" && <>
          <Office height={h * 0.65} width={1.65} depth={1.25} color={c} floors={3} />
          {[-1, 1].map(s => <Office key={s} at={[s * 0.72, 0, 0.45]} height={h} width={0.43} depth={0.45} color={c} floors={4} />)}
          <Block at={[0, h * 0.75, -0.1]} size={[0.55, 0.22, 0.55]} color={c} />
        </>}
        {kind === "terminal" && <>
          <Office at={[0, 0, -0.34]} height={h * 0.7} width={1.85} depth={0.75} color={c} floors={2} />
          <Block at={[0, h * 0.7 + 0.1, 0.33]} size={[2.1, 0.12, 1]} color={c} />
          {[-0.85, 0.85].map(x => <Block key={x} at={[x, h * 0.35, 0.68]} size={[0.05, h * 0.7, 0.05]} color="#dedacf" />)}
          {[-0.6, 0, 0.6].map(x => <Block key={x} at={[x, 0.018, 0.55]} size={[0.035, 0.02, 0.65]} color="#ffffff" />)}
        </>}
        {kind === "garden" && <>
          <mesh position={[0, 0.35, 0]} castShadow><cylinderGeometry args={[0.83, 0.92, 0.7, 32]} /><meshStandardMaterial color="#f5eddb" /></mesh>
          <mesh position={[0, 0.72, 0]} castShadow><cylinderGeometry args={[0.99, 0.99, 0.08, 32]} /><meshStandardMaterial color={c} /></mesh>
          <mesh position={[0, 0.78, 0]} castShadow><sphereGeometry args={[0.8, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#8dc1ac" roughness={0.25} metalness={0.12} /></mesh>
          {[0, 1.05, 2.1].map(a => <mesh key={a} position={[0, 0.78, 0]} rotation={[0, a, 0]}><torusGeometry args={[0.81, 0.018, 5, 32, Math.PI]} /><meshStandardMaterial color="#f3f0da" /></mesh>)}
          <Block at={[0, 0.2, 0.89]} size={[0.34, 0.4, 0.04]} color="#47786c" />
        </>}
        {kind === "terraces" && <>
          {[0, 1, 2].map(i => <Office key={i} at={[-0.4 + i * 0.42, i * h * 0.23, -i * 0.13]} height={h * 0.45} width={1.35 - i * 0.22} depth={1.25 - i * 0.17} color={c} floors={2} />)}
        </>}
        {kind === "gallery" && <>
          <Office height={h * 0.66} width={1.6} depth={1.25} color={c} floors={2} />
          {["#d66f66", "#ddb54b", "#78a5a1", "#7489b1"].map((color, i) => <Block key={color} at={[-0.63 + i * 0.42, h * 0.45, 0.66]} size={[0.2, h * 0.6, 0.07]} color={color} />)}
          <mesh position={[0, h * 0.85, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.38, 0.09, 8, 32]} /><meshStandardMaterial color="#e9b14d" /></mesh>
        </>}
        {kind === "headquarters" && <>
          <Office height={h * 0.8} width={1.4} depth={1.2} color={c} floors={6} />
          <Office at={[0.58, 0, 0.36]} height={h * 0.42} width={0.8} depth={0.95} color={c} floors={3} />
          <Block at={[-0.7, h * 0.4, 0.1]} size={[0.12, h * 0.86, 1.2]} color={c} />
          <Block at={[0, h * 0.92, 0]} size={[0.72, h * 0.2, 0.72]} color="#dfe5df" />
        </>}
        {kind === "lab" && <>
          <Office height={h * 0.6} width={1.65} depth={1.35} color={c} floors={3} />
          <Office at={[0, h * 0.6 + 0.12, 0]} height={h * 0.2} width={0.95} depth={0.85} color={c} floors={1} />
          <Block at={[0, 0.6, 0.72]} size={[0.13, 0.52, 0.08]} color={c} />
          <Block at={[0, 0.6, 0.73]} size={[0.5, 0.13, 0.08]} color={c} />
        </>}
        {kind === "office" && <>
          <Office height={h * 0.75} width={1.4} depth={1.2} color={c} floors={4} />
          <Office at={[0.47, 0, 0.36]} height={h * 0.4} width={0.85} depth={1.15} color={c} floors={2} />
          <Block at={[0, h * 0.82, 0]} size={[0.65, 0.22, 0.65]} color={c} />
        </>}
        <Tree at={[-0.98, 0, -0.84]} scale={0.65} />
        <Tree at={[1.0, 0, 0.77]} scale={0.6} />
        <RooftopSign name={entry.shortName} color={c} y={h + 0.53} />
      </group>
    </group>
  </group>;
}
