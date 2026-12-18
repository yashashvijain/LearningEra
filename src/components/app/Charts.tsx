import { cn } from "@/lib/utils";

/** XP per day for one week, as simple bars with values in the accessible name. */
export function WeekBars({ data, goal }: { data: { day: string; xp: number }[]; goal?: number }) {
  const max = Math.max(goal ?? 0, ...data.map((d) => d.xp), 1);
  const total = data.reduce((n, d) => n + d.xp, 0);
  return (
    <figure>
      <div
        className="flex h-36 items-end gap-2 sm:gap-3"
        role="img"
        aria-label={`XP this week: ${data.map((d) => `${d.day} ${d.xp}`).join(", ")}. Total ${total}.`}
      >
        {data.map((d) => (
          <div key={d.day} className="flex flex-1 flex-col items-center gap-2">
            <span className="text-[11px] tabular-nums text-muted">{d.xp || ""}</span>
            <div
              className={cn("w-full max-w-9 rounded-t-md", d.xp ? "bg-accent" : "bg-surface-2")}
              style={{ height: `${Math.max(4, (d.xp / max) * 100)}px` }}
            />
            <span className="text-xs text-muted">{d.day}</span>
          </div>
        ))}
      </div>
      <figcaption className="sr-only">XP earned each day this week</figcaption>
    </figure>
  );
}

/** 12-week learning calendar (minutes per day), GitHub-style but calmer. */
export function LearningCalendar({ minutes }: { minutes: number[] }) {
  const weeks: number[][] = [];
  for (let i = 0; i < minutes.length; i += 7) weeks.push(minutes.slice(i, i + 7));
  const level = (m: number) => (m === 0 ? 0 : m < 8 ? 1 : m < 15 ? 2 : 3);
  const tones = ["bg-surface-2", "bg-accent/30", "bg-accent/60", "bg-accent"];
  const active = minutes.filter(Boolean).length;
  return (
    <figure>
      <div className="flex gap-1 overflow-x-auto" role="img" aria-label={`Learning calendar: active on ${active} of the last ${minutes.length} days.`}>
        {weeks.map((w, wi) => (
          <div key={wi} className="flex flex-col gap-1">
            {w.map((m, di) => (
              <span key={di} className={cn("h-3.5 w-3.5 rounded-[3px]", tones[level(m)])} title={`${m} min`} />
            ))}
          </div>
        ))}
      </div>
      <figcaption className="mt-3 flex items-center gap-2 text-xs text-muted">
        Less
        {tones.map((t) => (
          <span key={t} className={cn("h-3 w-3 rounded-[3px]", t)} aria-hidden />
        ))}
        More
      </figcaption>
    </figure>
  );
}
