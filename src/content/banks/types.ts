import type { Choice, Exercise, VocabItem } from "../types";

/** A sentence written once and reused by the sentence modes (fill the gap, arrange, translate, build). */
export type BankSentence = Omit<VocabItem, "tokens"> & {
  /** In order. Joined with the language's separator they give the sentence (without its final punctuation). */
  tokens: Choice[];
  /** Fill the gap: which token is blanked, and two wrong options (the English hint rules them out). */
  blank: number;
  wrong: [Choice, Choice];
  /** Build the meaning: English tiles in order, plus distractor tiles. */
  english: string[];
  extra: string[];
  /** Translate: accepted English answers (compared without case or punctuation). */
  accepted: string[];
};

export type Bank = {
  /** How tokens are joined: " " for spaced scripts, "" for Chinese and Japanese. */
  sep: string;
  sentences: BankSentence[];
  conversations: Extract<Exercise, { type: "conversation" }>[];
  comprehension: Extract<Exercise, { type: "audio_comprehension" }>[];
};
