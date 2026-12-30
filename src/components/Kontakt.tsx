"use client";

import Link from "next/link";
import { useState } from "react";
import { SITE, type Copy } from "@/data/site";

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
    <section className="kontakt abschnitt" id="kontakt" aria-labelledby="kontakt-titel">
      <h2 id="kontakt-titel">{t.kontakt.titel}</h2>
      <a className="adresse" href={`mailto:${SITE.email}`}>{SITE.email}</a>
      <div className="knoepfe">
        <button type="button" className="knopf" onClick={kopiere}><span aria-live="polite">{kopiert ? t.kontakt.kopiert : t.kontakt.kopieren}</span></button>
        <a className="knopf leise" href={SITE.cvUrl} target="_blank" rel="noopener noreferrer">{t.hero.lebenslauf}</a>
      </div>
      <footer>
        <a href={SITE.githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href={SITE.linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <Link href="/impressum">{t.fuss.impressum}</Link>
        <Link href="/datenschutz">{t.fuss.datenschutz}</Link>
      </footer>
    </section>
  );
}
