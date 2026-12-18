export type Mood = "happy" | "confused" | "excited" | "encouraging" | "surprised" | "idle";

export const MASCOT_NAME = "Nota";

/**
 * Placeholder mascot: a small folded note. Replace with your own artwork by
 * adding files here, e.g. { happy: "/mascot/happy.svg" }; missing moods keep the placeholder.
 */
const CUSTOM_ART: Partial<Record<Mood, string>> = {};

const INK = "var(--ill-ink)";

function Face({ mood }: { mood: Mood }) {
  switch (mood) {
    case "happy":
      return (
        <>
          <path d="M23 31q3-3 6 0M37 31q3-3 6 0" />
          <path d="M28 39q5 4 10 0" />
        </>
      );
    case "excited":
      return (
        <>
          <path d="M23 31q3-4 6 0M37 31q3-4 6 0" />
          <path d="M27 37h12q-1 7-6 7t-6-7Z" fill={INK} />
          <path d="M54 10v6M51 13h6M9 16v4M7 18h4" />
        </>
      );
    case "encouraging":
      return (
        <>
          <circle cx="26" cy="31" r="1.8" fill={INK} stroke="none" />
          <path d="M37 31q3-3 6 0" />
          <path d="M28 39q5 3 10 0" />
        </>
      );
    case "confused":
      return (
        <>
          <circle cx="26" cy="32" r="1.8" fill={INK} stroke="none" />
          <circle cx="40" cy="32" r="1.8" fill={INK} stroke="none" />
          <path d="M37 26l6-1" />
          <path d="M28 40q2.5-2 5 0t5 0" />
          <path d="M52 12a3.5 3.5 0 1 1 5 3c-1 .6-1.5 1.2-1.5 2.5M55.5 21v.5" />
        </>
      );
    case "surprised":
      return (
        <>
          <circle cx="26" cy="31" r="2.4" fill={INK} stroke="none" />
          <circle cx="40" cy="31" r="2.4" fill={INK} stroke="none" />
          <ellipse cx="33" cy="40" rx="2.5" ry="3" />
        </>
      );
    default:
      return (
        <>
          <circle cx="26" cy="32" r="1.8" fill={INK} stroke="none" />
          <circle cx="40" cy="32" r="1.8" fill={INK} stroke="none" />
          <path d="M30 39q3 2 6 0" />
        </>
      );
  }
}

export function Mascot({ mood = "idle", size = 72, className }: { mood?: Mood; size?: number; className?: string }) {
  const label = `${MASCOT_NAME}, ${mood === "idle" ? "calm" : mood}`;
  const custom = CUSTOM_ART[mood];
  if (custom) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={custom} alt={label} width={size} height={size} className={className} />;
  }
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className={className}
      fill="none"
      stroke={INK}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14 12h28l10 10v30a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4Z" fill="var(--ill-paper)" />
      <path d="M42 12v8a2 2 0 0 0 2 2h8" fill="var(--ill-fill)" />
      <circle cx="21" cy="37" r="2.5" fill="var(--ill-fill)" stroke="none" />
      <circle cx="45" cy="37" r="2.5" fill="var(--ill-fill)" stroke="none" />
      <Face mood={mood} />
    </svg>
  );
}
