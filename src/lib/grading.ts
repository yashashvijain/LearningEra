/* Answer checking. Phase 2 runs this in the browser on sample content;
   Phase 4 runs the same functions on the server, where answers are kept. */

/** Lowercase, unify widths, drop punctuation/symbols and apostrophes, collapse spaces. */
export function normalize(s: string) {
  return s
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\p{P}\p{S}]/gu, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Same as normalize, but ignores spaces entirely (for scripts written without spaces). */
export function compact(s: string) {
  return normalize(s).replace(/\s/g, "");
}

export function matchesAny(input: string, accepted: string[]) {
  const n = normalize(input);
  return accepted.some((a) => normalize(a) === n);
}

/** Similarity 0..1 based on edit distance, used for spoken answers. */
export function similarity(a: string, b: string) {
  const x = compact(a);
  const y = compact(b);
  if (!x.length && !y.length) return 1;
  const d: number[] = Array.from({ length: y.length + 1 }, (_, j) => j);
  for (let i = 1; i <= x.length; i++) {
    let prev = d[0];
    d[0] = i;
    for (let j = 1; j <= y.length; j++) {
      const tmp = d[j];
      d[j] = Math.min(d[j] + 1, d[j - 1] + 1, prev + (x[i - 1] === y[j - 1] ? 0 : 1));
      prev = tmp;
    }
  }
  return 1 - d[y.length] / Math.max(x.length, y.length);
}

/** Deterministic shuffle so server and browser render the same order. */
export function seededShuffle<T>(items: T[], seed: string): T[] {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0;
    const j = h % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
