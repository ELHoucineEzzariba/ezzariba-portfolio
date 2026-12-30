"use client";

import { useEffect, useRef } from "react";

/** Kontostände in Hundert Euro. Je Eröffnungsmonat der eigene Plan und 100 mögliche Verläufe. */
type Daten = { startgeld: number; faelle: { eigen: number[]; pfade: number[][] }[] };
type Linie = { y: Float64Array; stein: { x: number; y: number; tempo: number; da: boolean } };

const MONATE = 24;
const GRUBE = 104;
const EINLAUF = 2.8; // Sekunden, bis alle Linien gezeichnet sind
const TINTE = "#14110a";

export function Verlaeufe({ fall, ruhig, bild }: { fall: number; ruhig: boolean; bild: string }) {
  const leinwand = useRef<HTMLCanvasElement>(null);
  const wahl = useRef(fall);
  const wecke = useRef<(() => void) | null>(null);

  useEffect(() => { wahl.current = fall; wecke.current?.(); }, [fall]);

  useEffect(() => {
    const canvas = leinwand.current!;
    const stift = canvas.getContext("2d")!;
    let daten: Daten | null = null;
    let laedt = false;
    let sichtbar = false;
    let linien: Linie[] = [];
    let plan = new Float64Array();
    let hoechste = 1;
    let [breite, hoehe, bildNr, letzte, wachBis, lauf, dick] = [0, 0, 0, 0, 0, ruhig ? 1 : 0, 6];

    function zeichne(jetzt: number) {
      bildNr = 0;
      if (!daten || breite < 60) return;
      const dt = Math.min((jetzt - letzte) / 1000, 0.05);
      letzte = jetzt;
      const { eigen, pfade } = daten.faelle[wahl.current]!;
      const nach = ruhig ? 1 : 1 - Math.exp(-dt * 11);
      if (lauf < 1) { lauf = Math.min(1, lauf + dt / EINLAUF); wachBis = jetzt + 1200; }
      const eng = breite < 620;
      const boden = hoehe - GRUBE;
      const feld = breite / MONATE;
      const bis = lauf * MONATE;
      const Y = (v: number) => boden - (v / hoechste) * (boden - 12);

      stift.clearRect(0, 0, breite, hoehe);
      stift.fillStyle = TINTE;
      stift.fillRect(0, boden, breite, GRUBE);
      stift.lineJoin = "round";
      stift.lineCap = "round";

      /** Zieht eine Linie und gibt zurück, wo sie den Boden trifft, sonst -1. */
      const zug = (y: Float64Array) => {
        stift.beginPath();
        stift.moveTo(0, Y(y[0]!));
        for (let i = 1; i <= MONATE; i++) {
          const a = y[i - 1]!;
          const b = y[i]!;
          const ende = Math.min(1, bis - (i - 1));
          if (ende <= 0) break;
          const f = b < 0 ? Math.max(0, a) / (Math.max(0, a) - b) : 2;
          if (f <= ende) { stift.lineTo((i - 1 + f) * feld, boden); return i - 1 + f; }
          stift.lineTo((i - 1 + ende) * feld, Y(a + (b - a) * ende));
        }
        return -1;
      };

      const stapel: number[] = Array(MONATE).fill(0);
      const gefallen: Linie["stein"][] = [];
      linien.forEach(({ y, stein }, n) => {
        for (let i = 1; i <= MONATE; i++) y[i]! += (pfade[n]![i - 1]! - y[i]!) * nach;
        const bruch = zug(y);
        stift.lineWidth = eng ? 1 : 1.35;
        stift.strokeStyle = bruch >= 0 ? "#e5301a" : TINTE;
        stift.globalAlpha = bruch >= 0 ? 0.8 : 0.36;
        stift.stroke();
        if (bruch < 0) { stein.da = false; return; }
        const spalte = Math.min(MONATE - 1, Math.floor(bruch));
        if (!stein.da) Object.assign(stein, { da: true, x: bruch * feld, y: boden, tempo: 0 });
        const zx = (spalte + 0.5) * feld;
        const zy = hoehe - 6 - stapel[spalte]!++ * dick;
        if (ruhig) [stein.x, stein.y] = [zx, zy];
        else {
          stein.x += (zx - stein.x) * nach;
          if (stein.y < zy) stein.y = Math.min(zy, stein.y + (stein.tempo += 900 * dt) * dt);
          else { stein.tempo = 0; stein.y += (zy - stein.y) * nach; }
        }
        gefallen.push(stein);
      });
      stift.globalAlpha = 1;

      for (let i = 1; i <= MONATE; i++) plan[i]! += (eigen[i - 1]! - plan[i]!) * nach;
      const bruch = zug(plan);
      stift.lineWidth = eng ? 4 : 5.5;
      stift.strokeStyle = TINTE;
      stift.stroke();
      if (lauf < 1 && bruch < 0) {
        const i = Math.min(MONATE - 1, Math.floor(bis));
        stift.beginPath();
        stift.arc(bis * feld, Y(plan[i]! + (plan[i + 1]! - plan[i]!) * (bis - i)), eng ? 7 : 10, 0, 7);
        stift.fill();
      }

      // Hohe Stapel werden flacher, damit sie in den Boden passen
      const passt = Math.min(11, (GRUBE - 14) / Math.max(1, ...stapel));
      dick = ruhig ? passt : dick + (passt - dick) * nach;
      const lang = Math.min(feld * 0.72, 36);
      stift.lineCap = "butt";
      stift.lineWidth = Math.max(1, dick * 0.72);
      stift.strokeStyle = "#ff5b3d";
      for (const s of gefallen) {
        const y = Math.max(boden + 3, s.y);
        stift.beginPath();
        stift.moveTo(s.x - lang / 2, y);
        stift.lineTo(s.x + lang / 2, y);
        stift.stroke();
      }
      if (!ruhig && sichtbar && jetzt < wachBis) bildNr = requestAnimationFrame(zeichne);
    }

    wecke.current = () => {
      if (!daten || !sichtbar) return;
      const jetzt = performance.now();
      wachBis = jetzt + 1600;
      if (ruhig) { cancelAnimationFrame(bildNr); zeichne(jetzt); zeichne(jetzt); }
      else if (!bildNr) { letzte = jetzt; bildNr = requestAnimationFrame(zeichne); }
    };

    async function lade() {
      if (laedt) return;
      laedt = true;
      const antwort = await fetch("/reichtdas.json").catch(() => null);
      if (!antwort?.ok) { laedt = false; return; }
      const neu = await antwort.json() as Daten;
      const erster = neu.faelle[wahl.current]!;
      linien = erster.pfade.map((p) => ({ y: Float64Array.from([neu.startgeld, ...p]), stein: { x: 0, y: 0, tempo: 0, da: false } }));
      plan = Float64Array.from([neu.startgeld, ...erster.eigen]);
      // Ein fester Maßstab für alle Fälle, sonst täuscht der Vergleich
      hoechste = neu.faelle.flatMap((f) => f.pfade.map((p) => Math.max(...p))).sort((a, b) => a - b)[Math.floor(neu.faelle.length * 95)]!;
      daten = neu;
      wecke.current?.();
    }

    const groesse = new ResizeObserver(([e]) => {
      breite = e!.contentRect.width;
      hoehe = e!.contentRect.height;
      const dichte = Math.min(devicePixelRatio, 2);
      canvas.width = breite * dichte;
      canvas.height = hoehe * dichte;
      stift.setTransform(dichte, 0, 0, dichte, 0, 0);
      wecke.current?.();
    });
    groesse.observe(canvas);
    const nah = new IntersectionObserver(([e]) => { if (e!.isIntersecting) void lade(); }, { rootMargin: "400px" });
    nah.observe(canvas);
    // Gezeichnet wird erst, wenn ein gutes Stück zu sehen ist. So verpasst niemand den Anfang
    const sicht = new IntersectionObserver(([e]) => { sichtbar = e!.intersectionRatio >= 0.3; wecke.current?.(); }, { threshold: [0, 0.3] });
    sicht.observe(canvas);

    return () => { sichtbar = false; wecke.current = null; cancelAnimationFrame(bildNr); groesse.disconnect(); nah.disconnect(); sicht.disconnect(); };
  }, [ruhig]);

  return <canvas ref={leinwand} role="img" aria-label={bild} />;
}
