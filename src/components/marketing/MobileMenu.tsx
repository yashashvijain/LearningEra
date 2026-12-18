"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { Menu, X } from "lucide-react";
import { buttonClass } from "@/components/ui/Button";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/languages", label: "Languages" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/about", label: "About" },
];

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const id = useId();

  // Close when the route changes or Escape is pressed.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={id}
        aria-label={open ? "Close menu" : "Open menu"}
        className="grid h-9 w-9 place-items-center rounded-[10px] text-muted hover:bg-surface-2 hover:text-text"
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
      {open && (
        <div id={id} className="anim-rise absolute inset-x-0 top-16 border-b border-border bg-bg px-5 pb-5 pt-2 shadow-hover">
          <nav aria-label="Mobile">
            <ul className="flex flex-col">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    aria-current={pathname === n.href ? "page" : undefined}
                    className="block rounded-[10px] px-3 py-3 text-base hover:bg-surface-2 aria-[current=page]:font-semibold"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Link href="/login" className={buttonClass("secondary")}>
              Log in
            </Link>
            <Link href="/signup" className={buttonClass("primary")}>
              Sign up
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
