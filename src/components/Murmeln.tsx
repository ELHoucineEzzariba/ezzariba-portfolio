"use client";

import { useEffect, useRef, useState } from "react";

/** Je Bestellung hintereinander: Röhre, Ankunft, Arbeitsbeginn, Ende. Zeiten in Zehntelstunden Arbeitszeit. */
type Durchlauf = number[][];
type Murmel = { halt: number; spalte: number; x: number; y: number; tempo: number; flug: number; vonX: number; vonY: number; da: boolean };
type Props = { stufe: number; engpass: number; schritte: string[]; bild: string; laeuft: boolean; ruhig: boolean };

const ROEHREN = 6;
const MEISTE = 44; // volle Freigabe im ersten Durchlauf, bestimmt die Murmelgröße
const ALT = 930; // ab hier ist eine Murmel ganz orange
const START = 3000;
const ENDE = 5400;
const TEMPO = 75; // Zehntelstunden je Sekunde
const FLUG = 0.6;
const FARBEN = [[13, 84, 104], [255, 197, 49], [255, 83, 36]] as const;
const TINTE = "#0b2b36";

function farbe(alter: number) {
  const a = Math.min(Math.max(alter, 0), 1) * 2;
  const i = a >= 1 ? 1 : 0;
  return `rgb(${[0, 1, 2].map((k) => Math.round(FARBEN[i]![k]! + (FARBEN[i + 1]![k]! - FARBEN[i]![k]!) * (a - i))).join(" ")})`;
}

/** Größter Radius, bei dem die vollste Röhre gerade noch reicht. */
function passe(breite: number, hoehe: number) {
  for (let r = 17; ; r -= 0.5) {
    const spalten = Math.max(1, Math.floor((breite - 2 * r) / (r * Math.sqrt(3))) + 1);
    if (spalten * Math.floor((hoehe - r) / (2 * r)) >= MEISTE || r <= 2.5) return { r, spalten };
  }
}

export function Murmeln({ stufe, engpass, schritte, bild, laeuft, ruhig }: Props) {
  const leinwand = useRef<HTMLCanvasElement>(null);
  const stand = useRef({ stufe, engpass, laeuft });
  const [anzahl, setAnzahl] = useState<number[]>(() => Array(ROEHREN).fill(0));
  const male = useRef<(() => void) | null>(null);

  useEffect(() => {
    stand.current = { stufe, engpass, laeuft };
    if (ruhig) male.current?.();
  }, [stufe, engpass, laeuft, ruhig]);

  useEffect(() => {
    const canvas = leinwand.current!;
    const stift = canvas.getContext("2d")!;
    let laeufe: Durchlauf[] | null = null;
    let murmeln: Murmel[] = [];
    let [breite, hoehe, bildNr, letzte, gemeldet, zeit] = [0, 0, 0, 0, 0, ruhig ? 4300 : START];
    let sichtbar = false;

    function zeichne(jetzt: number) {
      if (!laeufe || breite < 60) return;
      const dt = Math.min((jetzt - letzte) / 1000, 0.05);
      letzte = jetzt;
      const { stufe, engpass, laeuft } = stand.current;
      if (laeuft) zeit = zeit >= ENDE ? START : zeit + dt * TEMPO;

      const feld = breite / ROEHREN;
      const rohr = Math.min(feld * 0.72, 156);
      const oben = 72;
      const boden = hoehe - 4;
      const rund = Math.min(20, rohr / 2);
      const { r, spalten } = passe(rohr - 6, boden - oben - 10);
      const links = (i: number) => feld * (i + 0.5) - rohr / 2;
      const inhalt: number[][] = Array.from({ length: ROEHREN }, () => []);
      const film = laeufe[stufe]!;

      film.forEach((lauf, n) => {
        const m = murmeln[n]!;
        const halte = lauf.length / 4;
        let halt = halte;
        for (let h = 0; h < halte; h++) if (zeit < lauf[h * 4 + 3]!) { halt = zeit < lauf[1]! ? -1 : h; break; }
        if (halt !== m.halt) {
          const drin = halt >= 0 && halt < halte;
          const zurueck = halt < m.halt && !m.da;
          m.vonX = m.da ? m.x : zurueck || drin ? -20 : breite + 20;
          m.vonY = m.da ? m.y : oben;
          m.flug = ruhig ? 1 : 0;
          m.da = m.da || drin;
          Object.assign(m, { halt, spalte: -1, tempo: 0 });
        }
        if (halt >= 0 && halt < halte) inhalt[lauf[halt * 4]!]!.push(n);
      });

      stift.clearRect(0, 0, breite, hoehe);
      stift.strokeStyle = TINTE;
      for (let i = 0; i < ROEHREN; i++) {
        stift.beginPath();
        stift.moveTo(links(i), oben);
        stift.arcTo(links(i), boden, links(i) + rund, boden, rund);
        stift.arcTo(links(i) + rohr, boden, links(i) + rohr, boden - rund, rund);
        stift.lineTo(links(i) + rohr, oben);
        stift.fillStyle = "rgb(255 255 255 / 0.5)";
        stift.fill();
        stift.lineWidth = i === engpass ? 5 : 2;
        stift.stroke();
      }

      // Jede Murmel behält ihre Spalte und fällt nur nach unten nach
      const ziele = new Map<number, [number, number]>();
      inhalt.forEach((liste, i) => {
        const rein = (n: number) => film[n]![murmeln[n]!.halt * 4 + 1]!;
        liste.sort((a, b) => rein(a) - rein(b) || a - b);
        const hoch: number[] = Array(spalten).fill(0);
        const passt = (n: number) => murmeln[n]!.spalte >= 0 && murmeln[n]!.spalte < spalten;
        for (const n of liste) if (passt(n)) hoch[murmeln[n]!.spalte]!++;
        for (const n of liste) if (!passt(n)) hoch[(murmeln[n]!.spalte = hoch.indexOf(Math.min(...hoch)))]!++;
        const rand = (rohr - (spalten - 1) * r * Math.sqrt(3)) / 2;
        const lage: number[] = Array(spalten).fill(0);
        for (const n of liste) {
          const s = murmeln[n]!.spalte;
          ziele.set(n, [links(i) + rand + s * r * Math.sqrt(3), boden - 5 - r - lage[s]!++ * 2 * r - (s % 2) * r]);
        }
      });

      film.forEach((lauf, n) => {
        const m = murmeln[n]!;
        if (!m.da) return;
        const ziel = ziele.get(n);
        const [zx, zy] = ziel ?? [m.halt < 0 ? -30 : breite + 30, oben];
        if (m.flug < 1) {
          // Erst hoch über den Rand, dann hinüber, dann hinunter
          const f = (m.flug = Math.min(1, m.flug + dt / FLUG));
          const quer = Math.min(Math.max((f - 0.25) / 0.45, 0), 1);
          const rand = oben - r - 6;
          m.x = m.vonX + (zx - m.vonX) * quer * quer * (3 - 2 * quer);
          m.y = f < 0.25 ? m.vonY + (rand - m.vonY) * (1 - (1 - f / 0.25) ** 2)
            : f < 0.7 ? rand - Math.sin(quer * Math.PI) * (rand - r - 4)
            : rand + (zy - rand) * ((f - 0.7) / 0.3) ** 2;
          if (f >= 1 && !ziel) { m.da = false; return; }
        } else if (ruhig) {
          [m.x, m.y] = [zx, zy];
          if (!ziel) { m.da = false; return; }
        } else {
          m.x += (zx - m.x) * Math.min(1, dt * 14);
          if (m.y < zy) m.y = Math.min(zy, m.y + (m.tempo += 1900 * dt) * dt);
          else { m.tempo = 0; m.y += (zy - m.y) * Math.min(1, dt * 14); }
        }
        stift.beginPath();
        stift.arc(m.x, m.y, r - 0.6, 0, 7);
        stift.fillStyle = farbe(ziel ? (zeit - lauf[m.halt * 4 + 1]!) / ALT : 0);
        stift.fill();
        if (ziel && lauf[m.halt * 4 + 2]! <= zeit) { // wird gerade bearbeitet
          stift.lineWidth = Math.max(1.5, r * 0.28);
          stift.stroke();
        }
        stift.beginPath();
        stift.arc(m.x - r * 0.32, m.y - r * 0.34, r * 0.2, 0, 7);
        stift.fillStyle = "rgb(255 255 255 / 0.75)";
        stift.fill();
      });

      if (ruhig || jetzt - gemeldet > 120) {
        gemeldet = jetzt;
        const neu = inhalt.map((l) => l.length);
        setAnzahl((alt) => (alt.every((a, i) => a === neu[i]) ? alt : neu));
      }
    }

    const schleife = (jetzt: number) => { zeichne(jetzt); bildNr = requestAnimationFrame(schleife); };
    male.current = () => zeichne(performance.now());

    const groesse = new ResizeObserver(([e]) => {
      breite = e!.contentRect.width;
      hoehe = e!.contentRect.height;
      const dichte = Math.min(devicePixelRatio, 2);
      canvas.width = breite * dichte;
      canvas.height = hoehe * dichte;
      stift.setTransform(dichte, 0, 0, dichte, 0, 0);
      male.current?.();
    });
    groesse.observe(canvas);

    // Erst laden, wenn die Bühne näher kommt, und nur zeichnen, solange man sie sieht
    const sicht = new IntersectionObserver(async ([e]) => {
      sichtbar = e!.isIntersecting;
      cancelAnimationFrame(bildNr);
      if (!sichtbar) return;
      if (!laeufe) {
        const antwort = await fetch("/wohakts.json").catch(() => null);
        if (!antwort?.ok) return;
        const daten = await antwort.json() as Durchlauf[];
        murmeln = daten[0]!.map(() => ({ halt: -1, spalte: -1, x: 0, y: 0, tempo: 0, flug: 1, vonX: 0, vonY: 0, da: false }));
        laeufe = daten;
        if (!sichtbar) return;
        cancelAnimationFrame(bildNr);
      }
      if (ruhig) male.current?.();
      else bildNr = requestAnimationFrame(schleife);
    }, { rootMargin: "200px" });
    sicht.observe(canvas);

    return () => { sichtbar = false; male.current = null; cancelAnimationFrame(bildNr); groesse.disconnect(); sicht.disconnect(); };
  }, [ruhig]);

  return (
    <div className="murmeln">
      <canvas ref={leinwand} role="img" aria-label={bild} />
      <ol>
        {schritte.map((s, i) => <li key={s} data-engpass={i === engpass || undefined}><span>{s}</span><span>{anzahl[i]}</span></li>)}
      </ol>
    </div>
  );
}
