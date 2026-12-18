import { ART } from "./art";

/**
 * Replace any drawing with your own artwork: put `public/illustrations/<name>.svg`
 * (or .png) in place and add the name here. Everything else keeps working.
 */
const CUSTOM: Record<string, string> = {
  // water: "/illustrations/water.svg",
};

export function Illustration({
  name,
  size = 64,
  className,
  label,
}: {
  name: string;
  size?: number;
  className?: string;
  /** Pass a label when the picture carries meaning (e.g. picture-choice answers). */
  label?: string;
}) {
  const custom = CUSTOM[name];
  if (custom) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={custom} alt={label ?? ""} width={size} height={size} className={className} loading="lazy" />;
  }
  const art = ART[name] ?? ART.question;
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      fill="none"
      stroke="var(--ill-ink)"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {art}
    </svg>
  );
}
