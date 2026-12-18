/** Brand settings. Rename the product here. */
export const site = {
  name: "Learning Era",
  tagline: "Learn a new language, one little step at a time.",
  description:
    "Short illustrated lessons with native-script audio, real practice exercises and a learning assistant. French, Spanish, Korean, Chinese, Japanese and English.",
};

/** Phase flags: what is connected yet. Pages use these to be honest about previews. */
export const phase = {
  accounts: false, // Supabase auth arrives in Phase 3
  progressSaved: false,
  assistant: false, // needs ANTHROPIC_API_KEY (Phase 4)
};
