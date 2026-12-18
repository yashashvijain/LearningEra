/* Original line illustrations, 64×64 grid, 2px ink stroke.
   Fills use --ill-fill (warm), --ill-fill-2 (sage) and --ill-paper. */

const F = "var(--ill-fill)";
const F2 = "var(--ill-fill-2)";
const P = "var(--ill-paper)";

export const ART: Record<string, React.ReactNode> = {
  water: (
    <>
      <path d="M20 12h24l-3.4 40a4 4 0 0 1-4 3.7H27.4a4 4 0 0 1-4-3.7Z" fill={P} />
      <path d="M21.6 30c3.4-2 6.8 2 10.2 0s6.8-2 10.6 0l-1.8 22a4 4 0 0 1-4 3.7H27.4a4 4 0 0 1-4-3.7Z" fill={F2} stroke="none" />
      <path d="M20 12h24l-3.4 40a4 4 0 0 1-4 3.7H27.4a4 4 0 0 1-4-3.7Z" />
      <path d="M21.6 30c3.4-2 6.8 2 10.2 0s6.8-2 10.6 0" />
      <path d="M26 38v8" opacity="0.5" />
    </>
  ),
  tea: (
    <>
      <path d="M10 50h44" />
      <path d="M16 28h30v6a13 13 0 0 1-13 13h-4a13 13 0 0 1-13-13Z" fill={F2} />
      <path d="M46 31h3a5 5 0 0 1 0 10h-4" />
      <path d="M26 21c-3-3-1-6 0-8M34 21c-3-3-1-6 0-8" />
    </>
  ),
  coffee: (
    <>
      <rect x="16" y="22" width="26" height="30" rx="5" fill={F} />
      <path d="M42 28h4a6 6 0 0 1 0 12h-4" />
      <path d="M16 30h26" opacity="0.5" />
      <path d="M24 16c-2-3 0-5 1-7M32 16c-2-3 0-5 1-7" />
    </>
  ),
  bread: (
    <>
      <path d="M10 34a11 11 0 0 1 11-12h22a11 11 0 0 1 11 12v14a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4Z" fill={F} />
      <path d="M22 30l4 5M31 29l4 5M40 30l4 5" />
    </>
  ),
  rice: (
    <>
      <path d="M44 8 30 30M50 10 34 31" />
      <path d="M15 33c4-9 30-9 34 0" fill={P} />
      <path d="M11 33h42a21 21 0 0 1-42 0Z" fill={F2} />
      <path d="M26 54h12" />
    </>
  ),
  apple: (
    <>
      <path d="M32 22c-9-6-20 1-18 14 2 12 10 19 18 15 8 4 16-3 18-15 2-13-9-20-18-14Z" fill={F} />
      <path d="M32 22c0-5 2-9 5-11" />
      <path d="M35 16c5-4 10-3 11 1-5 3-9 3-11-1Z" fill={F2} />
    </>
  ),
  hello: (
    <>
      <path
        d="M23 36V21a3 3 0 0 1 6 0v11M29 31V16a3 3 0 0 1 6 0v15M35 31V18a3 3 0 0 1 6 0v15M41 33v-8a3 3 0 0 1 6 0v13c0 10-6 17-15 17-6 0-9-3-12-8l-6-9a3 3 0 0 1 5-4l4 5"
        fill={P}
      />
      <path d="M13 14c-3 4-3 8 0 12M52 8c3 4 3 8 0 12" />
    </>
  ),
  thanks: (
    <>
      <path d="M12 12h40a4 4 0 0 1 4 4v22a4 4 0 0 1-4 4H30l-9 8v-8h-9a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4Z" fill={P} />
      <path d="M32 36c-8-5-10-9-8-12s6-2 8 1c2-3 6-4 8-1s0 7-8 12Z" fill={F} />
    </>
  ),
  excuse: (
    <>
      <circle cx="26" cy="18" r="7" fill={P} />
      <path d="M14 56V42a12 12 0 0 1 24 0v14" fill={F2} />
      <path d="M36 36 46 20" />
      <circle cx="47" cy="17" r="3.5" fill={P} />
    </>
  ),
  goodbye: (
    <>
      <rect x="14" y="10" width="26" height="44" rx="2" fill={P} />
      <path d="M14 10l13 5v44l-13-5Z" fill={F} />
      <circle cx="23" cy="36" r="1.5" fill="var(--ill-ink)" />
      <path d="M44 32h14M53 27l5 5-5 5" />
    </>
  ),
  morning: (
    <>
      <path d="M8 46h48" />
      <path d="M19 46a13 13 0 0 1 26 0Z" fill={F} />
      <path d="M32 18v6M14 28l4 4M50 28l-4 4M8 38h5M51 38h5" />
      <path d="M16 52h10M34 52h14" opacity="0.5" />
    </>
  ),
  evening: (
    <>
      <path d="M38 12a19 19 0 1 0 14 31A15 15 0 1 1 38 12Z" fill={F} />
      <path d="M14 14v4M12 16h4M50 22v3M48.5 23.5h3" />
    </>
  ),
  person: (
    <>
      <circle cx="32" cy="22" r="10" fill={P} />
      <path d="M14 56a18 18 0 0 1 36 0" fill={F2} />
    </>
  ),
  name: (
    <>
      <rect x="10" y="18" width="44" height="32" rx="5" fill={P} />
      <path d="M10 23a5 5 0 0 1 5-5h34a5 5 0 0 1 5 5v5H10Z" fill={F} />
      <path d="M18 38h28M18 44h16" />
    </>
  ),
  drink: (
    <>
      <circle cx="24" cy="26" r="11" fill={P} />
      <circle cx="21" cy="24" r="1.2" fill="var(--ill-ink)" />
      <path d="M12 58a12 12 0 0 1 24 0" fill={F2} />
      <path d="M33 28 47 20l4 14-12 7Z" fill={F2} />
      <path d="M34.5 30.5 46 24" opacity="0.6" />
    </>
  ),
  numbers: (
    <>
      <rect x="8" y="30" width="16" height="16" rx="3" fill={P} />
      <rect x="24" y="22" width="16" height="24" rx="3" fill={F2} />
      <rect x="40" y="14" width="16" height="32" rx="3" fill={F} />
      <path d="M16 35v6M30 30h4v4h-4v4h4M46 22h4v4h-3 3v4h-4" />
      <path d="M6 50h52" />
    </>
  ),
  question: (
    <>
      <path d="M12 12h40a4 4 0 0 1 4 4v22a4 4 0 0 1-4 4H30l-9 8v-8h-9a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4Z" fill={P} />
      <path d="M27 22a5 5 0 1 1 7 4.6c-1.4.7-2 1.6-2 3.4" />
      <circle cx="32" cy="35" r="1.4" fill="var(--ill-ink)" />
    </>
  ),
  map: (
    <>
      <path d="M8 18l14-6 20 6 14-6v34l-14 6-20-6-14 6Z" fill={P} />
      <path d="M22 12v34M42 18v34" opacity="0.5" />
      <path d="M32 40s-8-8-8-14a8 8 0 0 1 16 0c0 6-8 14-8 14Z" fill={F} />
      <circle cx="32" cy="26" r="2.5" />
    </>
  ),
  bag: (
    <>
      <path d="M14 22h36l-3 32H17Z" fill={F2} />
      <path d="M24 26v-6a8 8 0 0 1 16 0v6" />
    </>
  ),
  train: (
    <>
      <rect x="16" y="10" width="32" height="38" rx="8" fill={P} />
      <rect x="21" y="16" width="22" height="12" rx="3" fill={F2} />
      <circle cx="24" cy="38" r="2" fill="var(--ill-ink)" />
      <circle cx="40" cy="38" r="2" fill="var(--ill-ink)" />
      <path d="M22 48l-6 8M42 48l6 8M10 56h44" />
    </>
  ),
  chat: (
    <>
      <path d="M8 12h30a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H22l-7 6v-6H8a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4Z" fill={P} />
      <path d="M26 28h30a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4h-7v6l-7-6H26a4 4 0 0 1-4-4V32a4 4 0 0 1 4-4Z" fill={F} />
      <path d="M12 21h18M30 38h20M30 43h12" opacity="0.6" />
    </>
  ),
  headphones: (
    <>
      <path d="M12 38v-6a20 20 0 0 1 40 0v6" />
      <rect x="9" y="36" width="11" height="18" rx="4" fill={F} />
      <rect x="44" y="36" width="11" height="18" rx="4" fill={F} />
    </>
  ),
  speak: (
    <>
      <rect x="24" y="8" width="14" height="26" rx="7" fill={F} />
      <path d="M18 28a13 13 0 0 0 26 0M31 41v9M23 50h16" />
      <path d="M50 20c3 4 3 9 0 13M55 15c6 7 6 16 0 23" />
    </>
  ),
  steps: (
    <>
      <path d="M8 54h12V42h12V30h12V18h12" fill="none" />
      <path d="M8 54h12V42h12V30h12V18h12v36Z" fill={F2} stroke="none" />
      <path d="M50 18V6l8 3-8 3" fill={F} />
    </>
  ),
  assistant: (
    <>
      <path d="M10 14h36a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H26l-9 8v-8h-7a4 4 0 0 1-4-4V18a4 4 0 0 1 4-4Z" fill={P} />
      <path d="M20 28h0M28 28h0M36 28h0" strokeWidth="4" />
      <path d="M54 6v8M50 10h8M56 26v4M54 28h4" />
    </>
  ),
  badge: (
    <>
      <path d="M22 36 16 56l8-4 4 8 5-16M42 36l6 20-8-4-4 8-5-16" fill={F} />
      <circle cx="32" cy="26" r="16" fill={P} />
      <path d="m32 17 2.8 5.6 6.2.9-4.5 4.4 1.1 6.1-5.6-2.9-5.6 2.9 1.1-6.1-4.5-4.4 6.2-.9Z" fill={F2} />
    </>
  ),
  calendar: (
    <>
      <rect x="10" y="14" width="44" height="40" rx="5" fill={P} />
      <path d="M10 26h44M22 8v10M42 8v10" />
      <rect x="18" y="32" width="8" height="7" rx="1.5" fill={F} />
      <rect x="28" y="32" width="8" height="7" rx="1.5" fill={F2} />
      <rect x="38" y="32" width="8" height="7" rx="1.5" fill={F2} />
      <rect x="18" y="42" width="8" height="7" rx="1.5" fill={F2} />
    </>
  ),
  globe: (
    <>
      <circle cx="32" cy="30" r="20" fill={F2} />
      <path d="M12 30h40M32 10c-8 8-8 32 0 40M32 10c8 8 8 32 0 40" />
      <path d="M24 56h16M32 50v6" />
    </>
  ),
  book: (
    <>
      <path d="M32 18c-6-4-14-5-22-4v36c8-1 16 0 22 4 6-4 14-5 22-4V14c-8-1-16 0-22 4Z" fill={P} />
      <path d="M32 18v36" />
      <path d="M16 24c4 0 8 .5 11 2M16 31c4 0 8 .5 11 2M37 26c3-1.5 7-2 11-2" opacity="0.6" />
    </>
  ),
  cards: (
    <>
      <rect x="14" y="16" width="30" height="38" rx="4" transform="rotate(-8 29 35)" fill={F2} />
      <rect x="22" y="12" width="30" height="38" rx="4" fill={P} />
      <path d="M30 26h14M30 32h10" />
    </>
  ),
  target: (
    <>
      <circle cx="30" cy="34" r="20" fill={P} />
      <circle cx="30" cy="34" r="12" fill={F} />
      <circle cx="30" cy="34" r="4" fill={P} />
      <path d="M30 34 52 12M46 12h6v6" />
    </>
  ),
  plant: (
    <>
      <path d="M20 40h24l-3 16H23Z" fill={F} />
      <path d="M32 40V22" />
      <path d="M32 30c-8 0-13-5-13-12 8 0 13 5 13 12ZM32 24c0-8 5-13 13-13 0 8-5 13-13 13Z" fill={F2} />
    </>
  ),
};

export const ILLUSTRATION_NAMES = Object.keys(ART);
