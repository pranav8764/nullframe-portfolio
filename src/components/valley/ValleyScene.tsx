"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Center, OrbitControls, Text3D } from "@react-three/drei";
import { Suspense, Component, useEffect, useRef, useState, type ReactNode } from "react";
import type { Group, OrthographicCamera } from "three";
import { valleyEntries, type ValleyEntry } from "@/data/valley";
import { Block, Tree, ValleyBuilding } from "./ValleyBuildings";

class SceneBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

function Framing() {
  const { camera, size, invalidate } = useThree();
  useEffect(() => {
    const ortho = camera as OrthographicCamera;
    ortho.zoom = Math.min(size.width / 21.8, size.height / 13.8);
    ortho.updateProjectionMatrix();
    invalidate();
  }, [camera, size, invalidate]);
  return null;
}

function Car({ start, color, moving }: { start: number; color: string; moving: boolean }) {
  const ref = useRef<Group>(null);
  useFrame(({clock}) => { if (ref.current && moving) ref.current.position.x = ((clock.elapsedTime * 0.42 + start + 9) % 18) - 9; });
  return <group ref={ref} position={[start, 0.19, 1.58]}>
    <Block at={[0, 0, 0]} size={[0.42, 0.13, 0.22]} color={color} />
    <Block at={[-0.03, 0.1, 0]} size={[0.21, 0.1, 0.19]} color="#d3e2df" />
    {[-0.14, 0.14].map(x => <Block key={x} at={[x, -0.055, 0]} size={[0.075, 0.095, 0.255]} color="#465157" />)}
  </group>;
}

function Landscape({ moving }: { moving: boolean }) {
  return <group>
    <Block at={[0, -0.25, 0]} size={[19.4, 0.45, 12.3]} color="#d5d7c0" />
    <Block at={[0, -0.01, 0]} size={[19.3, 0.04, 12.2]} color="#c6d7b7" />
    {/* Continuous boulevards join every campus; quiet sidewalks frame the lots. */}
    {[-4.65, -1.55, 1.55, 4.65].map(z => <group key={z}>
      <Block at={[0, 0.035, z]} size={[18.3, 0.04, 0.58]} color="#90999a" />
      <Block at={[0, 0.036, z - 0.36]} size={[18.3, 0.035, 0.1]} color="#eeeade" />
      <Block at={[0, 0.036, z + 0.36]} size={[18.3, 0.035, 0.1]} color="#eeeade" />
      {Array.from({length: 27}, (_, i) => <Block key={i} at={[-8.7 + i * 0.66, 0.063, z]} size={[0.28, 0.01, 0.023]} color="#f4efd6" />)}
    </group>)}
    {[-8.12, -4.87, -1.62, 1.62, 4.87, 8.12].map(x => <group key={x}>
      <Block at={[x, 0.04, 0]} size={[0.52, 0.045, 9.9]} color="#90999a" />
      {Array.from({length: 15}, (_, i) => <Block key={i} at={[x, 0.068, -4.6 + i * 0.65]} size={[0.025, 0.01, 0.26]} color="#f4efd6" />)}
      {[-1.55, 1.55].map(z => <group key={z}>
        {[-0.18, -0.06, 0.06, 0.18].map(dx => <Block key={dx} at={[x + dx, 0.07, z + 0.44]} size={[0.06, 0.012, 0.21]} color="#faf5e6" />)}
      </group>)}
    </group>)}
    <group position={[0, 0.08, 5.45]}>
      <Block at={[0, 0.15, 0]} size={[5.2, 0.3, 0.55]} color="#ebe4d2" />
      <Suspense fallback={null}>
        <Center position={[0, 0.66, 0]}>
          <Text3D font="/fonts/helvetiker-bold.json" size={0.62} height={0.13} bevelEnabled bevelSize={0.008} bevelThickness={0.008} curveSegments={3}>
            THE VALLEY
            <meshStandardMaterial color="#be654a" roughness={0.65} />
          </Text3D>
        </Center>
      </Suspense>
    </group>
    {/* Small parks and low residential blocks make this a valley rather than a row of towers. */}
    {[-6.5, 6.5].map(x => <group key={x}>
      <Block at={[x, 0.02, 3.1]} size={[2.5, 0.05, 2.3]} color="#a8c798" />
      <Block at={[x, 0.06, 3.1]} size={[0.24, 0.03, 2.3]} color="#e9ddbf" />
      {[-0.7, 0.65].flatMap(dx => [-0.7, 0.65].map(dz => <Tree key={`${dx}-${dz}`} at={[x + dx, 0.07, 3.1 + dz]} scale={1.05} />))}
      <group position={[x, 0, -3.1]}>
        <Block at={[0, 0.23, 0]} size={[1.5, 0.46, 1]} color="#efe5d2" />
        <mesh position={[0, 0.64, 0]} rotation={[0, Math.PI / 4, 0]} castShadow><coneGeometry args={[1.08, 0.47, 4]} /><meshStandardMaterial color="#ad7358" /></mesh>
        <Block at={[0, 0.16, 0.51]} size={[0.2, 0.32, 0.02]} color="#62868a" />
        <Tree at={[-1, 0, 0.6]} scale={0.85} />
      </group>
    </group>)}
    {Array.from({length: 13}, (_,i) => <Tree key={i} at={[-8.8 + i * 1.45, 0.03, -5.5]} scale={0.8 + (i % 3) * 0.17} />)}
    {[-8, -6, 6, 8].map((x,i) => <Tree key={x} at={[x, 0.03, 5.55]} scale={0.75 + (i % 2) * 0.25} />)}
    <Car start={-6} color="#d57860" moving={moving} />
    <Car start={2} color="#e9c56b" moving={moving} />
    <group position={[5.1, 0.18, -1.55]} rotation={[0, Math.PI, 0]}>
      <Block at={[0, 0, 0]} size={[0.65, 0.22, 0.24]} color="#f0e8d5" />
      <Block at={[0.2, 0.04, 0]} size={[0.2, 0.14, 0.25]} color="#6b9ca4" />
    </group>
  </group>;
}

function MapFallback({ onOpen }: { onOpen: (entry: ValleyEntry) => void }) {
  return <div className="valley-map-fallback" data-testid="city-fallback">
    <span className="v-eyebrow">The valley directory</span>
    <p>Explore the projects and teams that make up this city.</p>
    <div>{valleyEntries.map(entry => <button key={entry.id} onClick={() => onOpen(entry)} type="button" style={{borderLeftColor:entry.color}}>
      <strong>{entry.shortName}</strong><span>{entry.kind === "project" ? entry.category : "Work experience"}</span>
    </button>)}</div>
  </div>;
}

export default function ValleyScene({ onOpen, reducedMotion, paused, active, resetKey }: {
  onOpen: (entry: ValleyEntry) => void; reducedMotion: boolean; paused: boolean; active: boolean; resetKey: number;
}) {
  const [available, setAvailable] = useState<boolean | null>(null);
  const [hovered, setHovered] = useState<ValleyEntry | null>(null);
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(max-width: 760px)");
    const update = () => setCompact(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    const canvas = document.createElement("canvas");
    try {
      const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
      setAvailable(Boolean(gl));
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch { setAvailable(false); }
  }, []);
  const fallback = <MapFallback onOpen={onOpen} />;
  if (available === false) return fallback;
  if (available === null) return <div className="city-loading">Opening the valley…</div>;
  const moving = active && !paused && !reducedMotion;
  return <SceneBoundary fallback={fallback}>
    <div className="valley-canvas" style={{cursor:hovered ? "pointer" : "grab"}} data-testid="new-city-scene">
      <Canvas key={resetKey} orthographic shadows dpr={compact ? [1, 1] : [1, 1.5]} frameloop={moving ? "always" : "demand"}
        camera={{position:[15, 15, 19], zoom:42, near:0.1, far:100}}
        gl={{antialias:true, alpha:true, powerPreference:"low-power"}}
        onCreated={({gl}) => { gl.domElement.addEventListener("webglcontextlost", () => setAvailable(false), {once:true}); }}>
        <Framing />
        <ambientLight intensity={0.8} />
        <hemisphereLight args={["#fff6df", "#a7b5a0", 0.9]} />
        <directionalLight position={[-8, 16, 9]} intensity={2.3} color="#fff0d9" castShadow
          shadow-mapSize={compact ? [1024,1024] : [2048,2048]} shadow-camera-left={-16} shadow-camera-right={16}
          shadow-camera-top={13} shadow-camera-bottom={-13} shadow-normalBias={0.045} />
        <directionalLight position={[10, 8, -5]} intensity={1.1} color="#d5eaf0" />
        <group position={[0, -0.8, 0]}>
          <Landscape moving={moving} />
          {valleyEntries.map((entry,i) => <ValleyBuilding key={entry.id} entry={entry} index={i} reducedMotion={reducedMotion || paused} onOpen={onOpen} onHover={setHovered} />)}
        </group>
        <OrbitControls key={resetKey} makeDefault enabled={!compact} target={[0, 0.5, 0]} enableZoom={false} enablePan={false}
          minPolarAngle={0.57} maxPolarAngle={1.05} minAzimuthAngle={-0.65} maxAzimuthAngle={1.0}
          enableDamping={!reducedMotion} />
      </Canvas>
      <div className={`city-hover-label ${hovered ? "is-visible" : ""}`} aria-hidden="true">
        <span style={{background:hovered?.color}} />{hovered?.name ?? "Explore a building"}<small>Open story ↗</small>
      </div>
    </div>
  </SceneBoundary>;
}
