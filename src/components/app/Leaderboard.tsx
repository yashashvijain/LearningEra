"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/lv/bits";
import { formatNumber } from "@/lib/utils";

type Row = { rank: number; username: string; avatar: string; xp: number; you?: boolean };

export function Leaderboard({ weekly, allTime }: { weekly: Row[]; allTime: Row[] }) {
  const [tab, setTab] = useState<"weekly" | "all">("weekly");
  const rows = tab === "weekly" ? weekly : allTime;
  const me = rows.find((r) => r.you);

  return (
    <div>
      <div role="tablist" aria-label="Period" className="tabs">
        {(
          [
            ["weekly", "This week"],
            ["all", "All time"],
          ] as const
        ).map(([id, label]) => (
          <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)}>
            {label}
          </button>
        ))}
      </div>
      {me && (
        <p className="sub">
          You&apos;re <b>#{me.rank}</b> {tab === "weekly" ? "this week" : "of all time"} with {formatNumber(me.xp)} XP.
        </p>
      )}
      <ol className="board" role="tabpanel" key={tab}>
        {rows.map((r, i) => (
          <motion.li
            key={r.username}
            className={r.you ? "me" : undefined}
            aria-current={r.you ? "true" : undefined}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.04 }}
          >
            <span className={`rank ${r.rank <= 3 ? "top" : ""}`}>{r.rank}</span>
            <Badge name={r.username} size={40} />
            <span className="bname">
              {r.username}
              {r.you && <small>You</small>}
            </span>
            <span className="bxp">{formatNumber(r.xp)} XP</span>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
