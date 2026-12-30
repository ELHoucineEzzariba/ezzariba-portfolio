import Link from "next/link";
import { SITE, translations, type Language } from "@/data/site";

const linkClass = "inline-flex min-h-11 items-center text-sm text-secondary transition-colors hover:text-ink";

export function Footer({ lang }: { lang: Language }) {
  const t = translations[lang].footer;

  return (
    <footer className="on-dark border-t border-line bg-background">
      <div className="page flex flex-col gap-4 py-8 md:flex-row md:items-center md:justify-between">
        <div className="text-sm leading-6 text-muted">
          <p>{SITE.name}, {SITE.location}</p>
          <p>{t.built}</p>
        </div>
        <nav aria-label={t.nav} className="flex flex-wrap gap-x-6">
          <a href={SITE.githubUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>GitHub</a>
          <a href={SITE.linkedinUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>LinkedIn</a>
          <Link href="/impressum" className={linkClass}>{t.imprint}</Link>
          <Link href="/datenschutz" className={linkClass}>{t.privacy}</Link>
        </nav>
      </div>
    </footer>
  );
}
