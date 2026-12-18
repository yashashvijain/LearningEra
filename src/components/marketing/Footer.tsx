import Link from "next/link";
import { LogoMark } from "@/components/Logo";
import { Container } from "@/components/ui/primitives";
import { LANGUAGES } from "@/content/languages";
import { site } from "@/config/site";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border">
      <Container className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 font-bold">
            <LogoMark /> {site.name}
          </div>
          <p className="mt-3 max-w-xs text-sm text-muted">{site.tagline}</p>
        </div>
        <FooterCol title="Languages">
          {LANGUAGES.map((l) => (
            <FooterLink key={l.code} href={`/languages/${l.code}`}>
              {l.name}
            </FooterLink>
          ))}
        </FooterCol>
        <FooterCol title="Learn">
          <FooterLink href="/how-it-works">How it works</FooterLink>
          <FooterLink href="/languages">All languages</FooterLink>
          <FooterLink href="/signup">Create an account</FooterLink>
          <FooterLink href="/login">Log in</FooterLink>
        </FooterCol>
        <FooterCol title="About">
          <FooterLink href="/about">About us</FooterLink>
          <FooterLink href="/#faq">FAQ</FooterLink>
        </FooterCol>
      </Container>
      <Container className="border-t border-border py-6 text-xs text-muted">
        © {site.name}. Illustrations and content are original.
      </Container>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-sm font-semibold">{title}</h2>
      <ul className="mt-3 space-y-2">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-sm text-muted hover:text-text">
        {children}
      </Link>
    </li>
  );
}
