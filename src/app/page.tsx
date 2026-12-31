"use client";

import { MotionConfig } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Clubos, Join, ReichtDas, StimmtSo, Tactiq, WoHakts } from "@/components/Buehnen";
import { Koennen } from "@/components/Koennen";
import { Kontakt } from "@/components/Kontakt";
import { Hero, Navigation } from "@/components/Kopf";
import { moreProjects } from "@/data/projects";
import { copy, type Language } from "@/data/site";

export default function Home() {
  const [lang, setLang] = useState<Language>("de");
  const t = copy[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <MotionConfig reducedMotion="user">
      <Navigation t={t} lang={lang} onLang={setLang} />
      <main id="main-content">
        <Hero t={t} />

        <section id="projekte" aria-label={t.nav.projekte}>
          <StimmtSo t={t.stimmtSo} demo={t.demo} code={t.code} teil={t.anteil} />
          <Join t={t.join} demo={t.demo} code={t.code} teil={t.anteil} />
          <WoHakts t={t.woHakts} demo={t.demo} code={t.code} teil={t.anteil} />
          <ReichtDas t={t.reichtDas} demo={t.demo} code={t.code} teil={t.anteil} />
          <Tactiq t={t.tactiq} demo={t.demo} code={t.code} teil={t.anteil} />
          <Clubos t={t.clubos} lang={lang} demo={t.demo} teil={t.anteil} />
        </section>

        <section className="weitere abschnitt" aria-labelledby="weitere-titel">
          <h2 id="weitere-titel">{t.weitere.titel}</h2>
          <ul>
            {moreProjects.map((p) => (
              <li key={p.id} id={p.id}>
                <div className="rahmen"><Image src={p.image} alt={`${t.weitere.bild} ${p.title}`} width={p.width} height={p.height} /></div>
                <h3>{p.title}</h3>
                <p>{p.text[lang]}</p>
                <p className="anteil"><strong>{t.anteil}</strong> {p.anteil[lang]}</p>
                <p className="details">{p.stack}</p>
                {(p.liveUrl || p.githubUrl) && (
                  <p className="verweise">
                    {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`${t.demo}: ${p.title}`}>{t.demo}</a>}
                    {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`${t.code}: ${p.title}`}>{t.code}</a>}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>

        <Koennen t={t.koennen} />

        <div className="hell">
          <section className="profil abschnitt">
            <Image src="/profile.png" alt={t.hero.foto} width={443} height={563} />
            <div>
              <h2>{t.profil.titel}</h2>
              <p>{t.profil.text}</p>
            </div>
          </section>
          <section className="werdegang abschnitt" id="werdegang" aria-labelledby="werdegang-titel">
            <h2 id="werdegang-titel">{t.werdegang.titel}</h2>
            <ol>
              {t.werdegang.gruppen.flatMap((g) => g.stationen).map(([zeit, was, wo]) => (
                <li key={was}><time>{zeit}</time><strong>{was}</strong><span>{wo}</span></li>
              ))}
            </ol>
          </section>
          <section className="blick abschnitt" aria-labelledby="blick-titel">
            <h2 id="blick-titel">{t.fakten.titel}</h2>
            <dl>{t.fakten.zeilen.map(([was, wert]) => <div key={was}><dt>{was}</dt><dd>{wert}</dd></div>)}</dl>
          </section>
        </div>
        <Kontakt t={t} />
      </main>
    </MotionConfig>
  );
}
