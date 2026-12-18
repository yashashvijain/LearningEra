import Link from "next/link";
import { site } from "@/config/site";

/** Original mark: three stepping stones rising left to right. */
export function LogoMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden>
      <rect width="32" height="32" rx="9" fill="var(--accent-strong)" />
      <rect x="6" y="19" width="6" height="6" rx="2" fill="var(--on-accent)" opacity="0.55" />
      <rect x="13" y="14" width="6" height="11" rx="2" fill="var(--on-accent)" opacity="0.8" />
      <rect x="20" y="8" width="6" height="17" rx="2" fill="var(--on-accent)" />
    </svg>
  );
}

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="inline-flex items-center gap-2 rounded-md text-[17px] font-bold tracking-tight">
      <LogoMark />
      <span>{site.name}</span>
    </Link>
  );
}
