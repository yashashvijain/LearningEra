import type { Exercise } from "@/content/types";
import { seededShuffle } from "./grading";

/** Reorders options and moves the answer index with them. Tries a few seeds so the
 *  correct option lands somewhere other than where it was last time. */
function reorder<T>(options: T[], answer: number, seed: string): { options: T[]; answer: number } {
  if (options.length < 2) return { options, answer };
  let order = options.map((_, i) => i);
  for (let k = 0; k < 12; k++) {
    order = seededShuffle(options.map((_, i) => i), `${seed}:${k}`);
    if (order.indexOf(answer) !== answer) break;
  }
  return { options: order.map((i) => options[i]), answer: order.indexOf(answer) };
}

/** A copy of the exercise for another attempt, with its choices in a new order.
 *  Word tiles (arrange, sentence building) are shuffled from the id, so a new id
 *  gives them a new order too. */
export function shuffleForRetry(ex: Exercise, attempt: number): Exercise {
  const seed = `${ex.id}#${attempt}`;
  const id = `${ex.id.split("#")[0]}#${attempt}`;
  switch (ex.type) {
    case "image_to_word":
    case "multiple_choice":
    case "fill_blank":
    case "listening":
    case "audio_comprehension":
      return { ...ex, id, ...reorder(ex.options, ex.answer, seed) };
    case "word_to_image":
      return { ...ex, id, ...reorder(ex.options, ex.answer, seed) };
    case "conversation":
      return {
        ...ex,
        id,
        turns: ex.turns.map((t, i) => (t.speaker === "you" ? { ...t, ...reorder(t.options, t.answer, `${seed}:${i}`) } : t)),
      };
    default:
      return { ...ex, id };
  }
}
