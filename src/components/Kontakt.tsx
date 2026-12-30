"use client";

import Link from "next/link";
import { useState } from "react";
import { SITE, type Copy } from "@/data/site";
import { Karo } from "./Karo";

/** Das Etikett im Hemd: weißer Stoff, rundum angenäht. */
export function Kontakt({ t }: { t: Copy }) {
  const [kopiert, setKopiert] = useState(false);

  async function kopiere() {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setKopiert(true);
      setTimeout(() => setKopiert(false), 2000);
    } catch {
      window.location.href = `mailto:${SITE.email}`;
    }
  }

  return (
    <section className="kontakt" id="kontakt" aria-labelledby="kontakt-titel">
      <Karo reihen={13} />
      <div className="etikett">
        <h2 id="kontakt-titel">{t.kontakt.titel}</h2>
        <p>{t.kontakt.text}</p>
        <a className="adresse" href={`mailto:${SITE.email}`}>{SITE.email}</a>
        <div className="knoepfe">
          <a className="knopf" href={`mailto:${SITE.email}`}>{t.kontakt.schreiben}</a>
          <button type="button" className="textlink" onClick={kopiere}><span aria-live="polite">{kopiert ? t.kontakt.kopiert : t.kontakt.kopieren}</span></button>
        </div>
        <footer>
          <a href={SITE.cvUrl} target="_blank" rel="noopener noreferrer">{t.hero.lebenslauf}</a>
          <a href={SITE.githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={SITE.linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <Link href="/impressum">{t.fuss.impressum}</Link>
          <Link href="/datenschutz">{t.fuss.datenschutz}</Link>
        </footer>
      </div>
    </section>
  );
}
