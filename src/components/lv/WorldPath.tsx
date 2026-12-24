"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Illustration } from "@/components/illustrations/Illustration";
import { LockIcon } from "./bits";

export type PathNode = {
  id: string;
  number: number;
  title: string;
  meta: string;
  icon: string;
  state: "done" | "current" | "open" | "locked";
  kinds: string[];
  href: string | null;
};
export type PathTopic = { id: string; index: number; title: string; description: string; illustration: string; done: number; total: number; nodes: PathNode[] };

const MotionLink = motion.create(Link);

/** The zigzag lesson path, grouped by topic. */
export function WorldPath({ topics, lang }: { topics: PathTopic[]; lang: string }) {
  let n = 0;
  return (
    <ol className="path">
      {topics.map((t) => (
        <li key={t.id} style={{ listStyle: "none" }}>
          <div className="path-topic">
            <div>
              <span className="pt-art">
                <Illustration name={t.illustration} size={44} />
              </span>
              <span>
                <small>
                  Topic {t.index} · {t.done}/{t.total} done
                </small>
                <strong>{t.title}</strong>
                <span className="pt-text">{t.description}</span>
              </span>
            </div>
          </div>
          <ol style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {t.nodes.map((node) => {
              const i = n++;
              const unlocked = node.state !== "locked";
              const label = `${node.title}${unlocked ? "" : " (locked)"}`;
              const orbInner = (
                <>
                  {node.state === "current" && <span className="pulse" />}
                  <span className="node-icon" lang={unlocked ? lang : undefined}>
                    {unlocked ? node.icon : <LockIcon />}
                  </span>
                </>
              );
              return (
                <motion.li
                  key={node.id}
                  className={`node ${node.state === "done" ? "done" : unlocked ? "open" : "locked"} ${i % 2 ? "right" : "left"}`}
                  initial={{ opacity: 0, x: i % 2 ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ type: "spring", stiffness: 120 }}
                >
                  {node.href ? (
                    <MotionLink href={node.href} className="node-orb" aria-label={label} whileHover={{ scale: 1.08, rotate: -3 }} whileTap={{ scale: 0.94 }}>
                      {orbInner}
                    </MotionLink>
                  ) : (
                    <span className="node-orb" role="img" aria-label={label}>
                      {orbInner}
                    </span>
                  )}
                  <div className="node-info">
                    <span className="node-num">
                      Lesson {node.number}
                      {node.state === "current" && <span className="node-tag">Continue</span>}
                      {node.state === "open" && <span className="node-tag">Preview</span>}
                    </span>
                    <h3>{node.href ? <Link href={node.href} style={{ textDecoration: "none" }}>{node.title}</Link> : node.title}</h3>
                    <p>{node.meta}</p>
                    {node.kinds.length > 0 && (
                      <div className="node-kinds">
                        {node.kinds.map((k) => (
                          <span key={k}>{k}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </li>
      ))}
    </ol>
  );
}
