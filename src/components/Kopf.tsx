"use client";

import { useCallback, useState } from "react";
import { SITE, type Copy, type Language } from "@/data/site";
import { Ring } from "./Ring";

const ZIELE = ["projekte", "koennen", "werdegang", "kontakt"] as const;

export function Navigation({ t, lang, onLang }: { t: Copy; lang: Language; onLang: (l: Language) => void }) {
  const [offen, setOffen] = useState(false);
  return (
    <header className="nav" data-offen={offen || undefined} onKeyDown={(e) => e.key === "Escape" && setOffen(false)}>
      <a href="#main-content" className="name" onClick={() => setOffen(false)}>Ezzariba</a>
      <nav id="hauptmenue">
        {ZIELE.map((z) => <a key={z} href={`#${z}`} onClick={() => setOffen(false)}>{t.nav[z]}</a>)}
      </nav>
      <div className="sprache" role="group" aria-label={t.nav.sprache}>
        {(["de", "en"] as const).map((l) => (
          <button key={l} type="button" lang={l} aria-label={l === "de" ? "Deutsch" : "English"} aria-pressed={lang === l} onClick={() => onLang(l)}>{l.toUpperCase()}</button>
        ))}
      </div>
      <button type="button" className="menueknopf" aria-expanded={offen} aria-controls="hauptmenue" onClick={() => setOffen(!offen)}>{offen ? t.nav.zu : t.nav.menue}</button>
    </header>
  );
}

export function Hero({ t }: { t: Copy }) {
  const [bereit, setBereit] = useState(false);
  return (
    <section className="hero" data-bereit={bereit || undefined}>
      <h1><span>El Houcine</span> <span>Ezzariba</span></h1>
      <Ring ansehen={t.hero.ansehen} onBereit={useCallback(() => setBereit(true), [])} />
      <div className="heldentext">
        <p>{t.hero.text} <strong>{t.hero.suche}</strong></p>
        <div className="knoepfe">
          <a className="knopf" href="#projekte">{t.hero.projekte}</a>
          <a className="knopf leise" href={SITE.cvUrl} target="_blank" rel="noopener noreferrer">{t.hero.lebenslauf}</a>
        </div>
      </div>
    </section>
  );
}
