const METALS: Record<number, { name: string; face: string; edge: string; ink: string }> = {
  1: { name: "Gold medal, first place", face: "#ffcf4a", edge: "#c98a0a", ink: "#6b4500" },
  2: { name: "Silver medal, second place", face: "#dfe5ec", edge: "#8d98a7", ink: "#3d4653" },
  3: { name: "Bronze medal, third place", face: "#e2955f", edge: "#96512a", ink: "#4d230c" },
};

/** A gold, silver or bronze medal on an orange ribbon. Falls back to the plain number. */
export function Medal({ place, size = 72 }: { place: number; size?: number }) {
  const m = METALS[place];
  if (!m) return <span className="rank">{place}</span>;
  return (
    <svg width={size} height={size} viewBox="0 0 72 72" role="img" aria-label={m.name}>
      <path d="M18 2H32L42 30 32 36Z" fill="#c2410c" />
      <path d="M54 2H40L30 30 40 36Z" fill="#ff6a00" />
      <circle cx="36" cy="48" r="22" fill={m.edge} />
      <circle cx="36" cy="46" r="22" fill={m.face} />
      <circle cx="36" cy="46" r="16.5" fill="none" stroke={m.edge} strokeWidth="2" />
      <path d="M20 38A18 18 0 0 1 34 27.500" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".75" />
      <text x="36" y="53.500" textAnchor="middle" fontFamily="Outfit, sans-serif" fontWeight="800" fontSize="21" fill={m.ink}>
        {place}
      </text>
    </svg>
  );
}
