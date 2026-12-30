"use client";

import { useEffect, useState } from "react";
import { Clubos } from "@/components/Clubos";
import { Kontakt } from "@/components/Kontakt";
import { Hero, Navigation } from "@/components/Kopf";
import { StimmtSo } from "@/components/StimmtSo";
import { Tactiq } from "@/components/Tactiq";
import { Weitere } from "@/components/Weitere";
import { copy, type Language } from "@/data/site";

export default function Home() {
  const [lang, setLang] = useState<Language>("de");
  const t = copy[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <>
      <Navigation t={t} lang={lang} onLang={setLang} />
      <main id="main-content">
        <Hero t={t} />
        <section className="profil rand"><p>{t.profil}</p></section>

        <div id="projekte">
          <h2 className="nur-vorlesen">{t.nav.projekte}</h2>
          <StimmtSo t={t.stimmtSo} />
          <Tactiq t={t.tactiq} demo={t.demo} code={t.code} />
          <Clubos t={t.clubos} lang={lang} />
        </div>
        <Weitere t={t} lang={lang} />

        <section className="koennen" id="koennen">
          <div className="rand">
            <h2>{t.koennen.titel}</h2>
            <dl>{t.koennen.zeilen.map(([was, wo]) => <div key={was}><dt>{was}</dt><dd>{wo}</dd></div>)}</dl>
          </div>
        </section>

        <section className="werdegang rand" id="werdegang">
          <h2>{t.werdegang.titel}</h2>
          {t.werdegang.gruppen.map((g) => (
            <div key={g.ort} className="land">
              <h3>{g.ort}</h3>
              <ol>
                {g.stationen.map(([zeit, was, wo]) => (
                  <li key={was}><strong>{was}</strong><span>{wo}</span><time>{zeit}</time></li>
                ))}
              </ol>
            </div>
          ))}
        </section>

        <section className="fakten rand">
          <h2>{t.fakten.titel}</h2>
          <dl>{t.fakten.zeilen.map(([was, wert]) => <div key={was}><dt>{was}</dt><dd>{wert}</dd></div>)}</dl>
        </section>
        <Kontakt t={t} />
      </main>
    </>
  );
}
