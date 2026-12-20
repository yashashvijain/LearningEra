const FAQ = [
  {
    q: "Do I need any experience?",
    a: "No. Every world starts from the very beginning, with pictures, audio and romanization where the language uses another script.",
  },
  {
    q: "How long is each lesson?",
    a: "Most lessons take five to ten minutes. You choose a daily goal, from five to twenty minutes.",
  },
  {
    q: "What happens when I get an answer wrong?",
    a: "The question comes back later in the same lesson, with its answers in a new order. A lesson only finishes once every question has been answered correctly.",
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
    a: "Yes. Create a free account and every lesson you finish, your XP and your streak are saved, so you can continue on any device. You can try lessons without an account, but nothing is saved.",
  },
];

export function Faq() {
  return (
    <div className="faq">
      {FAQ.map((item) => (
        <details key={item.q}>
          <summary>{item.q}</summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>
  );
}
