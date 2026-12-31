"use client";

import { animate, AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
import { accessRules, roles, type Role } from "@/data/access";
import type { Copy, Language } from "@/data/site";
import { Murmeln } from "./Murmeln";
import { Verlaeufe } from "./Verlaeufe";

/** Demo und Quellcode heißen bei allen drei Projekten gleich. */
function Knoepfe({ projekt, name, demo, code }: { projekt: string; name: string; demo: string; code: string }) {
  return (
    <p className="knoepfe">
      <a className="knopf" href={`https://${projekt}.pages.dev`} target="_blank" rel="noopener noreferrer" aria-label={`${demo}: ${name}`}>{demo}</a>
      <a className="knopf leise" href={`https://github.com/ELHoucineEzzariba/${projekt}`} target="_blank" rel="noopener noreferrer" aria-label={`${code}: ${name}`}>{code}</a>
    </p>
  );
}

function Fakten({ teil, anteil, punkte, details, children }: { teil: string; anteil: string; punkte: string[]; details: string; children?: ReactNode }) {
  return (
    <div className="fakten">
      <p className="anteil"><strong>{teil}</strong> {anteil}</p>
      {punkte.map((p) => <p key={p}>{p}</p>)}
      <div>
        <p className="details">{details}</p>
        {children}
      </div>
    </div>
  );
}

/* Stimmt so */

const NETTO = 25805;
const STEUER = Math.round(NETTO * 0.19);
const FALSCH = "49,30";
const alsCent = (text: string) => (/^\d{1,7}(,\d{1,2})?$/.test(text.trim()) ? Math.round(parseFloat(text.replace(",", ".")) * 100) : null);
const alsText = (cent: number) => (cent / 100).toFixed(2).replace(".", ",");

export function StimmtSo({ t, demo, code, teil }: { t: Copy["stimmtSo"]; demo: string; code: string; teil: string }) {
  const [eingabe, setEingabe] = useState(FALSCH);
  const cent = alsCent(eingabe);
  const richtig = cent === STEUER;
  const urteil = richtig ? t.richtig : t.falsch;

  return (
    <article className="projekt" id="stimmtso" aria-labelledby="stimmtso-titel">
      <div className="einleitung">
        <h2 id="stimmtso-titel">{t.titel}</h2>
        <p>{t.text}</p>
      </div>
      <div className="buehne stimmtso" data-richtig={richtig || undefined}>
        <div className="urteil" id="urteil" aria-live="polite">
          <strong aria-label={urteil}>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span key={urteil} aria-hidden="true" initial={{ y: "70%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "-70%", opacity: 0 }} transition={{ type: "spring", duration: 0.5, bounce: 0.15 }}>{urteil}</motion.span>
            </AnimatePresence>
          </strong>
          <span>{richtig ? t.gut : eingabe.trim() === FALSCH ? t.hinweis : t.andere}</span>
        </div>
        <div className="beleg">
          <p>{t.rechnung}</p>
          <dl>
            <dt>{t.netto}</dt><dd>{alsText(NETTO)}</dd>
            <dt><label htmlFor="steuer">{t.steuer}</label></dt>
            <dd><input id="steuer" inputMode="decimal" autoComplete="off" maxLength={9} value={eingabe} onChange={(e) => setEingabe(e.target.value)} aria-describedby="urteil" /></dd>
            <dt className="summe">{t.brutto}</dt><dd className="summe">{cent === null ? "?" : alsText(NETTO + cent)}</dd>
          </dl>
          <button type="button" className="knopf dunkel" onClick={() => setEingabe(richtig ? FALSCH : alsText(STEUER))}>{richtig ? t.nochmal : t.loesen}</button>
        </div>
        <p className="probier">{t.probier}</p>
      </div>
      <Fakten teil={teil} anteil={t.anteil} punkte={t.punkte} details={t.details}><Knoepfe projekt="stimmt-so" name={t.titel} demo={demo} code={code} /></Fakten>
    </article>
  );
}

/* join */

/** Unverändert aus contact-Validation.js, damit die Seite denselben Code zeigt, den sie ausführt. */
const NAMENSREGEL = `function isNameValidValue(nameValue) {
  const parts = nameValue.split(' ');
  if (parts.length === 2) {
    const first = parts[0].trim();
    const last = parts[1].trim();
    return first !== '' && last !== '';
  }
  return false;
}`;

function isNameValidValue(nameValue: string) {
  const parts = nameValue.split(" ");
  if (parts.length === 2) {
    const first = parts[0]!.trim();
    const last = parts[1]!.trim();
    return first !== "" && last !== "";
  }
  return false;
}

const MEIN_NAME = "El Houcine Ezzariba";

export function Join({ t, demo, code, teil }: { t: Copy["join"]; demo: string; code: string; teil: string }) {
  const [name, setName] = useState(MEIN_NAME);
  const geprueft = name.trim();
  const gut = isNameValidValue(geprueft);

  return (
    <article className="projekt" id="join" aria-labelledby="join-titel">
      <div className="einleitung">
        <h2 id="join-titel">{t.titel}</h2>
        <p>{t.text}</p>
      </div>
      <div className="buehne join" data-gut={gut || undefined}>
        <div className="pruefung">
          <div aria-live="polite" id="join-urteil">
            <strong>{String(gut)}</strong>
            <p>{gut ? t.gut : geprueft === MEIN_NAME ? t.dreiTeile : t.schlecht}</p>
          </div>
          <div>
            <label htmlFor="join-name">{t.feld}</label>
            <input id="join-name" autoComplete="off" spellCheck={false} maxLength={40} value={name} onChange={(e) => setName(e.target.value)} aria-describedby="join-urteil" />
            <div className="wahl" role="group" aria-label={t.beispiele}>
              {[MEIN_NAME, "Mia Sommer", "Mia"].map((n) => <button key={n} type="button" aria-pressed={name === n} onClick={() => setName(n)}>{n}</button>)}
            </div>
          </div>
        </div>
        <figure>
          <pre tabIndex={0} aria-label={t.code}><code>{NAMENSREGEL}</code></pre>
          <figcaption>{t.code}</figcaption>
        </figure>
      </div>
      <div className="einzelbild"><Image src="/projects/join-kontakte.webp" alt={t.bild} width={1600} height={900} /></div>
      <Fakten teil={teil} anteil={t.anteil} punkte={t.punkte} details={t.details}>
        <p className="knoepfe">
          <a className="knopf" href="https://join-board.el-ezzariba.workers.dev/summary" target="_blank" rel="noopener noreferrer" aria-label={`${demo}: ${t.titel}`}>{demo}</a>
          <a className="knopf leise" href="https://github.com/ELHoucineEzzariba/join" target="_blank" rel="noopener noreferrer" aria-label={`${code}: ${t.titel}`}>{code}</a>
        </p>
      </Fakten>
    </article>
  );
}

/* Wo hakt's? */

const ENGPASS = [2, 4, -1];

export function WoHakts({ t, demo, code, teil }: { t: Copy["woHakts"]; demo: string; code: string; teil: string }) {
  const [stufe, setStufe] = useState(0);
  const [laeuft, setLaeuft] = useState(true);
  const ruhig = useReducedMotion();
  const { dauer, satz, knopf } = t.stufen[stufe]!;

  return (
    <article className="projekt" id="wohakts" aria-labelledby="wohakts-titel">
      <div className="einleitung">
        <h2 id="wohakts-titel">{t.titel}</h2>
        <p>{t.text}</p>
      </div>
      <div className="buehne wohakts">
        <div className="stand">
          <div aria-live="polite">
            <strong aria-label={dauer}>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span key={dauer} aria-hidden="true" initial={{ y: "70%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "-70%", opacity: 0 }} transition={{ type: "spring", duration: 0.5, bounce: 0.15 }}>{dauer}</motion.span>
              </AnimatePresence>
            </strong>
            <p>{satz}</p>
          </div>
          <button type="button" className="knopf dunkel" onClick={() => setStufe((stufe + 1) % t.stufen.length)}>{knopf}</button>
        </div>
        <Murmeln stufe={stufe} engpass={ENGPASS[stufe]!} schritte={t.schritte} bild={t.bild} laeuft={laeuft && !ruhig} ruhig={!!ruhig} />
        <div className="legende">
          <p>{t.legende}</p>
          <button type="button" onClick={() => setLaeuft(!laeuft)}>{laeuft ? t.anhalten : t.weiter}</button>
        </div>
      </div>
      <Fakten teil={teil} anteil={t.anteil} punkte={t.punkte} details={t.details}><Knoepfe projekt="wo-hakts" name={t.titel} demo={demo} code={code} /></Fakten>
    </article>
  );
}

/* Reicht das? */

/** So oft von 100 Mal reicht das Geld, je nach Eröffnung von April bis Oktober. Ergebnisse aus dem Projekt. */
const REICHT = [88, 82, 72, 56, 32, 11, 2];

export function ReichtDas({ t, demo, code, teil }: { t: Copy["reichtDas"]; demo: string; code: string; teil: string }) {
  const [fall, setFall] = useState(2);
  const ruhig = useReducedMotion();
  const gut = REICHT[fall]!;
  const monat = t.monate[fall]!;

  return (
    <article className="projekt" id="reichtdas" aria-labelledby="reichtdas-titel">
      <div className="einleitung">
        <h2 id="reichtdas-titel">{t.titel}</h2>
        <p>{t.text}</p>
      </div>
      <div className="buehne reichtdas">
        <div className="stand">
          <div>
            <strong>{t.von(gut)}</strong>
            <p>{t.satz}</p>
          </div>
          <div className="schieber">
            <label htmlFor="eroeffnung">{t.eroeffnung}</label>
            <output htmlFor="eroeffnung">{monat}</output>
            <input id="eroeffnung" type="range" min={0} max={REICHT.length - 1} step={1} value={fall} aria-valuetext={`${monat}, ${t.von(gut)} ${t.satz}`} onChange={(e) => setFall(+e.target.value)} />
          </div>
        </div>
        <Verlaeufe fall={fall} ruhig={!!ruhig} bild={t.bild(100 - gut)} />
        <div className="unten">
          <ol aria-hidden="true">{t.achse.map((m) => <li key={m}>{m}</li>)}</ol>
          <p>{t.legende}</p>
        </div>
      </div>
      <Fakten teil={teil} anteil={t.anteil} punkte={t.punkte} details={t.details}><Knoepfe projekt="reicht-das" name={t.titel} demo={demo} code={code} /></Fakten>
    </article>
  );
}

/* TactiQ */

type Punkt = readonly [number, number];
const NUMMERN = [1, 2, 4, 5, 3, 6, 8, 10, 7, 9, 11];
const FORMATIONEN: Record<string, Punkt[]> = {
  "4-3-3": [[7, 34], [26, 60], [21, 43], [21, 25], [26, 8], [43, 34], [54, 48], [54, 20], [79, 58], [84, 34], [79, 10]],
  "4-4-2": [[7, 34], [25, 60], [20, 43], [20, 25], [25, 8], [47, 42], [47, 26], [80, 26], [52, 60], [80, 42], [52, 8]],
  "3-5-2": [[7, 34], [47, 62], [22, 50], [19, 34], [47, 6], [22, 18], [44, 44], [44, 24], [61, 34], [82, 43], [82, 25]],
};
const REICHWEITE = 29;

export function Tactiq({ t, demo, code, teil }: { t: Copy["tactiq"]; demo: string; code: string; teil: string }) {
  const ruhig = useReducedMotion();
  const [formation, setFormation] = useState("4-3-3");
  const [spieler, setSpieler] = useState<Punkt[]>(FORMATIONEN["4-3-3"]!);
  const [gezogen, setGezogen] = useState<number | null>(null);
  const feld = useRef<SVGSVGElement>(null);
  const lauf = useRef<ReturnType<typeof animate> | null>(null);

  function wechsle(name: string) {
    const ziel = FORMATIONEN[name]!;
    const start = spieler;
    setFormation(name);
    lauf.current?.stop();
    if (ruhig) return setSpieler(ziel);
    lauf.current = animate(0, 1, {
      type: "spring", duration: 0.9, bounce: 0.18,
      onUpdate: (f) => setSpieler(ziel.map(([x, y], i) => [start[i]![0] + (x - start[i]![0]) * f, start[i]![1] + (y - start[i]![1]) * f] as const)),
    });
  }

  function ziehe(e: React.PointerEvent) {
    const matrix = feld.current?.getScreenCTM();
    if (gezogen === null || !matrix) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse());
    const x = Math.min(102, Math.max(3, p.x));
    const y = Math.min(65, Math.max(3, p.y));
    setSpieler((alle) => alle.map((s, i) => (i === gezogen ? ([x, y] as const) : s)));
  }

  const wege = spieler.flatMap((a, i) => spieler.slice(i + 1).flatMap((b, j) => {
    const weite = Math.hypot(a[0] - b[0], a[1] - b[1]);
    return weite < REICHWEITE ? [{ id: `${i}-${i + j + 1}`, a, b, dicke: 0.2 + (1 - weite / REICHWEITE) * 1.5 }] : [];
  }));

  return (
    <article className="projekt" id="tactiq" aria-labelledby="tactiq-titel">
      <div className="einleitung">
        <h2 id="tactiq-titel">{t.titel}</h2>
        <p>{t.text}</p>
      </div>
      <div className="buehne tactiq">
        <svg ref={feld} viewBox="0 0 105 68" role="img" aria-label={t.feld}
          onPointerMove={ziehe} onPointerUp={() => setGezogen(null)} onPointerCancel={() => setGezogen(null)}>
          <g className="linien">
            <rect x=".4" y=".4" width="104.2" height="67.2" rx="1.2" />
            <path d="M52.5.4v67.2M.4 13.8h16.5v40.4H.4M104.6 13.8H88.1v40.4h16.5M.4 24.8h5.5v18.4H.4M104.6 24.8h-5.5v18.4h5.5" />
            <circle cx="52.5" cy="34" r="9.15" />
          </g>
          {wege.map((w) => <line key={w.id} x1={w.a[0]} y1={w.a[1]} x2={w.b[0]} y2={w.b[1]} strokeWidth={w.dicke} className="pass" />)}
          {spieler.map(([x, y], i) => (
            <g key={NUMMERN[i]} className="spieler" data-gezogen={gezogen === i || undefined} style={{ transform: `translate(${x}px, ${y}px)` }}
              onPointerDown={(e) => {
                lauf.current?.stop();
                feld.current?.setPointerCapture(e.pointerId);
                setGezogen(i);
              }}>
              <circle r="5.5" className="griff" />
              <circle r="2.7" className="trikot" />
              <text y=".95">{NUMMERN[i]}</text>
            </g>
          ))}
        </svg>
        <div className="steuerung">
          <p>{t.aufgabe}</p>
          <div className="wahl" role="group" aria-label={t.formation}>
            {Object.keys(FORMATIONEN).map((name) => <button key={name} type="button" aria-pressed={formation === name} onClick={() => wechsle(name)}>{name}</button>)}
          </div>
        </div>
      </div>
      <div className="bildpaar">
        <Image src="/projects/tactiq-live.webp" alt={t.bild} width={1600} height={1000} />
        <Image src="/projects/tactiq-heatmap.webp" alt={t.bild2} width={1600} height={1000} />
      </div>
      <Fakten teil={teil} anteil={t.anteil} punkte={t.punkte} details={t.details}>
        <p className="knoepfe">
          <a className="knopf" href="https://tactiq-2y6.pages.dev" target="_blank" rel="noopener noreferrer">{demo}</a>
          <a className="knopf leise" href="https://github.com/ELHoucineEzzariba/TactiQ" target="_blank" rel="noopener noreferrer">{code}</a>
        </p>
      </Fakten>
    </article>
  );
}

/* ClubOS */

export function Clubos({ t, lang, demo, teil }: { t: Copy["clubos"]; lang: Language; demo: string; teil: string }) {
  const [rolle, setRolle] = useState<Role>("eltern");
  const sichtbar = accessRules.filter((r) => r.access[rolle]).length;

  return (
    <article className="projekt" id="clubos" aria-labelledby="clubos-titel">
      <div className="einleitung">
        <h2 id="clubos-titel">{t.titel}</h2>
        <p>{t.text}</p>
      </div>
      <div className="buehne clubos">
        <div className="frage">
          <p>{t.frage}</p>
          <div className="wahl" role="group" aria-label={t.frage}>
            {roles.map((r) => <button key={r.id} type="button" aria-pressed={rolle === r.id} onClick={() => setRolle(r.id)}>{r.label[lang]}</button>)}
          </div>
          <strong aria-live="polite">{t.sieht(sichtbar, accessRules.length)}</strong>
        </div>
        <ul>
          {accessRules.map((regel, i) => {
            const recht = regel.access[rolle];
            return (
              <li key={regel.label.de} data-offen={recht ? "" : undefined} style={{ transitionDelay: `${i * 35}ms` }}>
                <span>{regel.label[lang]}</span>
                <span>{recht ? recht[lang] : t.kein}</span>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="bildpaar clubosbilder">
        <Image src="/projects/clubos-trainer.webp" alt={t.bild} width={2000} height={1250} />
        <Image src="/projects/clubos-eltern.webp" alt={t.bild2} width={780} height={1600} />
      </div>
      <Fakten teil={teil} anteil={t.anteil} punkte={t.punkte} details={t.details}>
        <p className="knoepfe">
          <a className="knopf" href="https://clubos-verein.vercel.app/demo" target="_blank" rel="noopener noreferrer" aria-label={`${demo}: ${t.titel}`}>{demo}</a>
        </p>
      </Fakten>
    </article>
  );
}
