/** Brand settings. Rename the product here. */
export const site = {
  name: "Lingoverse",
  tagline: "Learn languages by building them",
  description:
    "Six language worlds with picture stories, native-script audio, interactive exercises and a learning assistant. French, Spanish, Korean, Chinese, Japanese and English.",
};

/** Phase flags: what is connected yet. Pages use these to be honest about previews. */
export const phase = {
  accounts: true, // Supabase Auth
  progressSaved: false,
  assistant: false, // needs ANTHROPIC_API_KEY (Phase 4)
};
