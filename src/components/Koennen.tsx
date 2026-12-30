"use client";

import { useState } from "react";
import type { Copy } from "@/data/site";

export function Koennen({ t }: { t: Copy["koennen"] }) {
  const [wahl, setWahl] = useState<string | null>(null);
  const orte = [...new Set(t.begriffe.flatMap(([, wo]) => wo))];
  const aktiv = wahl && orte.includes(wahl) ? wahl : null;
  return (
    <section className="koennen abschnitt" id="koennen" aria-labelledby="koennen-titel">
      <div className="kopfzeile">
        <h2 id="koennen-titel">{t.titel}</h2>
        <p>{t.hinweis}</p>
      </div>
      <div className="wahl" role="group" aria-label={t.hinweis}>
        <button type="button" aria-pressed={!aktiv} onClick={() => setWahl(null)}>{t.alle}</button>
        {orte.map((o) => <button key={o} type="button" aria-pressed={aktiv === o} onClick={() => setWahl(o)}>{o}</button>)}
      </div>
      <ul>
        {t.begriffe.map(([was, wo]) => <li key={was} data-aus={aktiv && !wo.includes(aktiv) ? "" : undefined}>{was}</li>)}
      </ul>
    </section>
  );
}
