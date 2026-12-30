"use client";

import { useState, type CSSProperties } from "react";
import { accessRules, roles, type Role } from "@/data/access";
import type { Copy, Language } from "@/data/site";

/** Die Rechtetabelle ist selbst ein Karostoff: volle, halbe und leere Felder. */
export function Clubos({ t, lang }: { t: Copy["clubos"]; lang: Language }) {
  const [rolle, setRolle] = useState<Role>("eltern");

  return (
    <section className="projekt clubos" aria-labelledby="clubos-titel">
      <div className="rand">
        <div className="projekttext">
          <h3 id="clubos-titel">{t.titel}</h3>
          <p>{t.text}</p>
          <p className="details">{t.details}</p>
        </div>
        <div className="rechte">
          <div className="rollen" role="group" aria-label={t.rolle}>
            {roles.map((r) => <button key={r.id} type="button" aria-pressed={rolle === r.id} onClick={() => setRolle(r.id)}>{r.label[lang]}</button>)}
          </div>
          <table>
            <caption>{t.tabelle}</caption>
            <thead>
              <tr><th scope="col">{t.daten}</th>{roles.map((r) => <th key={r.id} scope="col" data-aktiv={rolle === r.id || undefined}>{r.label[lang]}</th>)}</tr>
            </thead>
            <tbody>
              {accessRules.map((regel, y) => (
                <tr key={regel.label.de}>
                  <th scope="row">{regel.label[lang]}</th>
                  {roles.map((r, x) => {
                    const recht = regel.access[r.id];
                    return (
                      <td key={r.id} data-stufe={recht ? (recht.all ? "alles" : "teil") : "nichts"} data-aktiv={rolle === r.id || undefined} style={{ "--i": x + y } as CSSProperties}>
                        <span>{recht ? recht[lang] : t.kein}</span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="legende">{t.legende}</p>
        </div>
      </div>
    </section>
  );
}
