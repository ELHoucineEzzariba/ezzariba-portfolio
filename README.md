# Portfolio von El Houcine Ezzariba

Persönliche Website, online unter [ezzariba.com](https://ezzariba.com). Das blaue Karo stammt vom Hemd auf dem Foto und zieht sich als Stoff, Tabelle und Etikett durch die Seite.

## Technik

Next.js 16 als statischer Export, React, TypeScript, eigenes CSS und Motion für die Formationen auf dem Spielfeld.

## Starten

```bash
npm install
npm run dev
```

## Wo steht was

| Datei | Inhalt |
|-------|--------|
| `src/data/site.ts` | Alle Texte auf Deutsch und Englisch, Kontaktdaten, Lebenslauf-Link |
| `src/data/projects.ts` | Die vier kleineren Projekte |
| `src/data/access.ts` | Leserechte aus ClubOS |
| `src/components/Karo.tsx` | Der gewebte Stoff |
| `src/app/globals.css` | Farben, Schrift und Layout |

`npm run build` schreibt die fertige Seite nach `out/`. Mehr dazu in [DEPLOYMENT.md](DEPLOYMENT.md).
