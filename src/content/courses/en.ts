/* English: first two lessons (greetings, drinks and food). Together they use all
   12 exercise types. Because the site's instructions are in English, the typing
   and tile exercises are listening-based ("listenOnly"): you hear the sentence
   and type or build it, rather than translate it. Status "draft". */

import type { Lesson, VocabItem } from "../types";

const greetingsVocab: VocabItem[] = [
  { id: "en-hello", text: "Hello", meaning: "A greeting for any time of day.", illustration: "hello", note: "Hi is more casual." },
  { id: "en-morning", text: "Good morning", meaning: "A greeting until about midday.", illustration: "morning" },
  { id: "en-evening", text: "Good evening", meaning: "A greeting from about 6 pm.", illustration: "evening", note: "Good night is only for saying goodbye or going to bed." },
  { id: "en-goodbye", text: "Goodbye", meaning: "Said when you leave.", illustration: "goodbye", note: "Bye and see you are more casual." },
  { id: "en-thanks", text: "Thank you", meaning: "Said when someone helps you or gives you something.", illustration: "thanks", note: "Thanks is more casual." },
  { id: "en-excuse", text: "Excuse me", meaning: "Said to get someone's attention or to get past them.", illustration: "excuse", note: "Say sorry if you bump into someone." },
];

export const enGreetings: Lesson = {
  id: "en-a1-greetings-1",
  title: "Hello and goodbye",
  summary: "Six phrases you'll use every day, and when to use each one.",
  minutes: 6,
  xp: 10,
  status: "draft",
  vocab: greetingsVocab,
  exercises: [
    {
      id: "g1",
      type: "image_to_word",
      instruction: "Which greeting matches the picture?",
      image: "evening",
      options: [{ text: "Good morning" }, { text: "Thank you" }, { text: "Good evening" }, { text: "Excuse me" }],
      answer: 2,
    },
    {
      id: "g2",
      type: "word_to_image",
      instruction: "Choose the picture that matches.",
      word: { text: "Thank you", meaning: "Said when someone helps you." },
      options: [
        { illustration: "hello", label: "Waving hello" },
        { illustration: "goodbye", label: "Leaving through a door" },
        { illustration: "thanks", label: "A heart in a speech bubble" },
        { illustration: "evening", label: "The moon at night" },
      ],
      answer: 2,
    },
    {
      id: "g3",
      type: "listening",
      instruction: "Listen, then choose what you heard.",
      audio: { text: "Goodbye", meaning: "Said when you leave." },
      options: [{ text: "Good morning" }, { text: "Good evening" }, { text: "Goodbye" }, { text: "Hello" }],
      answer: 2,
    },
    {
      id: "g4",
      type: "multiple_choice",
      instruction: "Choose the best answer.",
      question: "Someone is standing in your way on a busy train. What do you say?",
      options: [{ text: "Excuse me" }, { text: "Good evening" }, { text: "Thank you" }, { text: "Goodbye" }],
      answer: 0,
      explanation: "Excuse me politely asks someone to let you past.",
    },
    {
      id: "g5",
      type: "pronunciation",
      instruction: "Listen, then say it out loud.",
      target: { text: "Good morning", meaning: "A greeting until about midday." },
    },
    {
      id: "g6",
      type: "conversation",
      instruction: "Reply in the conversation.",
      scene: "A small shop, in the morning.",
      turns: [
        { speaker: "them", line: { text: "Good morning!", meaning: "A morning greeting." } },
        {
          speaker: "you",
          options: [
            { text: "Good morning!", meaning: "A morning greeting." },
            { text: "Good evening!", meaning: "An evening greeting." },
            { text: "Goodbye!", meaning: "Said when you leave." },
          ],
          answer: 0,
        },
        { speaker: "them", line: { text: "Here you go.", meaning: "Said when giving someone something." } },
        {
          speaker: "you",
          options: [
            { text: "Excuse me.", meaning: "To get attention or get past." },
            { text: "Thank you!", meaning: "Thanks for what you were given." },
            { text: "Hello!", meaning: "A greeting." },
          ],
          answer: 1,
        },
      ],
    },
    {
      id: "g7",
      type: "audio_comprehension",
      instruction: "Listen to the speaker, then answer.",
      audio: { text: "Good evening, and thank you very much.", meaning: "An evening greeting and thanks." },
      question: "When is the speaker most likely talking?",
      options: [{ text: "In the evening" }, { text: "Early in the morning" }, { text: "At lunchtime" }],
      answer: 0,
    },
    {
      id: "g8",
      type: "flashcards",
      instruction: "Review: tap a card to turn it over.",
      cards: greetingsVocab.map((v) => v.id),
    },
  ],
};

const foodVocab: VocabItem[] = [
  { id: "en-water", text: "water", meaning: "A drink. You can't count it: some water, a glass of water.", illustration: "water" },
  { id: "en-tea", text: "tea", meaning: "A hot drink made with tea leaves.", illustration: "tea" },
  { id: "en-coffee", text: "coffee", meaning: "A hot drink made from coffee beans.", illustration: "coffee" },
  { id: "en-bread", text: "bread", meaning: "Food made from flour. Some bread, a slice of bread.", illustration: "bread" },
  { id: "en-rice", text: "rice", meaning: "Small grains you cook and eat.", illustration: "rice" },
  { id: "en-apple", text: "an apple", meaning: "A fruit. Use an before a vowel sound.", illustration: "apple" },
  {
    id: "en-s-drink",
    text: "I'm drinking water.",
    meaning: "Happening now. I'm = I am.",
    illustration: "drink",
    tokens: [
      { text: "I'm", meaning: "I am" },
      { text: "drinking", meaning: "drink + -ing: happening now" },
      { text: "water" },
    ],
  },
  {
    id: "en-s-eat",
    text: "I eat bread every day.",
    meaning: "A habit: something you do regularly.",
    illustration: "bread",
    tokens: [{ text: "I" }, { text: "eat" }, { text: "bread" }, { text: "every day", meaning: "regularly" }],
  },
  {
    id: "en-s-please",
    text: "Can I have a coffee, please?",
    meaning: "A polite way to order.",
    illustration: "coffee",
    tokens: [{ text: "Can I have", meaning: "polite request" }, { text: "a coffee" }, { text: "please" }],
  },
];

export const enFood: Lesson = {
  id: "en-a1-food-1",
  title: "Drinks and food",
  summary: "Water, tea, coffee and a few basics, then your first full sentences.",
  minutes: 9,
  xp: 15,
  status: "draft",
  vocab: foodVocab,
  exercises: [
    {
      id: "f1",
      type: "image_to_word",
      instruction: "Which word matches the picture?",
      image: "water",
      options: [{ text: "tea" }, { text: "bread" }, { text: "water" }, { text: "an apple" }],
      answer: 2,
    },
    {
      id: "f2",
      type: "word_to_image",
      instruction: "Choose the picture that matches.",
      word: { text: "coffee", meaning: "A hot drink made from coffee beans." },
      options: [
        { illustration: "tea", label: "A cup of tea" },
        { illustration: "coffee", label: "A mug of coffee" },
        { illustration: "water", label: "A glass of water" },
        { illustration: "bread", label: "A loaf of bread" },
      ],
      answer: 1,
    },
    {
      id: "f3",
      type: "listening",
      instruction: "Listen, then choose what you heard.",
      audio: { text: "an apple", meaning: "A fruit." },
      options: [{ text: "bread" }, { text: "rice" }, { text: "an apple" }, { text: "water" }],
      answer: 2,
    },
    {
      id: "f4",
      type: "multiple_choice",
      instruction: "Choose the best answer.",
      question: "Which one is a hot drink?",
      options: [{ text: "bread" }, { text: "rice" }, { text: "tea" }, { text: "an apple" }],
      answer: 2,
    },
    {
      id: "f5",
      type: "fill_blank",
      instruction: "Complete the sentence.",
      before: "I'm ",
      after: " water.",
      translation: "Hint: you do this with a drink.",
      options: [{ text: "eating" }, { text: "drinking" }, { text: "bread" }],
      answer: 1,
      explanation: "You drink water and eat food.",
    },
    {
      id: "f6",
      type: "arrange",
      instruction: "Put the words in order.",
      translation: "Ask for a coffee politely.",
      tokens: [{ text: "Can" }, { text: "I" }, { text: "have" }, { text: "a coffee," }, { text: "please?" }],
      explanation: "Questions start with Can: Can I have…?",
    },
    {
      id: "f7",
      type: "translate",
      instruction: "Listen, then type what you hear.",
      listenOnly: true,
      source: { text: "I eat bread every day.", meaning: "A habit: something you do regularly." },
      accepted: ["i eat bread every day", "i eat bread everyday"],
      explanation: "Every day (two words) means “each day”.",
    },
    {
      id: "f8",
      type: "sentence_build",
      instruction: "Listen, then build what you hear.",
      listenOnly: true,
      source: { text: "I'm drinking water.", meaning: "Happening now." },
      answer: ["I'm", "drinking", "water"],
      distractors: ["eating", "tea", "bread", "is"],
    },
    {
      id: "f9",
      type: "pronunciation",
      instruction: "Listen, then say it out loud.",
      target: { text: "Can I have a coffee, please?", meaning: "A polite way to order." },
    },
    {
      id: "f10",
      type: "conversation",
      instruction: "Order at the café.",
      scene: "A café in London.",
      turns: [
        { speaker: "them", line: { text: "Hi! What can I get you?", meaning: "What would you like?" } },
        {
          speaker: "you",
          options: [
            { text: "Goodbye!", meaning: "Said when you leave." },
            { text: "Can I have a coffee, please?", meaning: "A polite order." },
            { text: "Good evening!", meaning: "An evening greeting." },
          ],
          answer: 1,
        },
        { speaker: "them", line: { text: "Sure. Here you go.", meaning: "Giving you your coffee." } },
        {
          speaker: "you",
          options: [
            { text: "Thank you!", meaning: "Thanks." },
            { text: "Excuse me.", meaning: "To get attention." },
            { text: "I eat bread every day.", meaning: "A habit." },
          ],
          answer: 0,
        },
      ],
    },
    {
      id: "f11",
      type: "audio_comprehension",
      instruction: "Listen to the customer, then answer.",
      audio: { text: "Can I have a tea and some bread, please?", meaning: "An order for tea and bread." },
      question: "What does the customer order?",
      options: [{ text: "Tea and bread" }, { text: "Coffee and bread" }, { text: "Water and an apple" }, { text: "Tea and rice" }],
      answer: 0,
    },
    {
      id: "f12",
      type: "flashcards",
      instruction: "Review: tap a card to turn it over.",
      cards: foodVocab.slice(0, 6).map((v) => v.id),
    },
  ],
};
