"use client";

import { useState } from "react";
import { Illustration } from "@/components/illustrations/Illustration";
import { Card } from "@/components/ui/primitives";
import { cn, formatNumber } from "@/lib/utils";

type Row = { rank: number; username: string; avatar: string; xp: number; you?: boolean };

export function Leaderboard({ weekly, allTime }: { weekly: Row[]; allTime: Row[] }) {
  const [tab, setTab] = useState<"weekly" | "all">("weekly");
  const rows = tab === "weekly" ? weekly : allTime;
  const me = rows.find((r) => r.you);

  return (
    <div className="space-y-4">
      <div role="tablist" aria-label="Period" className="inline-flex rounded-[10px] border border-border bg-surface p-1">
        {(
          [
            ["weekly", "This week"],
            ["all", "All time"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={cn(
              "rounded-[8px] px-4 py-1.5 text-sm font-medium transition-colors",
              tab === id ? "bg-surface-2 text-text" : "text-muted hover:text-text",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {me && (
        <p className="text-sm text-muted">
          You&apos;re <span className="font-semibold text-text">#{me.rank}</span> {tab === "weekly" ? "this week" : "of all time"} with{" "}
          {formatNumber(me.xp)} XP.
        </p>
      )}

      <Card className="overflow-hidden" role="tabpanel">
        <ol>
          {rows.map((r) => (
            <li
              key={r.username}
              aria-current={r.you ? "true" : undefined}
              className={cn("flex items-center gap-4 border-b border-border px-5 py-3 last:border-b-0", r.you && "bg-accent-soft")}
            >
              <span className={cn("w-6 text-right text-sm font-bold tabular-nums", r.rank <= 3 ? "text-gold" : "text-muted")}>{r.rank}</span>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-surface-2">
                <Illustration name={r.avatar} size={28} />
              </span>
              <span className="flex-1 font-medium">
                {r.username}
                {r.you && <span className="ml-2 text-xs font-semibold text-accent-ink">You</span>}
              </span>
              <span className="text-sm font-semibold tabular-nums">{formatNumber(r.xp)} XP</span>
            </li>
          ))}
        </ol>
      </Card>
    </div>
  );
}
