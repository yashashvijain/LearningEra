"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { site } from "@/config/site";
import { Badge, Flame } from "./bits";

const SITE_LINKS = [
  { href: "/#worlds", label: "Worlds" },
  { href: "/#modes", label: "Modes" },
  { href: "/leaderboard", label: "Leaderboard" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/about", label: "About" },
];

const APP_LINKS = [
  { href: "/dashboard", label: "Home" },
  { href: "/learn", label: "Learn" },
  { href: "/modes", label: "Modes" },
  { href: "/leaderboard", label: "Leaderboard" },
  { href: "/assistant", label: "Assistant" },
  { href: "/settings", label: "Settings" },
];

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label={`${site.name} home`}>
      <motion.span className="logo-orb" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 12, ease: "linear" }}>
        <i />
        <i />
        <i />
        <i />
      </motion.span>
      {site.name}
    </Link>
  );
}

export type NavUser = { displayName: string; currentStreak: number; totalXp: number };

/** The sticky Lingoverse bar. `user` is the signed-in learner, null for visitors, undefined while loading. */
export function Nav({ app = false, user }: { app?: boolean; user?: NavUser | null }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const links = app && user ? APP_LINKS : SITE_LINKS;
  const me = user;
  const active = (href: string) => !href.includes("#") && (path === href || path.startsWith(`${href}/`));

  return (
    <header className="nav">
      <Logo />
      <nav className="nav-links" aria-label="Main">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className={active(l.href) ? "active" : undefined} aria-current={active(l.href) ? "page" : undefined}>
            {l.label}
          </Link>
        ))}
      </nav>
      <div className="nav-right">
        {me === undefined ? null : me ? (
          <Link href={app ? "/profile" : "/dashboard"} className="chip" aria-label={`Your profile: ${me.currentStreak} day streak, ${me.totalXp} XP`}>
            <span className="chip-stat" title="Day streak">
              <Flame /> {me.currentStreak}
            </span>
            <span className="chip-stat" title="Total XP">
              {me.totalXp} XP
            </span>
            <Badge name={me.displayName} size={34} />
          </Link>
        ) : (
          <>
            <Link href="/login" className="nav-login">
              Log in
            </Link>
            <Link href="/signup" className="btn btn-sm">
              Start free
            </Link>
          </>
        )}
        <button type="button" className="icon-btn menu-btn" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)}>
          {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
        </button>
      </div>
      {open && (
        <nav className="mobile-panel" aria-label="Menu" onClick={() => setOpen(false)}>
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={active(l.href) ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
          {me ? (
            <>
              <Link href="/dashboard">My dashboard</Link>
              <Link href="/profile">Profile</Link>
              <Link href="/profile/progress">Daily progress</Link>
              <Link href="/profile/badges">Badges</Link>
            </>
          ) : (
            <>
              <Link href="/signup">Create an account</Link>
              <Link href="/login">Log in</Link>
            </>
          )}
        </nav>
      )}
    </header>
  );
}
