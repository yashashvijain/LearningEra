"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { Language, VocabItem } from "@/content/types";
import { Illustration } from "@/components/illustrations/Illustration";
import { SpeakButton } from "@/components/audio/SpeakButton";
import { speak } from "@/lib/speech";

/** A Learning Era story card for one new word or sentence: tap to flip, hear it, then continue. */
export function IntroCard({ item, language, onDone, last }: { item: VocabItem; language: Language; onDone: () => void; last: boolean }) {
  const [flipped, setFlipped] = useState(false);
  const isSentence = !!item.tokens?.length;

  useEffect(() => {
    const t = setTimeout(() => void speak(item.text, language.ttsLocale, 0.95), 300);
    return () => clearTimeout(t);
  }, [item.text, language.ttsLocale]);

  return (
    <div>
      <p className="step-hint">Tap the card to flip it.</p>
      <div className="card-stage">
        <motion.div className="flip-wrap" initial={{ x: 160, opacity: 0, rotate: 8 }} animate={{ x: 0, opacity: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 220, damping: 24 }}>
          <motion.button
            type="button"
            className="flip"
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{ type: "spring", stiffness: 160, damping: 18 }}
            onClick={() => setFlipped((f) => !f)}
            aria-label={flipped ? "Show the front of the card" : `Flip the card to see what ${item.text} means`}
          >
            <span className="face front">
              <span className="pic-chip">
                <Illustration name={item.illustration} size={isSentence ? 64 : 84} label={item.meaning} />
              </span>
              <b lang={language.code} className={isSentence || item.text.length > 4 ? "long" : undefined}>
                {item.text}
              </b>
            </span>
            <span className="face back">
              {item.reading && (
                <small lang={language.code} className="cjk">
                  {item.reading}
                </small>
              )}
              {item.romanization && <b>{item.romanization}</b>}
              <em>{item.meaning}</em>
            </span>
          </motion.button>
        </motion.div>
      </div>

      <div className="card-controls">
        <SpeakButton text={item.text} locale={language.ttsLocale} label="Play pronunciation" />
        <SpeakButton text={item.text} locale={language.ttsLocale} label="Play slowly" slow />
        <button type="button" className="btn" onClick={onDone} autoFocus>
          {last ? "Start practising" : "Next"}
        </button>
      </div>

      {item.tokens && (
        <div className="tokens" aria-label="Word by word">
          {item.tokens.map((t, i) => (
            <motion.button
              key={i}
              type="button"
              className="token"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => void speak(t.text, language.ttsLocale, 0.8)}
              aria-label={`Play ${t.romanization ?? t.text}${t.meaning ? `, ${t.meaning}` : ""}`}
            >
              <b lang={language.code}>{t.text}</b>
              <small>
                {t.romanization}
                {t.meaning && ` · ${t.meaning}`}
              </small>
            </motion.button>
          ))}
        </div>
      )}

      {item.note && <p className="tip">{item.note}</p>}
    </div>
  );
}
