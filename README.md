# Portfolio von El Houcine Ezzariba

Persönliche Website, online unter [ezzariba.com](https://ezzariba.com). Die Projekte kreisen im Einstieg als 3D-Ring um den Namen, danach hat jedes große Projekt eine bedienbare Bühne.

## Technik

Next.js 16 als statischer Export, React, TypeScript, eigenes CSS, Three.js für den Ring und Motion für die Übergänge.

## Starten

```bash
npm install
npm run dev
```

## Wo steht was

| Datei | Inhalt |
|-------|--------|
| `src/data/site.ts` | Alle Texte auf Deutsch und Englisch, Kontaktdaten, Lebenslauf-Link |
| `src/data/projects.ts` | Die vier kleineren Projekte und die Bilder im Ring |
| `src/data/access.ts` | Leserechte aus ClubOS |
| `src/components/Ring.tsx` | Der 3D-Ring |
| `src/components/Buehnen.tsx` | Stimmt so, TactiQ und ClubOS zum Ausprobieren |
| `src/app/globals.css` | Farben, Schrift und Layout |

`npm run build` schreibt die fertige Seite nach `out/`. Mehr dazu in [DEPLOYMENT.md](DEPLOYMENT.md).
