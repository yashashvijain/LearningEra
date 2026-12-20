"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SendHorizontal } from "lucide-react";
import { Notice } from "@/components/lv/bits";

const SUGGESTIONS = [
  "What's the difference between は and が?",
  "Give me three example sentences with ください.",
  "Let's practise ordering at a café in Japanese.",
  "Why was 食べます wrong in “私は水を___”?",
  "What should I practise next?",
];

/** Phase 2: interface only. Phase 4 connects it to a server route that calls the AI model;
 *  the API key stays on the server. */
export function Assistant() {
  const [draft, setDraft] = useState("");
  return (
    <section className="band">
      <div className="wrap assistant">
        <h1 style={{ fontSize: "clamp(36px, 5vw, 52px)" }}>Learning assistant</h1>
        <p className="sub">Ask about words and grammar, get examples, or practise a conversation.</p>
        <Notice>The assistant isn&apos;t connected yet. It needs an AI provider key on the server, which is set up in Phase 4. Nothing you type here is sent anywhere.</Notice>

        <div className="panel chat" style={{ marginTop: 20 }}>
          <motion.div className="bubble" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
            <small>Assistant</small>
            Hi! Once I&apos;m connected I can explain grammar, give you example sentences and practise conversations with you.
          </motion.div>
        </div>

        <p style={{ fontWeight: 700, marginBottom: 0 }}>Try asking</p>
        <div className="suggestions">
          {SUGGESTIONS.map((s) => (
            <motion.button key={s} type="button" whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} onClick={() => setDraft(s)}>
              {s}
            </motion.button>
          ))}
        </div>

        <form onSubmit={(e) => e.preventDefault()} className="composer">
          <label htmlFor="ask" className="sr-only">
            Your question
          </label>
          <input id="ask" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Ask about the language you're learning…" autoComplete="off" />
          <button type="submit" className="btn" disabled aria-label="Send (available once the assistant is connected)" title="Available once the assistant is connected">
            <SendHorizontal size={18} aria-hidden />
          </button>
        </form>
      </div>
    </section>
  );
}
