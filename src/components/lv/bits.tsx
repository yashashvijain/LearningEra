/* Small Learning Era pieces shared across pages. */

const BADGE_COLORS = ["#e5383b", "#2563eb", "#0f9d8a", "#f59e0b", "#db2777", "#7c3aed"];

/** A learner's badge: their picture, or a coloured tile with their initial (Learning Era style). */
export function Badge({ name, size = 40, src }: { name: string; size?: number; src?: string | null }) {
  if (src)
    return (
      // eslint-disable-next-line @next/next/no-img-element -- already small, and private to the signed-in learner
      <img className="badge badge-photo" src={src} alt="" width={size} height={size} style={{ width: size, height: size }} />
    );
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const color = BADGE_COLORS[h % BADGE_COLORS.length];
  return (
    <span className="badge" aria-hidden style={{ width: size, height: size, background: color, fontSize: size * 0.48 }}>
      {name.charAt(0).toUpperCase()}
    </span>
  );
}

export function Flame() {
  return (
    <svg width="14" height="16" viewBox="0 0 14 16" aria-hidden="true">
      <path d="M7 0c1 3 5 5 5 9.5A5 5 0 0 1 2 9.5C2 7 3.5 6 4 4c1 1 1.2 2 1.2 3C6.5 5.5 7.5 3 7 0z" fill="#ff6b2c" />
      <path d="M7 8c.6 1.4 2.5 2.4 2.5 4.2a2.5 2.5 0 0 1-5 0C4.5 11 5.5 10.5 7 8z" fill="#ffc53d" />
    </svg>
  );
}

export function Stars({ n, size = 18 }: { n: number; size?: number }) {
  return (
    <span className="stars" role="img" aria-label={`${n} of 3 stars`}>
      {[1, 2, 3].map((i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" className={i <= n ? "on" : ""} aria-hidden="true">
          <path d="M12 2l3 6.6 7.2.8-5.4 4.9 1.5 7.1L12 17.8 5.7 21.4l1.5-7.1L1.8 9.4 9 8.6z" />
        </svg>
      ))}
    </span>
  );
}

export function LockIcon({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="5" y="10" width="14" height="11" rx="2.5" fill="currentColor" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="currentColor" strokeWidth="2.4" fill="none" />
    </svg>
  );
}

export function Loader() {
  return (
    <div className="loader" role="status" aria-label="Loading">
      <span />
      <span />
      <span />
    </div>
  );
}
