"use client";

import { motion, type Transition } from "framer-motion";
import { Mic } from "lucide-react";
import { Illustration } from "@/components/illustrations/Illustration";
import type { METHODS } from "./methods-data";

const loop: Transition = { repeat: Infinity, repeatType: "reverse", duration: 1.6, ease: "easeInOut" };

function Wave({ color = "#f59e0b" }: { color?: string }) {
  return (
    <div className="demo demo-wave">
      {Array.from({ length: 9 }, (_, i) => (
        <motion.i key={i} style={{ background: color }} animate={{ scaleY: [0.3, 1, 0.5] }} transition={{ repeat: Infinity, duration: 0.9, delay: i * 0.08, ease: "easeInOut" }} />
      ))}
    </div>
  );
}

export function MethodDemo({ id }: { id: (typeof METHODS)[number]["id"] }) {
  switch (id) {
    case "image_to_word":
      return (
        <div className="demo demo-pic" aria-hidden>
          <span className="pic">
            <Illustration name="water" size={48} />
          </span>
          <motion.span className="demo-choice" animate={{ scale: [0.9, 1] }} transition={loop}>
            <motion.span animate={{ backgroundColor: ["#ffffff", "#22c55e"] }} transition={loop}>
              水
            </motion.span>
          </motion.span>
        </div>
      );
    case "word_to_image":
      return (
        <div className="demo" aria-hidden>
          <div className="demo-pics">
            {[0, 1, 2].map((i) => (
              <motion.span key={i} animate={i === 1 ? { backgroundColor: ["#2f3540", "#16a34a"] } : {}} transition={loop}>
                <Illustration name={["rice", "water", "tea"][i]} size={34} />
              </motion.span>
            ))}
          </div>
        </div>
      );
    case "multiple_choice":
      return (
        <div className="demo demo-choice" aria-hidden>
          {["おはよう", "こんばんは"].map((t, i) => (
            <motion.span key={t} animate={i ? { backgroundColor: ["#ffffff", "#22c55e"] } : {}} transition={loop}>
              {t}
            </motion.span>
          ))}
        </div>
      );
    case "fill_blank":
      return (
        <div className="demo" aria-hidden>
          <span className="demo-blank" style={{ color: "#fff" }}>
            水
            <motion.b animate={{ opacity: [0, 1], y: [-14, 0] }} transition={loop}>
              を
            </motion.b>
            飲む
          </span>
        </div>
      );
    case "translate":
      return (
        <div className="demo" aria-hidden>
          <span className="demo-type" style={{ color: "#fff" }}>
            <motion.span style={{ display: "inline-block", overflow: "hidden", whiteSpace: "nowrap" }} animate={{ width: [0, 132] }} transition={{ ...loop, duration: 2 }}>
              Thank you!
            </motion.span>
            <motion.i animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.6 }} />
          </span>
        </div>
      );
    case "arrange":
      return (
        <div className="demo demo-build" aria-hidden>
          {["Je", "voudrais", "un café"].map((w, i) => (
            <motion.span key={w} animate={{ y: [30, 0], opacity: [0.3, 1] }} transition={{ ...loop, delay: i * 0.2 }}>
              {w}
            </motion.span>
          ))}
        </div>
      );
    case "listening":
      return <Wave />;
    case "pronunciation":
      return (
        <div className="demo" aria-hidden>
          <span className="demo-mic">
            <Mic size={26} color="#fff" />
          </span>
        </div>
      );
    case "flashcards":
      return (
        <div className="demo" aria-hidden>
          <motion.div className="mini-card" animate={{ rotateY: [0, 180] }} transition={{ ...loop, repeatDelay: 1 }}>
            <span className="f">あ</span>
            <span className="b">a</span>
          </motion.div>
        </div>
      );
    case "sentence_build":
      return (
        <div className="demo demo-build" aria-hidden>
          {["I", "drink", "water"].map((w, i) => (
            <motion.span key={w} animate={{ x: [i * 20 - 20, 0], opacity: [0.2, 1] }} transition={{ ...loop, delay: i * 0.25 }}>
              {w}
            </motion.span>
          ))}
        </div>
      );
    case "conversation":
      return (
        <div className="demo demo-chat" aria-hidden>
          <motion.span animate={{ opacity: [0, 1], y: [8, 0] }} transition={loop}>
            Bonjour !
          </motion.span>
          <motion.span className="me" animate={{ opacity: [0, 1], y: [8, 0] }} transition={{ ...loop, delay: 0.5 }}>
            Bonjour !
          </motion.span>
        </div>
      );
    case "audio_comprehension":
      return <Wave color="#7c3aed" />;
  }
}
