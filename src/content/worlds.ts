import type { LanguageCode } from "./types";

/** How each language looks as a "world": its colour, name, tagline and floating glyphs.
 *  `onColor` is the text colour used on top of `color`. */
export type World = {
  color: string;
  onColor: string;
  world: string;
  tagline: string;
  glyphs: string[];
};

export const WORLDS: Record<LanguageCode, World> = {
  ja: {
    color: "#e5383b",
    onColor: "#ffffff",
    world: "Kana Garden",
    tagline: "Sounds first, with romaji beside every kana.",
    glyphs: ["あ", "い", "う", "ね", "こ", "日", "本", "カ", "さ", "く", "ら", "語"],
  },
  ko: {
    color: "#2563eb",
    onColor: "#ffffff",
    world: "Hangul Builder",
    tagline: "Letters click together into syllable blocks.",
    glyphs: ["한", "국", "ㄱ", "ㄴ", "ㅏ", "어", "밥", "물", "안", "녕", "서", "울"],
  },
  fr: {
    color: "#0f9d8a",
    onColor: "#ffffff",
    world: "Café Parisien",
    tagline: "Talk your way through cafés and streets.",
    glyphs: ["é", "ç", "à", "œ", "B", "ê", "è", "ù", "â", "î", "ô", "ë"],
  },
  es: {
    color: "#db2777",
    onColor: "#ffffff",
    world: "Plaza Viva",
    tagline: "Written as it sounds. Speak from day one.",
    glyphs: ["ñ", "¿", "¡", "á", "é", "í", "ó", "ú", "ü", "Ñ", "ll", "rr"],
  },
  zh: {
    color: "#7c3aed",
    onColor: "#ffffff",
    world: "Tone Valley",
    tagline: "Every word comes with tones and pinyin.",
    glyphs: ["中", "文", "你", "好", "水", "山", "人", "口", "大", "小", "日", "月"],
  },
  en: {
    color: "#f59e0b",
    onColor: "#1d1400",
    world: "City Explorer",
    tagline: "From greetings to small talk, in pictures.",
    glyphs: ["A", "B", "C", "Q", "W", "&", "?", "!", "R", "S", "T", "Z"],
  },
};

/** Inline style that gives an element its language's colour. */
export function worldStyle(code: LanguageCode): React.CSSProperties {
  const w = WORLDS[code];
  return { "--c": w.color, "--on-c": w.onColor } as React.CSSProperties;
}
