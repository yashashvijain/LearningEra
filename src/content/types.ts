/* Content model: Language → Course → Level → Topic → Lesson → Exercises.
   These files are the reviewed source of truth; Phase 3 loads them into Supabase. */

export type LanguageCode = "fr" | "es" | "ko" | "zh" | "ja" | "en";

export type Language = {
  code: LanguageCode;
  name: string;
  nativeName: string;
  /** Visual identifier shown instead of a flag (languages aren't countries). */
  glyph: string;
  ttsLocale: string;
  romanization: string | null;
  script: string;
  description: string;
  level: string;
};

/** One spoken item: a word, phrase or sentence. */
export type Phrase = {
  text: string; // native script
  reading?: string; // kana reading for kanji, when helpful
  romanization?: string;
  meaning: string; // English
  /** Word-by-word breakdown for audio and glosses. */
  tokens?: { text: string; romanization?: string; meaning?: string }[];
};

export type VocabItem = Phrase & { id: string; illustration: string; note?: string };

/** An answer choice: native text (with romanization) or plain English. */
export type Choice = { text: string; romanization?: string };

type Base = { id: string; instruction: string; explanation?: string };

export type Exercise =
  | (Base & { type: "image_to_word"; image: string; options: Choice[]; answer: number })
  | (Base & { type: "word_to_image"; word: Phrase; options: { illustration: string; label: string }[]; answer: number })
  | (Base & { type: "multiple_choice"; question: string; options: Choice[]; answer: number })
  | (Base & { type: "fill_blank"; before: string; after: string; translation: string; options: Choice[]; answer: number })
  /** listenOnly: the sentence is heard, not shown, and typed back (used for English). */
  | (Base & { type: "translate"; source: Phrase; accepted: string[]; listenOnly?: boolean })
  | (Base & { type: "arrange"; translation: string; tokens: Choice[] })
  | (Base & { type: "listening"; audio: Phrase; options: Choice[]; answer: number })
  | (Base & { type: "pronunciation"; target: Phrase })
  | (Base & { type: "flashcards"; cards: string[] /* vocab ids */ })
  | (Base & { type: "sentence_build"; source: Phrase; answer: string[]; distractors: string[]; listenOnly?: boolean })
  | (Base & {
      type: "conversation";
      scene: string;
      turns: (
        | { speaker: "them"; line: Phrase }
        | { speaker: "you"; options: Phrase[]; answer: number }
      )[];
    })
  | (Base & { type: "audio_comprehension"; audio: Phrase; question: string; options: Choice[]; answer: number });

export type ExerciseType = Exercise["type"];

export type Lesson = {
  id: string;
  title: string;
  summary: string;
  minutes: number;
  xp: number;
  status: "reviewed" | "draft";
  vocab: VocabItem[];
  exercises: Exercise[];
  /** Start with the exercises, without the "New word" cards (used by learning modes). */
  skipIntro?: boolean;
};

/** A lesson slot in the programme; `content` is present once it's written. */
export type LessonSlot = { id: string; title: string; content?: Lesson };

export type Topic = {
  id: string;
  title: string;
  description: string;
  illustration: string;
  lessons: LessonSlot[];
};

export type Course = {
  id: string;
  language: LanguageCode;
  title: string;
  kind: "core" | "writing";
  level: string; // e.g. "Beginner (A1)"
  description: string;
  hours: string;
  topics: Topic[];
};
