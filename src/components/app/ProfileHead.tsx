"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut } from "lucide-react";
import { PhotoPicker } from "@/components/app/PhotoPicker";
import { signOut } from "@/lib/actions/auth";

const TABS = [
  { href: "/profile", label: "Overview" },
  { href: "/profile/progress", label: "Daily progress" },
  { href: "/profile/badges", label: "Badges" },
  { href: "/settings", label: "Settings" },
];

export function ProfileHead({ name, username, level, joined, avatarUrl }: { name: string; username: string; level: number; joined: string; avatarUrl: string | null }) {
  const path = usePathname();
  return (
    <>
      <div className="me-head">
        <PhotoPicker name={name} avatarUrl={avatarUrl} />
        <div>
          <h1>{name}</h1>
          <p>
            @{username} · Level {level} · Learning since {joined}
          </p>
        </div>
      </div>
      <nav className="sub-tabs" aria-label="Profile">
        {TABS.map((t) => (
          <Link key={t.href} href={t.href} aria-current={path === t.href ? "page" : undefined}>
            {t.label}
          </Link>
        ))}
        <form action={signOut}>
          <button type="submit">
            <LogOut size={17} aria-hidden /> Log out
          </button>
        </form>
      </nav>
    </>
  );
}
