"use client";

import type { Language, VocabItem } from "@/content/types";
import { Illustration } from "@/components/illustrations/Illustration";
import { SpeakButton } from "@/components/audio/SpeakButton";
import { speak } from "@/lib/speech";

/** Presents one new word or sentence: picture, script, reading, meaning, audio. */
export function IntroCard({ item, language }: { item: VocabItem; language: Language }) {
  const isSentence = !!item.tokens?.length;
  return (
    <div className="anim-rise space-y-6">
      <p className="text-xs font-semibold uppercase tracking-wide text-accent-ink">{isSentence ? "New sentence" : "New word"}</p>
      <div className="grid gap-6 rounded-card border border-border bg-surface p-6 sm:grid-cols-[auto_1fr] sm:items-center sm:p-8">
        <Illustration name={item.illustration} size={150} label={item.meaning} className="mx-auto" />
        <div className="text-center sm:text-left">
          <p lang={language.code} className={isSentence ? "text-3xl font-semibold leading-snug" : "text-5xl font-semibold"}>
            {item.text}
          </p>
          {item.reading && (
            <p lang={language.code} className="mt-2 text-muted">
              {item.reading}
            </p>
          )}
          {item.romanization && <p className="mt-1 text-lg">{item.romanization}</p>}
          <p className="mt-3 text-lg text-muted">{item.meaning}</p>
          <div className="mt-5 flex items-center justify-center gap-2 sm:justify-start">
            <SpeakButton text={item.text} locale={language.ttsLocale} label="Play pronunciation" size="lg" />
            <SpeakButton text={item.text} locale={language.ttsLocale} label="Play slowly" slow />
          </div>
        </div>
      </div>

      {item.tokens && (
        <div>
          <p className="text-sm font-semibold">Word by word</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {item.tokens.map((t, i) => (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => speak(t.text, language.ttsLocale, 0.8)}
                  className="rounded-[10px] border border-border bg-surface px-3 py-2 text-left hover:border-border-strong"
                  aria-label={`Play ${t.romanization ?? t.text}${t.meaning ? `, ${t.meaning}` : ""}`}
                >
                  <span lang={language.code} className="block text-lg font-medium">
                    {t.text}
                  </span>
                  <span className="block text-xs text-muted">
                    {t.romanization}
                    {t.meaning && ` · ${t.meaning}`}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {item.note && <p className="rounded-[10px] bg-surface-2 px-4 py-3 text-sm text-muted">{item.note}</p>}
    </div>
  );
}
