"use client";

import Image from "next/image";
import { useState } from "react";
import { moreProjects } from "@/data/projects";
import type { Copy, Language } from "@/data/site";

export function Weitere({ t, lang }: { t: Copy; lang: Language }) {
  const [aktiv, setAktiv] = useState(moreProjects[0]!.id);

  return (
    <section className="weitere" aria-labelledby="weitere-titel">
      <div className="rand">
        <h2 id="weitere-titel">{t.weitere.titel}</h2>
        <ul>
          {moreProjects.map((p) => (
            <li key={p.id} data-aktiv={aktiv === p.id || undefined} onMouseEnter={() => setAktiv(p.id)} onFocus={() => setAktiv(p.id)}>
              <h3>{p.title}</h3>
              <p>{p.text[lang]}</p>
              <p className="details">{p.stack}. {p.status[lang]}</p>
              {(p.liveUrl || p.githubUrl) && (
                <p className="knoepfe">
                  {p.liveUrl && <a className="textlink" href={p.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`${t.demo}: ${p.title}`}>{t.demo}</a>}
                  {p.githubUrl && <a className="textlink" href={p.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`${t.code}: ${p.title}`}>{t.code}</a>}
                </p>
              )}
              <div className="vorschau"><Image src={p.image} alt={`${t.weitere.bild} ${p.title}`} width={1440} height={1000} /></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
