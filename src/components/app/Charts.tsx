/** XP per day as Lingoverse bars. */
export function WeekBars({ data }: { data: { day: string; xp: number }[] }) {
  const max = Math.max(1, ...data.map((d) => d.xp));
  return (
    <div className="week" role="img" aria-label={`XP this week: ${data.map((d) => `${d.day} ${d.xp}`).join(", ")}`}>
      {data.map((d) => (
        <div key={d.day}>
          <b>{d.xp || ""}</b>
          <i className={d.xp ? "" : "zero"} style={{ height: d.xp ? `${Math.max(8, (d.xp / max) * 100)}%` : 8 }} />
          <span>{d.day}</span>
        </div>
      ))}
    </div>
  );
}

/** Minutes per day for the last weeks, as a grid of squares (one column per week). */
export function LearningCalendar({ minutes }: { minutes: number[] }) {
  const weeks = Array.from({ length: Math.ceil(minutes.length / 7) }, (_, w) => minutes.slice(w * 7, w * 7 + 7));
  const level = (m: number) => (m === 0 ? "" : m < 8 ? "l1" : m < 15 ? "l2" : "l3");
  const active = minutes.filter(Boolean).length;
  return (
    <div>
      <div className="cal" role="img" aria-label={`Learned on ${active} of the last ${minutes.length} days`}>
        {weeks.map((w, i) => (
          <div key={i}>
            {w.map((m, j) => (
              <i key={j} className={level(m)} title={`${m} min`} />
            ))}
          </div>
        ))}
      </div>
      <p className="field-hint" style={{ display: "flex", alignItems: "center", gap: 6 }}>
        Less <span className="cal" aria-hidden style={{ display: "inline-flex" }}><i /><i className="l1" /><i className="l2" /><i className="l3" /></span> More
      </p>
    </div>
  );
}
