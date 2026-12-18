import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Language } from "@/content/types";
import { Badge } from "@/components/ui/primitives";

export function LanguageGlyph({ language, size = "md" }: { language: Language; size?: "sm" | "md" | "lg" }) {
  const s = { sm: "h-9 w-9 text-base", md: "h-12 w-12 text-xl", lg: "h-16 w-16 text-3xl" }[size];
  return (
    <span
      lang={language.code}
      aria-hidden
      className={`grid shrink-0 place-items-center rounded-[12px] bg-accent-soft font-semibold text-accent-ink ${s}`}
    >
      {language.glyph}
    </span>
  );
}

export function LanguageCard({ language, detailed = false }: { language: Language; detailed?: boolean }) {
  return (
    <Link
      href={`/languages/${language.code}`}
      className="group flex h-full flex-col rounded-card border border-border bg-surface p-5 transition-shadow duration-200 hover:shadow-hover"
    >
      <div className="flex items-center gap-3">
        <LanguageGlyph language={language} />
        <div>
          <h3 className="font-semibold">{language.name}</h3>
          <p lang={language.code} className="text-sm text-muted">
            {language.nativeName}
          </p>
        </div>
      </div>
      {detailed && <p className="mt-4 text-sm text-muted">{language.description}</p>}
      <div className="mt-auto flex items-center justify-between pt-5">
        <Badge tone="sage">{language.level}</Badge>
        <span className="inline-flex items-center gap-1 text-sm font-semibold text-accent-ink">
          Start learning <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden />
        </span>
      </div>
    </Link>
  );
}
