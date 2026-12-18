/** Original hero scene: a learner on a cushion with a book and headphones,
 *  greetings floating in speech bubbles. Pure SVG, themable. */
export function HeroArt({ className }: { className?: string }) {
  const ink = "var(--ill-ink)";
  return (
    <svg
      viewBox="0 0 360 300"
      className={className}
      role="img"
      aria-label="Illustration of a learner reading with headphones, surrounded by greetings in several languages"
      fill="none"
      stroke={ink}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* soft ground */}
      <ellipse cx="180" cy="262" rx="140" ry="14" fill="var(--ill-fill-2)" stroke="none" />

      {/* plant */}
      <path d="M292 214h34l-5 44h-24Z" fill="var(--ill-fill)" />
      <path d="M309 214v-34" />
      <path d="M309 196c-12 0-20-8-20-19 12 0 20 8 20 19ZM309 188c0-12 8-20 19-20 0 12-8 20-19 20Z" fill="var(--ill-fill-2)" />

      {/* cushion */}
      <path d="M110 246c0-12 30-18 70-18s70 6 70 18-30 16-70 16-70-4-70-16Z" fill="var(--ill-fill)" />

      {/* body */}
      <path d="M138 236c4-30 18-50 42-50s38 20 42 50Z" fill="var(--ill-fill-2)" />
      {/* legs crossed */}
      <path d="M128 240c20-10 44-10 60-4M232 240c-20-10-44-10-60-4" />

      {/* head + hair */}
      <circle cx="180" cy="150" r="24" fill="var(--ill-paper)" />
      <path d="M157 146c0-16 10-25 23-25s23 9 23 25c-8-6-18-9-28-8-7 .5-13 3.5-18 8Z" fill={ink} />
      <circle cx="172" cy="153" r="1.8" fill={ink} stroke="none" />
      <circle cx="188" cy="153" r="1.8" fill={ink} stroke="none" />
      <path d="M175 161q5 3.5 10 0" />

      {/* headphones */}
      <path d="M154 150a26 26 0 0 1 52 0" />
      <rect x="148" y="146" width="10" height="18" rx="4" fill="var(--ill-fill)" />
      <rect x="202" y="146" width="10" height="18" rx="4" fill="var(--ill-fill)" />

      {/* open book */}
      <path d="M180 214c-14-8-30-9-46-7v-26c16-2 32-1 46 7 14-8 30-9 46-7v26c-16-2-32-1-46 7Z" fill="var(--ill-paper)" />
      <path d="M180 188v26" />
      <path d="M144 194c8-1 18 0 26 3M190 197c8-3 18-4 26-3" opacity="0.5" />

      {/* sound waves */}
      <path d="M224 140c5 6 5 14 0 20M232 134c9 9 9 23 0 32" opacity="0.7" />

      {/* greeting bubbles */}
      <g>
        <path d="M30 60h84a8 8 0 0 1 8 8v22a8 8 0 0 1-8 8H66l-12 10v-10H30a8 8 0 0 1-8-8V68a8 8 0 0 1 8-8Z" fill="var(--ill-paper)" />
        <text x="72" y="85" textAnchor="middle" fontSize="15" fill={ink} stroke="none" fontWeight="600" lang="fr">
          Bonjour
        </text>
      </g>
      <g>
        <path d="M236 30h92a8 8 0 0 1 8 8v22a8 8 0 0 1-8 8h-28l-12 10V68h-52a8 8 0 0 1-8-8V38a8 8 0 0 1 8-8Z" fill="var(--ill-fill)" />
        <text x="282" y="55" textAnchor="middle" fontSize="15" fill={ink} stroke="none" fontWeight="600" lang="ja">
          こんにちは
        </text>
      </g>
      <g>
        <path d="M18 150h64a8 8 0 0 1 8 8v20a8 8 0 0 1-8 8H58l-10 9v-9H18a8 8 0 0 1-8-8v-20a8 8 0 0 1 8-8Z" fill="var(--ill-fill-2)" />
        <text x="50" y="173" textAnchor="middle" fontSize="15" fill={ink} stroke="none" fontWeight="600" lang="es">
          ¡Hola!
        </text>
      </g>
      <g>
        <path d="M262 110h68a8 8 0 0 1 8 8v20a8 8 0 0 1-8 8h-36l-10 9v-9h-22a8 8 0 0 1-8-8v-20a8 8 0 0 1 8-8Z" fill="var(--ill-paper)" />
        <text x="296" y="133" textAnchor="middle" fontSize="15" fill={ink} stroke="none" fontWeight="600" lang="ko">
          안녕하세요
        </text>
      </g>
      <g>
        <path d="M140 22h56a8 8 0 0 1 8 8v20a8 8 0 0 1-8 8h-20l-8 8v-8h-28a8 8 0 0 1-8-8V30a8 8 0 0 1 8-8Z" fill="var(--ill-paper)" />
        <text x="168" y="45" textAnchor="middle" fontSize="15" fill={ink} stroke="none" fontWeight="600" lang="zh">
          你好
        </text>
      </g>

      {/* little sparkles */}
      <path d="M118 128v8M114 132h8M246 196v6M243 199h6" opacity="0.6" />
    </svg>
  );
}
