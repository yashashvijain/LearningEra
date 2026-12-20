"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { METHODS } from "./methods-data";
import { MethodDemo } from "./Methods";

/** The twelve learning modes. Each card opens that mode's lessons. */
export function MethodGrid() {
  return (
    <div className="methods">
      {METHODS.map((m, i) => (
        <motion.article
          key={m.id}
          className="method method-link"
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.04 * i }}
          whileHover={{ y: -6 }}
        >
          <MethodDemo id={m.id} />
          <h3>
            <Link href={`/modes/${m.id}`}>{m.name}</Link>
          </h3>
          <p>{m.text}</p>
          <span className="method-cta" aria-hidden>
            Practise in this mode →
          </span>
        </motion.article>
      ))}
    </div>
  );
}
