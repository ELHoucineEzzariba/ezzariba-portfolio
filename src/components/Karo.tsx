"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

const KETTE = 28;

/**
 * Der karierte Stoff. Er besteht aus echten Fäden: Die senkrechten (Kette)
 * laufen zuerst ein, danach die waagerechten (Schuss) abwechselnd von links
 * und rechts. Wo sich beide kreuzen, wird das Karo dunkel.
 */
export function Karo({ reihen, fakten = [] }: { reihen: number; fakten?: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [webt, setWebt] = useState(false);
  const [zelle, setZelle] = useState<{ x: number; y: number; z: number; breite: number } | null>(null);

  useEffect(() => {
    const seher = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return;
      setWebt(true);
      seher.disconnect();
    }, { threshold: 0.15 });
    seher.observe(ref.current!);
    return () => seher.disconnect();
  }, []);

  function zeige(e: React.PointerEvent<HTMLDivElement>) {
    if (fakten.length === 0) return;
    const kasten = e.currentTarget.getBoundingClientRect();
    const z = parseFloat(getComputedStyle(e.currentTarget).getPropertyValue("--z"));
    const x = Math.floor((e.clientX - kasten.left) / z);
    const y = Math.floor((e.clientY - kasten.top) / z);
    if (x !== zelle?.x || y !== zelle?.y) setZelle({ x, y, z, breite: kasten.width });
  }

  const rechts = zelle !== null && zelle.x * zelle.z > zelle.breite / 2;

  return (
    <div ref={ref} className="karo" data-webt={webt || undefined} aria-hidden="true" style={{ "--reihen": reihen } as CSSProperties}
      onPointerMove={zeige} onPointerDown={zeige} onPointerLeave={() => setZelle(null)}>
      <div className="kette">{Array.from({ length: KETTE }, (_, i) => <i key={i} style={{ "--i": i } as CSSProperties} />)}</div>
      <div className="schuss">{Array.from({ length: Math.ceil(reihen / 2) }, (_, i) => <i key={i} style={{ "--i": i } as CSSProperties} />)}</div>
      {zelle && (
        <>
          <b className="spalte" style={{ transform: `translateX(${zelle.x * zelle.z}px)` }} />
          <b className="zeile" style={{ transform: `translateY(${zelle.y * zelle.z}px)` }} />
          <span className="fakt" data-rechts={rechts || undefined} style={{ transform: `translate(${zelle.x * zelle.z}px, ${zelle.y * zelle.z}px)` }}>
            <em>{fakten[(zelle.x + zelle.y * 5) % fakten.length]}</em>
          </span>
        </>
      )}
    </div>
  );
}
