"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Badge } from "@/components/lv/bits";
import { formatNumber } from "@/lib/utils";
import { Medal } from "./Medal";

export type Row = { rank: number; username: string; xp: number; you?: boolean };
export type Board = { rows: Row[]; me: { rank: number; xp: number } | null };

/** Gold, silver and bronze on a podium, then everyone else by number. */
export function Leaderboard({ weekly, allTime, weekNote }: { weekly: Board; allTime: Board; weekNote: string }) {
  const [tab, setTab] = useState<"weekly" | "all">("weekly");
  const { rows, me } = tab === "weekly" ? weekly : allTime;
  const rest = rows.slice(3);

  return (
    <div>
      <div role="tablist" aria-label="Period" className="tabs">
        {(
          [
            ["weekly", "This week"],
            ["all", "All time"],
          ] as const
        ).map(([id, label]) => (
          <button key={id} id={`tab-${id}`} role="tab" aria-selected={tab === id} aria-controls="board" onClick={() => setTab(id)}>
            {label}
          </button>
        ))}
      </div>

      <div id="board" role="tabpanel" aria-labelledby={`tab-${tab}`} key={tab}>
        {rows.length === 0 ? (
          <div className="arena-empty">
            <div className="medals">
              <Medal place={2} size={62} />
              <Medal place={1} size={86} />
              <Medal place={3} size={62} />
            </div>
            <h2>All three medals are free</h2>
            <p>Nobody has earned XP {tab === "weekly" ? "this week" : "yet"}. Finish one lesson and gold is yours, for now.</p>
            <Link href="/learn" className="btn btn-lg">
              Start a lesson
            </Link>
          </div>
        ) : (
          <>
            <ol className="podium" aria-label="Top three">
              {rows.slice(0, 3).map((r, i) => (
                <motion.li key={r.username} aria-current={r.you ? "true" : undefined} initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", stiffness: 120, damping: 16, delay: [0.3, 0.15, 0][i] }}>
                  <Badge name={r.username} size={i === 0 ? 76 : 60} />
                  <span className="bname">{r.username}</span>
                  <span className="xp">
                    {formatNumber(r.xp)} XP
                    {r.you && <span className="you">You</span>}
                  </span>
                  <span className="block">
                    <Medal place={r.rank} size={i === 0 ? 92 : 72} />
                  </span>
                </motion.li>
              ))}
            </ol>
            {rest.length > 0 && (
              <ol className="ranks" start={4}>
                {rest.map((r, i) => (
                  <motion.li key={r.username} className={r.you ? "me" : undefined} aria-current={r.you ? "true" : undefined} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: Math.min(0.3 + i * 0.04, 1) }}>
                    <span className="rank">{r.rank <= 3 ? <Medal place={r.rank} size={36} /> : r.rank}</span>
                    <Badge name={r.username} size={42} />
                    <span className="bname">{r.username}</span>
                    {r.you && <span className="you">You</span>}
                    <span className="bxp">{formatNumber(r.xp)} XP</span>
                  </motion.li>
                ))}
              </ol>
            )}
          </>
        )}
        {rows.length > 0 && (
          <p className="my-rank">
            {me && me.xp > 0 ? (
              <span>
                You&apos;re number {formatNumber(me.rank)} with {formatNumber(me.xp)} XP
              </span>
            ) : (
              <span>You&apos;re not on this board yet. Finish a lesson to join it.</span>
            )}
          </p>
        )}
        {tab === "weekly" && <p style={{ textAlign: "center", margin: "16px 0 0", opacity: 0.85 }}>{weekNote}</p>}
      </div>
    </div>
  );
}
