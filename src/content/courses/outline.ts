import type { LanguageCode, Topic } from "../types";

/** The shared Beginner (A1) programme outline. Lesson content is filled in per language. */
const OUTLINE: { slug: string; title: string; description: string; illustration: string; lessons: string[] }[] = [
  { slug: "greetings", title: "Greetings", description: "Hello, goodbye and polite basics.", illustration: "hello", lessons: ["Hello and goodbye", "Thank you and sorry", "Meeting someone"] },
  { slug: "introductions", title: "Introducing yourself", description: "Your name, where you're from, what you do.", illustration: "name", lessons: ["My name is…", "Where I'm from", "Nice to meet you"] },
  { slug: "numbers", title: "Numbers", description: "Counting, prices and ages.", illustration: "numbers", lessons: ["One to ten", "Counting things", "Prices and ages"] },
  { slug: "food", title: "Food and drinks", description: "Ordering, likes and everyday food.", illustration: "rice", lessons: ["Drinks and food", "At the café", "I like…"] },
  { slug: "everyday", title: "Everyday expressions", description: "Yes, no, feelings and small words.", illustration: "speak", lessons: ["Yes, no and maybe", "How are you?", "Everyday verbs"] },
  { slug: "questions", title: "Asking questions", description: "What, where, who, when and how much.", illustration: "question", lessons: ["What and where", "Who and when", "How much is it?"] },
  { slug: "directions", title: "Directions", description: "Finding your way around town.", illustration: "map", lessons: ["Left, right, straight on", "Places in town", "Is it far?"] },
  { slug: "shopping", title: "Shopping", description: "Shops, colours, sizes and paying.", illustration: "bag", lessons: ["In a shop", "Colours and sizes", "Paying"] },
  { slug: "travel", title: "Travel", description: "Stations, hotels and getting help.", illustration: "train", lessons: ["At the station", "At the hotel", "Asking for help"] },
  { slug: "conversations", title: "Daily conversations", description: "Putting it all together.", illustration: "chat", lessons: ["Small talk", "Making plans", "On the phone"] },
];

export function outlineTopics(lang: LanguageCode): Topic[] {
  return OUTLINE.map((t) => ({
    id: `${lang}-a1-${t.slug}`,
    title: t.title,
    description: t.description,
    illustration: t.illustration,
    lessons: t.lessons.map((title, i) => ({ id: `${lang}-a1-${t.slug}-${i + 1}`, title })),
  }));
}
