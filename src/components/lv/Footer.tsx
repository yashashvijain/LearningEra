import Link from "next/link";
import { site } from "@/config/site";
import { LANGUAGES } from "@/content";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-in">
          <div>
            <strong className="logo-text">{site.name}</strong>
            <p>French, Spanish, Korean, Chinese, Japanese and English, one world at a time.</p>
          </div>
          <nav aria-label="Languages">
            {LANGUAGES.map((l) => (
              <Link key={l.code} href={`/languages/${l.code}`} lang={l.code}>
                {l.nativeName}
              </Link>
            ))}
          </nav>
        </div>
        <div className="footer-links">
          <Link href="/languages">All worlds</Link>
          <Link href="/leaderboard">Leaderboard</Link>
          <Link href="/how-it-works">How it works</Link>
          <Link href="/about">About</Link>
          <Link href="/signup">Create an account</Link>
          <Link href="/login">Log in</Link>
        </div>
      </div>
    </footer>
  );
}
