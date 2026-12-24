"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { site } from "@/config/site";
import { Badge, Flame } from "./bits";

type NavLink = { href: string; label: string };

const VISITOR_LINKS: NavLink[] = [
  { href: "/#worlds", label: "Worlds" },
  { href: "/#modes", label: "Modes" },
  { href: "/leaderboard", label: "Leaderboard" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/about", label: "About" },
];

const LEARNER_LINKS: NavLink[] = [
  { href: "/dashboard", label: "Home" },
  { href: "/learn", label: "Learn" },
  { href: "/modes", label: "Modes" },
  { href: "/leaderboard", label: "Leaderboard" },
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
      <span className="logo-name">{site.name}</span>
    </Link>
  );
}

export type NavUser = { displayName: string; currentStreak: number; totalXp: number; avatarUrl: string | null };

/** The sticky Learning Era bar, with its links in a menu that slides in from the left.
 *  `user` is the signed-in learner, null for visitors, undefined while loading. */
export function Nav({ user }: { user?: NavUser | null }) {
  const path = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const links = user ? LEARNER_LINKS : VISITOR_LINKS;
  const active = (href: string) => !href.includes("#") && (path === href || path.startsWith(`${href}/`));
  const close = () => menu.current?.close();

  return (
    <>
      <header className={`nav ${user ? "nav-in" : ""}`}>
        <button type="button" className="icon-btn" aria-haspopup="dialog" aria-label="Open menu" onClick={() => menu.current?.showModal()}>
          <Menu size={22} aria-hidden />
        </button>
        <Logo />
        <div className="nav-right">
          {user === undefined ? null : user ? (
            <>
              <span className="stat-box stat-streak" title="Day streak">
                <Flame /> {user.currentStreak}
                <span className="sr-only"> day streak</span>
              </span>
              <span className="stat-box stat-xp" title="Total XP">
                {user.totalXp} XP
              </span>
              <Link href="/profile" className="nav-me" aria-label="Your profile" title="Your profile">
                <Badge name={user.displayName} size={42} src={user.avatarUrl} />
              </Link>
            </>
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
        </div>
      </header>

      {/* Outside the header: its blur would otherwise trap the menu inside the bar. */}
      <dialog ref={menu} className="drawer" aria-label="Menu" onClick={(e) => e.target === e.currentTarget && close()}>
        <div className="drawer-in">
          <div className="drawer-head">
            <span className="logo-name">{site.name}</span>
            <button type="button" className="icon-btn" aria-label="Close menu" onClick={close}>
              <X size={22} aria-hidden />
            </button>
          </div>
          <nav aria-label="Main">
            {links.map((l) => (
              <Link key={l.href} href={l.href} onClick={close} aria-current={active(l.href) ? "page" : undefined}>
                {l.label}
              </Link>
            ))}
            {user === null && (
              <Link href="/login" onClick={close}>
                Log in
              </Link>
            )}
          </nav>
        </div>
      </dialog>
    </>
  );
}
