"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { SITE, translations, type Language } from "@/data/site";
import { cn } from "@/lib/utils";

type NavbarProps = { lang: Language; onLangChange: (lang: Language) => void };

const links = ["about", "work", "skills", "resume"] as const;

export function Navbar({ lang, onLangChange }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const t = translations[lang].nav;

  return (
    <header
      className="on-dark fixed inset-x-0 top-0 z-40 border-b border-line bg-background"
      onKeyDown={(event) => event.key === "Escape" && setOpen(false)}
    >
      <div className="page flex h-16 items-center justify-between gap-4">
        <a href="#main-content" className="inline-flex min-h-11 items-center font-display text-lg font-bold tracking-[-0.02em]">{SITE.name}</a>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((key) => (
            <a key={key} href={`#${key}`} className="inline-flex min-h-11 items-center text-sm text-secondary transition-colors hover:text-ink">{t[key]}</a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="flex" role="group" aria-label={t.language}>
            {(["de", "en"] as const).map((code) => (
              <button
                key={code}
                type="button"
                lang={code}
                aria-pressed={lang === code}
                onClick={() => onLangChange(code)}
                className={cn("min-h-11 min-w-10 text-sm transition-colors", lang === code ? "font-semibold text-ink" : "text-muted hover:text-ink")}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>
          <a href="#contact" className="btn btn-secondary hidden min-h-9 px-4 text-sm lg:inline-flex">{t.contact}</a>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? t.close : t.open}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            {open ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      <nav id="mobile-nav" hidden={!open} className="border-t border-line lg:hidden">
        <div className="page flex flex-col py-2">
          {[...links, "contact" as const].map((key) => (
            <a key={key} href={`#${key}`} onClick={() => setOpen(false)} className="flex min-h-11 items-center text-base">{t[key]}</a>
          ))}
        </div>
      </nav>
    </header>
  );
}
