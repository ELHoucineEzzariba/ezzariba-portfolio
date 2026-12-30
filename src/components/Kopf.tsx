"use client";

import Image from "next/image";
import { useState } from "react";
import { SITE, type Copy, type Language } from "@/data/site";
import { Karo } from "./Karo";

const ZIELE = ["projekte", "koennen", "werdegang", "kontakt"] as const;

export function Navigation({ t, lang, onLang }: { t: Copy; lang: Language; onLang: (l: Language) => void }) {
  const [offen, setOffen] = useState(false);
  return (
    <header className="nav" onKeyDown={(e) => e.key === "Escape" && setOffen(false)}>
      <div className="rand">
        <a href="#main-content" className="name">{SITE.name}</a>
        <nav id="hauptmenue" data-offen={offen || undefined}>
          {ZIELE.map((z) => <a key={z} href={`#${z}`} onClick={() => setOffen(false)}>{t.nav[z]}</a>)}
        </nav>
        <div className="sprache" role="group" aria-label={t.nav.sprache}>
          {(["de", "en"] as const).map((l) => (
            <button key={l} type="button" aria-label={l === "de" ? "Deutsch" : "English"} aria-pressed={lang === l} onClick={() => onLang(l)}>{l.toUpperCase()}</button>
          ))}
        </div>
        <button type="button" className="menueknopf" aria-expanded={offen} aria-controls="hauptmenue" onClick={() => setOffen(!offen)}>{t.nav.menue}</button>
      </div>
    </header>
  );
}

export function Hero({ t }: { t: Copy }) {
  return (
    <section className="hero">
      <div className="rand">
        <h1><span>{t.hero.zeile1}</span> <span>{t.hero.zeile2}</span></h1>
        <div className="heldentext">
          <p>{t.hero.text}</p>
          <div className="knoepfe">
            <a className="knopf" href="#projekte">{t.hero.projekte}</a>
            <a className="textlink" href={SITE.cvUrl} target="_blank" rel="noopener noreferrer">{t.hero.lebenslauf}</a>
          </div>
        </div>
        <div className="foto"><Image src="/profile.png" alt={t.hero.foto} width={443} height={563} priority /></div>
      </div>
      <Karo reihen={5} fakten={t.karos} />
    </section>
  );
}
