"use client";

import { useEffect, useRef, useState } from "react";
import createGlobe from "cobe";
import { useInView, useReducedMotion, useSpring } from "motion/react";
import { translations, type Language } from "@/data/site";
import { cn } from "@/lib/utils";

/** Reihenfolge wie about.stops */
const locations: [number, number][] = [
  [33.89, -5.55],
  [34.26, -6.58],
  [48.76, 11.42],
  [48.14, 11.58],
  [50.94, 6.96],
];

const angles = ([lat, lon]: [number, number]) => ({
  phi: Math.PI - ((lon * Math.PI) / 180 - Math.PI / 2),
  theta: (lat * Math.PI) / 180,
});

/** Baut auf der Globus-Komponente von Magic UI auf (cobe) und fährt die Stationen ab. */
export function StationGlobe({ lang }: { lang: Language }) {
  const t = translations[lang].about;
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const inView = useInView(wrapRef, { amount: 0.2 });
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);

  const start = angles(locations[0]);
  const phi = useSpring(start.phi - 3, { stiffness: 28, damping: 14 });
  const theta = useSpring(start.theta - 0.3, { stiffness: 28, damping: 14 });

  useEffect(() => {
    if (!inView) return;
    const target = angles(locations[active]);
    if (reduced) {
      phi.jump(target.phi);
      theta.jump(target.theta - 0.15);
    } else {
      phi.set(target.phi);
      theta.set(target.theta - 0.15);
    }
  }, [active, inView, reduced, phi, theta]);

  useEffect(() => {
    if (!inView || !auto || reduced) return;
    const timer = setInterval(() => setActive((value) => (value + 1) % locations.length), 3200);
    return () => clearInterval(timer);
  }, [inView, auto, reduced]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !inView) return;
    const dpr = Math.min(window.devicePixelRatio, 2);
    const size = canvas.offsetWidth;
    let sway = 0;
    const globe = createGlobe(canvas, {
      devicePixelRatio: dpr,
      width: size * dpr,
      height: size * dpr,
      phi: phi.get(),
      theta: theta.get(),
      dark: 1,
      diffuse: 1.4,
      mapSamples: 18000,
      mapBrightness: 7,
      baseColor: [0.2, 0.3, 0.85],
      markerColor: [1, 0.42, 0.2],
      glowColor: [0.16, 0.24, 0.7],
      scale: 1,
      markers: locations.map((location) => ({ location, size: 0.045 })),
      onRender: (state) => {
        if (!reduced) sway += 0.01;
        state.phi = phi.get() + Math.sin(sway) * 0.08;
        state.theta = theta.get();
        state.width = canvas.offsetWidth * dpr;
        state.height = canvas.offsetWidth * dpr;
      },
    });
    canvas.style.opacity = "1";
    return () => globe.destroy();
  }, [inView, reduced, phi, theta]);

  return (
    <div ref={wrapRef}>
      <div className="mx-auto aspect-square w-full max-w-[520px]">
        <canvas ref={canvasRef} aria-hidden="true" className="size-full opacity-0 transition-opacity duration-700 [contain:layout_paint_size]" />
      </div>
      <h3 className="mt-6 font-display text-xl font-semibold">{t.journey}</h3>
      <ol className="mt-3">
        {t.stops.map((stop, index) => (
          <li key={stop.place}>
            <button
              type="button"
              aria-pressed={active === index}
              onClick={() => {
                setAuto(false);
                setActive(index);
              }}
              className={cn(
                "grid min-h-11 w-full grid-cols-[52px_1fr] items-baseline gap-x-2 rounded-lg px-3 py-2 text-left transition-colors duration-300 sm:grid-cols-[52px_112px_1fr]",
                active === index ? "bg-raised text-ink" : "text-secondary hover:text-ink",
              )}
            >
              <span className={cn("text-sm tabular-nums", active === index ? "text-accent" : "text-muted")}>{stop.year}</span>
              <span className="font-semibold">{stop.place}</span>
              <span className="col-start-2 text-sm sm:col-start-3">{stop.what}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
