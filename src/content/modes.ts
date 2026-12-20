/* Learning modes: one mode per exercise type, two lessons per mode in every language.
   Lessons are assembled from content that is already written (the course lessons' words
   and the language's practice bank), so no translation is invented here. */

import type { Bank, BankSentence } from "./banks/types";
import type { Choice, Exercise, ExerciseType, LanguageCode, Lesson, VocabItem } from "./types";

export type ModeInfo = { id: ExerciseType; name: string; text: string; lessonTitles: [string, string] };

export const MODES: ModeInfo[] = [
  { id: "image_to_word", name: "Picture match", text: "See a picture, pick the word.", lessonTitles: ["Greetings in pictures", "Food and drinks in pictures"] },
  { id: "word_to_image", name: "Word to picture", text: "Hear and read a word, then tap its picture.", lessonTitles: ["Greetings", "Food and drinks"] },
  { id: "multiple_choice", name: "Context check", text: "Pick the word that fits the meaning.", lessonTitles: ["What does it mean? Greetings", "What does it mean? Food"] },
  { id: "fill_blank", name: "Fill the gap", text: "Drop the missing word into a real sentence.", lessonTitles: ["Eating and drinking", "Ordering politely"] },
  { id: "translate", name: "Type it", text: "Type the meaning in your own words.", lessonTitles: ["Everyday sentences", "Café sentences"] },
  { id: "arrange", name: "Sentence forge", text: "Tap tiles to put the words in order.", lessonTitles: ["Word order basics", "Longer sentences"] },
  { id: "listening", name: "Sound hunt", text: "Hear a word and catch its meaning.", lessonTitles: ["Hear the greetings", "Hear the food words"] },
  { id: "pronunciation", name: "Say it", text: "Listen, then say it out loud.", lessonTitles: ["Say the greetings", "Say food and drinks"] },
  { id: "flashcards", name: "Story cards", text: "Flip cards and test yourself.", lessonTitles: ["Greeting cards", "Food and sentence cards"] },
  { id: "sentence_build", name: "Meaning builder", text: "Build the meaning from English tiles.", lessonTitles: ["Build the meaning 1", "Build the meaning 2"] },
  { id: "conversation", name: "Live scenes", text: "Pick the right reply in real scenes.", lessonTitles: ["Shop and café", "Evenings and the bakery"] },
  { id: "audio_comprehension", name: "Listen and answer", text: "Hear a short message and answer a question.", lessonTitles: ["Short messages 1", "Short messages 2"] },
];

export const getMode = (id: string) => MODES.find((m) => m.id === id) ?? null;
export const modeLessonId = (lang: LanguageCode, mode: ExerciseType, n: 1 | 2) => `${lang}-mode-${mode}-${n}`;

const PICTURE_LABEL: Record<string, string> = {
  hello: "Waving hello",
  morning: "The sun rising",
  evening: "The moon at night",
  goodbye: "Leaving through a door",
  thanks: "A heart in a speech bubble",
  excuse: "A polite little bow",
  water: "A glass of water",
  tea: "A cup of tea",
  coffee: "A mug of coffee",
  bread: "A loaf of bread",
  rice: "A bowl of rice",
  apple: "An apple",
};

const choice = (v: { text: string; romanization?: string }): Choice => (v.romanization ? { text: v.text, romanization: v.romanization } : { text: v.text });

/** Three other items from the pool (distinct, deterministic) plus the item itself at position i % 4. */
function optionsFor<T>(pool: T[], i: number): { items: T[]; answer: number } {
  const n = pool.length;
  const others = [1, 2, 4].map((k) => pool[(i + k) % n]).filter((x, j, a) => x !== pool[i] && a.indexOf(x) === j);
  const answer = i % (others.length + 1);
  const items = [...others];
  items.splice(answer, 0, pool[i]);
  return { items, answer };
}

const shortMeaning = (v: VocabItem) => v.meaning.split(" / ")[0];

function wordExercises(mode: ExerciseType, words: VocabItem[], english: boolean): Exercise[] {
  return words.map((w, i): Exercise => {
    const id = `${mode}-${i + 1}`;
    const { items, answer } = optionsFor(words, i);
    switch (mode) {
      case "image_to_word":
        return { id, type: mode, instruction: "Which word matches the picture?", image: w.illustration, options: items.map(choice), answer };
      case "word_to_image":
        return {
          id,
          type: mode,
          instruction: "Choose the picture that matches.",
          word: { text: w.text, romanization: w.romanization, meaning: w.meaning },
          options: items.map((x) => ({ illustration: x.illustration, label: PICTURE_LABEL[x.illustration] ?? x.illustration })),
          answer,
        };
      case "listening":
        return {
          id,
          type: mode,
          instruction: english ? "Listen, then choose the word you heard." : "Listen, then choose what it means.",
          audio: { text: w.text, romanization: w.romanization, meaning: w.meaning },
          options: items.map((x) => ({ text: english ? x.text : shortMeaning(x) })),
          answer,
        };
      case "multiple_choice":
        return {
          id,
          type: mode,
          instruction: "Choose the correct word.",
          question: english ? `Which one is this? ${w.meaning}` : `Which one means “${shortMeaning(w)}”?`,
          options: items.map(choice),
          answer,
          explanation: w.note,
        };
      default:
        return { id, type: "pronunciation", instruction: "Listen, then say it out loud.", target: { text: w.text, romanization: w.romanization, meaning: w.meaning } };
    }
  });
}

function sentenceExercises(mode: ExerciseType, sentences: BankSentence[], bank: Bank, english: boolean): Exercise[] {
  return sentences.map((s, i): Exercise => {
    const id = `${mode}-${i + 1}`;
    const source = { text: s.text, romanization: s.romanization, meaning: s.meaning };
    switch (mode) {
      case "fill_blank": {
        const end = /[.!?。！？]$/.test(s.text) ? s.text.slice(-1) : "";
        const before = s.tokens.slice(0, s.blank).map((t) => t.text).join(bank.sep);
        const after = s.tokens.slice(s.blank + 1).map((t) => t.text).join(bank.sep);
        const options = [s.wrong[0], s.wrong[1]].map(choice);
        const answer = i % 3;
        options.splice(answer, 0, choice(s.tokens[s.blank]));
        return {
          id,
          type: mode,
          instruction: "Complete the sentence.",
          before: before ? before + bank.sep : "",
          after: (after ? bank.sep + after : "") + end,
          translation: english ? `Hint: ${s.meaning}` : s.meaning,
          options,
          answer,
        };
      }
      case "arrange":
        return {
          id,
          type: mode,
          instruction: "Put the words in order.",
          translation: s.meaning,
          tokens: s.tokens.map(choice),
        };
      case "translate":
        return {
          id,
          type: mode,
          instruction: english ? "Listen, then type what you hear." : "Type this in English.",
          source,
          accepted: s.accepted,
          listenOnly: english || undefined,
        };
      default:
        return {
          id,
          type: "sentence_build",
          instruction: english ? "Listen, then build what you hear." : "Build the English meaning.",
          source,
          answer: s.english,
          distractors: s.extra,
          listenOnly: english || undefined,
        };
    }
  });
}

const asVocab = (s: BankSentence): VocabItem => ({
  id: s.id,
  text: s.text,
  reading: s.reading,
  romanization: s.romanization,
  meaning: s.meaning,
  illustration: s.illustration,
  tokens: s.tokens.map((t) => ({ text: t.text.replace(/[,、，]$/, ""), romanization: t.romanization })),
});

/** All 24 mode lessons for one language (12 modes × 2). */
export function buildModeLessons(lang: LanguageCode, greetings: Lesson, food: Lesson, bank: Bank): Lesson[] {
  const english = lang === "en";
  const words = (l: Lesson) => l.vocab.filter((v) => !v.tokens);
  const pools: [VocabItem[], VocabItem[]] = [words(greetings), words(food)];
  const halves: [BankSentence[], BankSentence[]] = [bank.sentences.slice(0, 3), bank.sentences.slice(3, 6)];
  const pick = <T extends Exercise["type"]>(l: Lesson, t: T) => l.exercises.filter((e): e is Extract<Exercise, { type: T }> => e.type === t);

  const out: Lesson[] = [];
  for (const mode of MODES) {
    ([1, 2] as const).forEach((n) => {
      const k = n - 1;
      let vocab: VocabItem[] = [];
      let exercises: Exercise[];
      switch (mode.id) {
        case "image_to_word":
        case "word_to_image":
        case "listening":
        case "multiple_choice":
        case "pronunciation":
          vocab = pools[k];
          exercises = wordExercises(mode.id, pools[k], english);
          break;
        case "flashcards":
          vocab = n === 1 ? pools[0] : [...pools[1], ...bank.sentences.slice(0, 3).map(asVocab)];
          exercises = [
            { id: "cards-1", type: "flashcards", instruction: "Tap a card to turn it over.", cards: vocab.slice(0, Math.ceil(vocab.length / 2)).map((v) => v.id) },
            { id: "cards-2", type: "flashcards", instruction: "Keep going: tap a card to turn it over.", cards: vocab.slice(Math.ceil(vocab.length / 2)).map((v) => v.id) },
          ];
          break;
        case "conversation":
          exercises = n === 1 ? [...pick(greetings, "conversation"), ...pick(food, "conversation")] : bank.conversations;
          break;
        case "audio_comprehension":
          exercises = n === 1 ? [...pick(greetings, "audio_comprehension"), ...pick(food, "audio_comprehension")] : bank.comprehension;
          break;
        default:
          vocab = halves[k].map(asVocab);
          exercises = sentenceExercises(mode.id, halves[k], bank, english);
      }
      out.push({
        id: modeLessonId(lang, mode.id, n),
        title: mode.lessonTitles[k],
        summary: `${mode.name}: ${mode.text}`,
        minutes: Math.max(3, Math.round(exercises.length * 0.8)),
        xp: 10,
        status: "draft",
        // Modes practise straight away: the words are listed on the summary and used by flashcards.
        vocab,
        skipIntro: true,
        exercises,
      });
    });
  }
  return out;
}
