"use client";

import { useState } from "react";
import { SendHorizontal } from "lucide-react";
import { Illustration } from "@/components/illustrations/Illustration";
import { PreviewNotice } from "@/components/ui/primitives";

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
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <div className="flex items-center gap-4">
        <Illustration name="assistant" size={52} />
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Learning assistant</h1>
          <p className="text-muted">Ask about words and grammar, get examples, or practise a conversation.</p>
        </div>
      </div>

      <PreviewNotice>
        The assistant isn&apos;t connected yet. It needs an AI provider key on the server, which is set up in Phase 4.
        Nothing you type here is sent anywhere.
      </PreviewNotice>

      <div>
        <h2 className="text-sm font-semibold">Try asking</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {SUGGESTIONS.map((s) => (
            <li key={s}>
              <button
                type="button"
                onClick={() => setDraft(s)}
                className="rounded-full border border-border bg-surface px-3.5 py-2 text-left text-sm hover:border-border-strong"
              >
                {s}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <form
        onSubmit={(e) => e.preventDefault()}
        className="flex items-end gap-2 rounded-card border border-border bg-surface p-2"
      >
        <label htmlFor="ask" className="sr-only">
          Your question
        </label>
        <textarea
          id="ask"
          rows={2}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Ask a question about the language you're learning…"
          className="min-h-12 flex-1 resize-none bg-transparent px-2 py-2 text-[15px] outline-none"
        />
        <button
          type="submit"
          disabled
          aria-label="Send (available once the assistant is connected)"
          title="Available once the assistant is connected"
          className="grid h-10 w-10 place-items-center rounded-[10px] bg-accent-strong text-on-accent disabled:opacity-40"
        >
          <SendHorizontal size={18} />
        </button>
      </form>
    </div>
  );
}
