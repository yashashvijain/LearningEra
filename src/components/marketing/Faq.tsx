import { ChevronDown } from "lucide-react";

const FAQ = [
  {
    q: "Do I need any experience?",
    a: "No. Every course starts from the very beginning, with pictures, audio and romanization where the language uses another script.",
  },
  {
    q: "How long is each lesson?",
    a: "Most lessons take five to ten minutes. You choose a daily goal, from five to twenty minutes.",
  },
  {
    q: "How does the audio work?",
    a: "Audio is played with your device's built-in voices, at normal or slow speed, and word by word. Voice quality depends on your device; if a voice is missing for a language, the lesson tells you.",
  },
  {
    q: "Can I practise speaking?",
    a: "Yes, in browsers that support speech recognition (such as Chrome, Edge and Safari). It checks that you said the right words; it doesn't grade your accent. In other browsers you can still listen and repeat.",
  },
  {
    q: "Is my progress saved?",
    a: "Yes. Your lessons, XP, streak and badges are saved to your account, so you can continue on any device.",
  },
  {
    q: "Can I learn more than one language?",
    a: "Yes. Start as many as you like and switch between them at any time; each keeps its own progress.",
  },
];

export function Faq() {
  return (
    <div className="divide-y divide-border border-y border-border">
      {FAQ.map((item) => (
        <details key={item.q} className="group py-1">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-md py-4 font-semibold [&::-webkit-details-marker]:hidden">
            {item.q}
            <ChevronDown size={18} className="shrink-0 text-muted transition-transform group-open:rotate-180" aria-hidden />
          </summary>
          <p className="pb-5 text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
