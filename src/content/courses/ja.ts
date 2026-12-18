/* SAMPLE CONTENT (Phase 2): two complete Japanese lessons that exercise every
   exercise type, plus the full Beginner programme outline. Romanization: Hepburn.
   Status "reviewed" = checked by the author; get a native-speaker review before launch. */

import type { Course, Lesson, VocabItem } from "../types";
import { outlineTopics } from "./outline";

const greetingsVocab: VocabItem[] = [
  { id: "ja-hello", text: "こんにちは", romanization: "konnichiwa", meaning: "Hello / Good afternoon", illustration: "hello" },
  {
    id: "ja-morning",
    text: "おはようございます",
    romanization: "ohayō gozaimasu",
    meaning: "Good morning",
    illustration: "morning",
    note: "Polite. With friends, just おはよう (ohayō).",
  },
  { id: "ja-evening", text: "こんばんは", romanization: "konbanwa", meaning: "Good evening", illustration: "evening" },
  {
    id: "ja-goodbye",
    text: "さようなら",
    romanization: "sayōnara",
    meaning: "Goodbye",
    illustration: "goodbye",
    note: "Sounds quite final. Friends usually say じゃあね (jā ne).",
  },
  { id: "ja-thanks", text: "ありがとうございます", romanization: "arigatō gozaimasu", meaning: "Thank you", illustration: "thanks" },
  { id: "ja-excuse", text: "すみません", romanization: "sumimasen", meaning: "Excuse me / Sorry", illustration: "excuse" },
];

const greetings1: Lesson = {
  id: "ja-a1-greetings-1",
  title: "Hello and goodbye",
  summary: "Six phrases you'll use every day, from good morning to thank you.",
  minutes: 6,
  xp: 10,
  status: "reviewed",
  vocab: greetingsVocab,
  exercises: [
    {
      id: "g1",
      type: "image_to_word",
      instruction: "Which greeting matches the picture?",
      image: "morning",
      options: [
        { text: "こんばんは", romanization: "konbanwa" },
        { text: "おはようございます", romanization: "ohayō gozaimasu" },
        { text: "さようなら", romanization: "sayōnara" },
        { text: "ありがとうございます", romanization: "arigatō gozaimasu" },
      ],
      answer: 1,
      explanation: "おはようございます (ohayō gozaimasu) is used in the morning.",
    },
    {
      id: "g2",
      type: "word_to_image",
      instruction: "Choose the picture that matches.",
      word: { text: "ありがとうございます", romanization: "arigatō gozaimasu", meaning: "Thank you" },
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
      audio: { text: "こんばんは", romanization: "konbanwa", meaning: "Good evening" },
      options: [{ text: "Good morning" }, { text: "Good evening" }, { text: "Goodbye" }, { text: "Hello" }],
      answer: 1,
    },
    {
      id: "g4",
      type: "multiple_choice",
      instruction: "Choose the best answer.",
      question: "You bump into someone on a busy train. What do you say?",
      options: [
        { text: "すみません", romanization: "sumimasen" },
        { text: "こんにちは", romanization: "konnichiwa" },
        { text: "おはようございます", romanization: "ohayō gozaimasu" },
        { text: "さようなら", romanization: "sayōnara" },
      ],
      answer: 0,
      explanation: "すみません (sumimasen) means both 'excuse me' and 'sorry'.",
    },
    {
      id: "g5",
      type: "pronunciation",
      instruction: "Listen, then say it out loud.",
      target: { text: "こんにちは", romanization: "konnichiwa", meaning: "Hello" },
    },
    {
      id: "g6",
      type: "conversation",
      instruction: "Reply in the conversation.",
      scene: "A small shop, early afternoon.",
      turns: [
        { speaker: "them", line: { text: "いらっしゃいませ。", romanization: "Irasshaimase.", meaning: "Welcome! (said by shop staff)" } },
        {
          speaker: "you",
          options: [
            { text: "こんにちは。", romanization: "Konnichiwa.", meaning: "Hello." },
            { text: "おはようございます。", romanization: "Ohayō gozaimasu.", meaning: "Good morning." },
            { text: "さようなら。", romanization: "Sayōnara.", meaning: "Goodbye." },
          ],
          answer: 0,
        },
        { speaker: "them", line: { text: "どうぞ。", romanization: "Dōzo.", meaning: "Here you are." } },
        {
          speaker: "you",
          options: [
            { text: "こんばんは。", romanization: "Konbanwa.", meaning: "Good evening." },
            { text: "ありがとうございます。", romanization: "Arigatō gozaimasu.", meaning: "Thank you." },
            { text: "こんにちは。", romanization: "Konnichiwa.", meaning: "Hello." },
          ],
          answer: 1,
        },
      ],
    },
    {
      id: "g7",
      type: "audio_comprehension",
      instruction: "Listen to the speaker, then answer.",
      audio: { text: "こんばんは。ありがとうございます。", romanization: "Konbanwa. Arigatō gozaimasu.", meaning: "Good evening. Thank you." },
      question: "When is the speaker most likely talking?",
      options: [{ text: "In the evening" }, { text: "Early in the morning" }, { text: "At lunchtime" }],
      answer: 0,
      explanation: "こんばんは (konbanwa) is the evening greeting.",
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
  { id: "ja-water", text: "水", reading: "みず", romanization: "mizu", meaning: "Water", illustration: "water" },
  { id: "ja-tea", text: "お茶", reading: "おちゃ", romanization: "ocha", meaning: "Tea (usually green tea)", illustration: "tea" },
  { id: "ja-coffee", text: "コーヒー", romanization: "kōhī", meaning: "Coffee", illustration: "coffee" },
  { id: "ja-bread", text: "パン", romanization: "pan", meaning: "Bread", illustration: "bread" },
  { id: "ja-rice", text: "ごはん", romanization: "gohan", meaning: "Rice / a meal", illustration: "rice", note: "Also written ご飯." },
  { id: "ja-apple", text: "りんご", romanization: "ringo", meaning: "Apple", illustration: "apple" },
  {
    id: "ja-s-drink",
    text: "私は水を飲んでいます。",
    reading: "わたしはみずをのんでいます。",
    romanization: "Watashi wa mizu o nonde imasu.",
    meaning: "I am drinking water.",
    illustration: "drink",
    tokens: [
      { text: "私は", romanization: "watashi wa", meaning: "I (topic)" },
      { text: "水を", romanization: "mizu o", meaning: "water (object)" },
      { text: "飲んでいます", romanization: "nonde imasu", meaning: "am drinking" },
    ],
  },
  {
    id: "ja-s-eat",
    text: "パンを食べます。",
    reading: "パンをたべます。",
    romanization: "Pan o tabemasu.",
    meaning: "I eat bread.",
    illustration: "bread",
    tokens: [
      { text: "パンを", romanization: "pan o", meaning: "bread (object)" },
      { text: "食べます", romanization: "tabemasu", meaning: "eat / will eat" },
    ],
  },
  {
    id: "ja-s-please",
    text: "お茶をください。",
    reading: "おちゃをください。",
    romanization: "Ocha o kudasai.",
    meaning: "Tea, please.",
    illustration: "tea",
    tokens: [
      { text: "お茶を", romanization: "ocha o", meaning: "tea (object)" },
      { text: "ください", romanization: "kudasai", meaning: "please (give me)" },
    ],
  },
];

const food1: Lesson = {
  id: "ja-a1-food-1",
  title: "Drinks and food",
  summary: "Water, tea, coffee and a few basics, then your first full sentences.",
  minutes: 9,
  xp: 15,
  status: "reviewed",
  vocab: foodVocab,
  exercises: [
    {
      id: "f1",
      type: "image_to_word",
      instruction: "Which word matches the picture?",
      image: "water",
      options: [
        { text: "お茶", romanization: "ocha" },
        { text: "パン", romanization: "pan" },
        { text: "水", romanization: "mizu" },
        { text: "りんご", romanization: "ringo" },
      ],
      answer: 2,
    },
    {
      id: "f2",
      type: "word_to_image",
      instruction: "Choose the picture that matches.",
      word: { text: "コーヒー", romanization: "kōhī", meaning: "Coffee" },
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
      audio: { text: "りんご", romanization: "ringo", meaning: "Apple" },
      options: [{ text: "Bread" }, { text: "Rice" }, { text: "Apple" }, { text: "Water" }],
      answer: 2,
    },
    {
      id: "f4",
      type: "multiple_choice",
      instruction: "Choose the correct word.",
      question: "Which word means “rice” or “a meal”?",
      options: [
        { text: "パン", romanization: "pan" },
        { text: "ごはん", romanization: "gohan" },
        { text: "りんご", romanization: "ringo" },
        { text: "水", romanization: "mizu" },
      ],
      answer: 1,
    },
    {
      id: "f5",
      type: "fill_blank",
      instruction: "Complete the sentence.",
      before: "私は水を",
      after: "。",
      translation: "I am drinking water.",
      options: [
        { text: "食べます", romanization: "tabemasu" },
        { text: "飲んでいます", romanization: "nonde imasu" },
        { text: "ください", romanization: "kudasai" },
      ],
      answer: 1,
      explanation: "飲んでいます (nonde imasu) means “am drinking”. 食べます (tabemasu) is “eat”.",
    },
    {
      id: "f6",
      type: "arrange",
      instruction: "Put the words in order.",
      translation: "I am drinking water.",
      tokens: [
        { text: "私は", romanization: "watashi wa" },
        { text: "水を", romanization: "mizu o" },
        { text: "飲んでいます", romanization: "nonde imasu" },
      ],
      explanation: "Japanese puts the verb at the end: I → water → am drinking.",
    },
    {
      id: "f7",
      type: "translate",
      instruction: "Type this in English.",
      source: { text: "パンを食べます。", romanization: "Pan o tabemasu.", meaning: "I eat bread." },
      accepted: [
        "i eat bread",
        "i will eat bread",
        "ill eat bread",
        "i am going to eat bread",
        "im going to eat bread",
        "eat bread",
        "we eat bread",
        "i eat some bread",
        "i will eat some bread",
      ],
      explanation: "食べます (tabemasu) means “eat” or “will eat”. The subject is understood from context.",
    },
    {
      id: "f8",
      type: "sentence_build",
      instruction: "Build the English meaning.",
      source: { text: "お茶をください。", romanization: "Ocha o kudasai.", meaning: "Tea, please." },
      answer: ["Tea", "please"],
      distractors: ["water", "thank", "you", "bread"],
    },
    {
      id: "f9",
      type: "pronunciation",
      instruction: "Listen, then say it out loud.",
      target: { text: "お茶をください。", romanization: "Ocha o kudasai.", meaning: "Tea, please." },
    },
    {
      id: "f10",
      type: "conversation",
      instruction: "Order at the café.",
      scene: "A café counter.",
      turns: [
        {
          speaker: "them",
          line: { text: "いらっしゃいませ。ご注文は？", romanization: "Irasshaimase. Go-chūmon wa?", meaning: "Welcome! What would you like?" },
        },
        {
          speaker: "you",
          options: [
            { text: "おはようございます。", romanization: "Ohayō gozaimasu.", meaning: "Good morning." },
            { text: "コーヒーをください。", romanization: "Kōhī o kudasai.", meaning: "Coffee, please." },
            { text: "さようなら。", romanization: "Sayōnara.", meaning: "Goodbye." },
          ],
          answer: 1,
        },
        { speaker: "them", line: { text: "はい、どうぞ。", romanization: "Hai, dōzo.", meaning: "Here you are." } },
        {
          speaker: "you",
          options: [
            { text: "ありがとうございます。", romanization: "Arigatō gozaimasu.", meaning: "Thank you." },
            { text: "こんばんは。", romanization: "Konbanwa.", meaning: "Good evening." },
            { text: "いらっしゃいませ。", romanization: "Irasshaimase.", meaning: "Welcome!" },
          ],
          answer: 0,
        },
      ],
    },
    {
      id: "f11",
      type: "audio_comprehension",
      instruction: "Listen to the customer, then answer.",
      audio: {
        text: "コーヒーをください。パンもください。",
        romanization: "Kōhī o kudasai. Pan mo kudasai.",
        meaning: "Coffee, please. Bread too, please.",
      },
      question: "What does the customer order?",
      options: [{ text: "Tea and bread" }, { text: "Coffee and bread" }, { text: "Coffee and an apple" }, { text: "Water and rice" }],
      answer: 1,
      explanation: "も (mo) means “too”: パンも = bread too.",
    },
    {
      id: "f12",
      type: "flashcards",
      instruction: "Review: tap a card to turn it over.",
      cards: foodVocab.slice(0, 6).map((v) => v.id),
    },
  ],
};

const topics = outlineTopics("ja");
topics[0].lessons[0].content = greetings1;
topics[3].lessons[0].content = food1;

export const jaCourses: Course[] = [
  {
    id: "ja-a1",
    language: "ja",
    title: "Japanese for beginners",
    kind: "core",
    level: "Beginner (A1)",
    description: "Everyday Japanese for real situations: greetings, introductions, food, shopping and travel.",
    hours: "20–25 h",
    topics,
  },
  {
    id: "ja-writing",
    language: "ja",
    title: "Japanese writing basics",
    kind: "writing",
    level: "Beginner (A1)",
    description: "How hiragana, katakana and kanji work together, and how to read your first words.",
    hours: "6–8 h",
    topics: [],
  },
];
