/** The twelve exercise types, each with a tiny looping preview. */
export const METHODS = [
  { id: "image_to_word", name: "Picture match", text: "See a picture, pick the word. Every new word arrives with a drawing to anchor it." },
  { id: "word_to_image", name: "Word to picture", text: "Hear and read a word, then tap the picture it belongs to." },
  { id: "multiple_choice", name: "Context check", text: "Pick what fits the situation: politeness, time of day, grammar patterns." },
  { id: "fill_blank", name: "Fill the gap", text: "Drop the missing word into a real sentence and feel how it fits." },
  { id: "translate", name: "Type it", text: "Translate a sentence in your own words. Different correct phrasings are accepted." },
  { id: "arrange", name: "Sentence forge", text: "Tap tiles to build sentences. Words fly into place so you feel the word order." },
  { id: "listening", name: "Sound hunt", text: "Hear a native-style voice, then catch the word you heard. Slow it down anytime." },
  { id: "pronunciation", name: "Say it", text: "Speak the phrase out loud and your browser checks the words you said." },
  { id: "flashcards", name: "Story cards", text: "Flip 3D cards to test yourself, then tell us whether you knew it." },
  { id: "sentence_build", name: "Meaning builder", text: "Read a sentence in the new language and build its meaning from English tiles." },
  { id: "conversation", name: "Live scenes", text: "Step into a café or a station, read the moment and pick the right reply." },
  { id: "audio_comprehension", name: "Listen and answer", text: "Hear a short message, then answer a question about what was said." },
] as const;
