"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, MeshDistortMaterial, RoundedBox, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { loadCjkFonts } from "@/lib/cjk-fonts";

export type Glyph = { ch: string; color: string; ink?: string };

const reduced = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

function glyphTexture(ch: string, ink = "#ffffff") {
  const s = 256;
  const c = document.createElement("canvas");
  c.width = c.height = s;
  const g = c.getContext("2d")!;
  g.fillStyle = ink;
  g.font = `700 ${ch.length > 1 ? 110 : 150}px "Noto Sans JP", "Noto Sans KR", "Noto Sans SC", Outfit, sans-serif`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(ch, s / 2, s / 2 + 8);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/** A floating glossy tile with a glyph printed on both faces. */
function Tile({ ch, color, ink, position, scale = 1 }: Glyph & { position: [number, number, number]; scale?: number }) {
  const tex = useMemo(() => glyphTexture(ch, ink), [ch, ink]);
  useEffect(() => () => tex.dispose(), [tex]);
  return (
    <Float speed={reduced ? 0 : 1.6} rotationIntensity={reduced ? 0 : 1.1} floatIntensity={reduced ? 0 : 1.4}>
      <group position={position} scale={scale}>
        <RoundedBox args={[1, 1, 0.28]} radius={0.12} smoothness={4}>
          <meshPhysicalMaterial color={color} roughness={0.25} metalness={0.1} clearcoat={1} clearcoatRoughness={0.2} />
        </RoundedBox>
        <mesh position={[0, 0, 0.145]}>
          <planeGeometry args={[0.9, 0.9]} />
          <meshBasicMaterial map={tex} transparent toneMapped={false} />
        </mesh>
        <mesh position={[0, 0, -0.145]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[0.9, 0.9]} />
          <meshBasicMaterial map={tex} transparent toneMapped={false} />
        </mesh>
      </group>
    </Float>
  );
}

/** Spins slowly and leans toward the pointer. */
function Rig({ children, spin }: { children: React.ReactNode; spin: number }) {
  const g = useRef<THREE.Group>(null);
  useFrame((state, dt) => {
    if (!g.current) return;
    if (!reduced) g.current.rotation.y += dt * spin;
    const { x, y } = state.pointer;
    g.current.rotation.x = THREE.MathUtils.lerp(g.current.rotation.x, -y * 0.25, 0.05);
    g.current.position.x = THREE.MathUtils.lerp(g.current.position.x, x * 0.4, 0.05);
  });
  return <group ref={g}>{children}</group>;
}

function Core({ color }: { color: string }) {
  const ring = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (ring.current && !reduced) ring.current.rotation.z += dt * 0.4;
  });
  return (
    <group>
      <mesh>
        <icosahedronGeometry args={[1.25, 24]} />
        <MeshDistortMaterial color={color} distort={reduced ? 0 : 0.35} speed={2} roughness={0.15} metalness={0.2} />
      </mesh>
      <group ref={ring} rotation={[1.2, 0.3, 0]}>
        <mesh>
          <torusGeometry args={[2.1, 0.025, 16, 160]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.55} />
        </mesh>
        <mesh rotation={[0.4, 0.9, 0]}>
          <torusGeometry args={[2.5, 0.015, 16, 160]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.3} />
        </mesh>
      </group>
    </group>
  );
}

/** The animation loop ends while paused and doesn't restart by itself, so ask for a frame when the scene is visible again. */
function Resume({ on }: { on: boolean }) {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    if (on) invalidate();
  }, [on, invalidate]);
  return null;
}

/** Glyph tiles placed on a sphere around a morphing core. */
export default function GlyphScene({
  glyphs,
  core = "#ffffff",
  radius = 3.4,
  spin = 0.12,
  camZ = 9,
}: {
  glyphs: Glyph[];
  core?: string;
  radius?: number;
  spin?: number;
  camZ?: number;
}) {
  const [fontsReady, setFontsReady] = useState(false);
  useEffect(() => {
    let live = true;
    const fams = ['700 64px "Noto Sans JP"', '700 64px "Noto Sans KR"', '700 64px "Noto Sans SC"', "700 64px Outfit"];
    loadCjkFonts()
      .then(() => Promise.all(fams.map((f) => document.fonts?.load(f).catch(() => null))))
      .finally(() => live && setFontsReady(true));
    return () => {
      live = false;
    };
  }, []);

  // Drawing stops while the scene is scrolled out of view, so the rest of the page stays smooth.
  const box = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const watch = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    if (box.current) watch.observe(box.current);
    return () => watch.disconnect();
  }, []);

  const placed = useMemo(() => {
    const n = glyphs.length;
    return glyphs.map((gl, i) => {
      const y = 1 - (i / Math.max(1, n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = i * Math.PI * (3 - Math.sqrt(5));
      return {
        ...gl,
        position: [Math.cos(t) * r * radius, y * radius * 0.7, Math.sin(t) * r * radius] as [number, number, number],
        scale: 0.75 + ((i * 37) % 10) / 25,
      };
    });
  }, [glyphs, radius]);

  return (
    <div ref={box} style={{ width: "100%", height: "100%" }}>
    <Canvas dpr={[1, 1.5]} frameloop={visible ? "always" : "never"} camera={{ position: [0, 0, camZ], fov: 45 }} gl={{ antialias: true, alpha: true }}>
      <Resume on={visible} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 6, 5]} intensity={1.6} />
      <pointLight position={[-5, -3, 2]} intensity={30} color="#ffd6a5" />
      <Rig spin={spin}>
        <Core color={core} />
        {fontsReady && placed.map((p, i) => <Tile key={p.ch + i} {...p} />)}
      </Rig>
      {!reduced && <Sparkles count={60} scale={[12, 8, 6]} size={2.2} speed={0.4} color="#ffffff" opacity={0.6} />}
    </Canvas>
    </div>
  );
}
