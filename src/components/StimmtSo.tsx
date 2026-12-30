"use client";

import { useState } from "react";
import type { Copy } from "@/data/site";

const NETTO = 25805;
const STEUER = Math.round(NETTO * 0.19);
const FALSCH = "49,30";

const alsCent = (text: string) => (/^\d+(,\d{1,2})?$/.test(text.trim()) ? Math.round(parseFloat(text.replace(",", ".")) * 100) : null);
const alsText = (cent: number) => (cent / 100).toFixed(2).replace(".", ",");

export function StimmtSo({ t }: { t: Copy["stimmtSo"] }) {
  const [eingabe, setEingabe] = useState(FALSCH);
  const cent = alsCent(eingabe);
  const richtig = cent === STEUER;

  return (
    <section className="projekt stimmtso" data-richtig={richtig || undefined} aria-labelledby="stimmtso-titel">
      <div className="rand">
        <div className="projekttext">
          <h3 id="stimmtso-titel">{t.titel}</h3>
          <p>{t.text}</p>
          <p className="details">{t.details}</p>
        </div>
        <div className="beleg">
          <p className="belegtitel">{t.rechnung}</p>
          <dl>
            <dt>{t.netto}</dt><dd>{alsText(NETTO)}</dd>
            <dt><label htmlFor="steuer">{t.steuer}</label></dt>
            <dd className="pruefen">
              <input id="steuer" inputMode="decimal" autoComplete="off" value={eingabe} onChange={(e) => setEingabe(e.target.value)} aria-describedby="urteil" />
              <svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M88 9C70 1 22 0 8 13c-13 13 10 25 44 25 33 0 47-11 44-21C92 5 58 1 30 5" /></svg>
            </dd>
            <dt className="gross">{t.brutto}</dt><dd className="gross">{cent === null ? "?" : alsText(NETTO + cent)}</dd>
          </dl>
          <button type="button" className="knopf" onClick={() => setEingabe(richtig ? FALSCH : alsText(STEUER))}>{richtig ? t.nochmal : t.loesen}</button>
        </div>
        <div className="urteil" id="urteil" aria-live="polite">
          <strong>{richtig ? t.richtig : t.falsch}</strong>
          <span>{richtig ? t.gut : eingabe.trim() === FALSCH ? t.hinweis : t.andere}</span>
        </div>
      </div>
    </section>
  );
}
