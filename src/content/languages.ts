import type { Language, LanguageCode } from "./types";

/** Add a language by adding an entry here plus its course file. */
export const LANGUAGES: Language[] = [
  {
    code: "fr",
    name: "French",
    nativeName: "Français",
    glyph: "é",
    ttsLocale: "fr-FR",
    romanization: null,
    script: "Latin alphabet",
    description: "Spoken across Europe, Africa and Canada. Many words look familiar to English speakers; the sounds take practice.",
    level: "Beginner (A1)",
  },
  {
    code: "es",
    name: "Spanish",
    nativeName: "Español",
    glyph: "ñ",
    ttsLocale: "es-ES",
    romanization: null,
    script: "Latin alphabet",
    description: "Spoken in Spain and most of Latin America. Written almost exactly as it sounds, which makes a quick start.",
    level: "Beginner (A1)",
  },
  {
    code: "ko",
    name: "Korean",
    nativeName: "한국어",
    glyph: "한",
    ttsLocale: "ko-KR",
    romanization: "Revised Romanization",
    script: "Hangul",
    description: "Hangul was designed to be learned quickly: a small set of letters combined into syllable blocks.",
    level: "Beginner (A1)",
  },
  {
    code: "zh",
    name: "Chinese",
    nativeName: "中文",
    glyph: "中",
    ttsLocale: "zh-CN",
    romanization: "Pinyin",
    script: "Simplified characters",
    description: "Mandarin Chinese with simplified characters and pinyin. Tones carry meaning, so audio is central here.",
    level: "Beginner (A1)",
  },
  {
    code: "ja",
    name: "Japanese",
    nativeName: "日本語",
    glyph: "あ",
    ttsLocale: "ja-JP",
    romanization: "Hepburn",
    script: "Hiragana, katakana and kanji",
    description: "Three writing systems working together. Start with sounds and everyday phrases, with romanization alongside.",
    level: "Beginner (A1)",
  },
  {
    code: "en",
    name: "English",
    nativeName: "English",
    glyph: "A",
    ttsLocale: "en-US",
    romanization: null,
    script: "Latin alphabet",
    description: "Taught through pictures and simple English, for learners who already read the Latin alphabet.",
    level: "Beginner (A1)",
  },
];

export function getLanguage(code: string) {
  return LANGUAGES.find((l) => l.code === code) ?? null;
}

export function isLanguageCode(code: string): code is LanguageCode {
  return LANGUAGES.some((l) => l.code === code);
}
