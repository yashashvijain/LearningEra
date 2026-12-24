/** XP per day as Learning Era bars. */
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
