export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function formatNumber(n: number) {
  return new Intl.NumberFormat("en").format(n);
}

export function formatMinutes(total: number) {
  const h = Math.floor(total / 60);
  const m = total % 60;
  return h ? `${h} h ${m} min` : `${m} min`;
}

/** "45 sec", "6 min" or "1 h 5 min". */
export function formatSeconds(s: number) {
  return s < 60 ? `${s} sec` : formatMinutes(Math.round(s / 60));
}
