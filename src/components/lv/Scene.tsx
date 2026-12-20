"use client";

import dynamic from "next/dynamic";
import type { Glyph } from "./GlyphScene";

/** The 3D glyph scene, loaded only in the browser. */
const GlyphScene = dynamic(() => import("./GlyphScene"), {
  ssr: false,
  loading: () => <div className="scene-fallback" />,
});

export function Scene(props: { glyphs: Glyph[]; core?: string; radius?: number; spin?: number; camZ?: number }) {
  return <GlyphScene {...props} />;
}
