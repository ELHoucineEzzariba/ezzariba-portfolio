import type { Text } from "./site";

export type Project = {
  id: string;
  title: string;
  text: Text;
  stack: string;
  image: string;
  width: number;
  height: number;
  liveUrl?: string;
  githubUrl?: string;
};

/** Die fünf großen Projekte haben eigene Bühnen, hier stehen die übrigen. */
export const moreProjects: Project[] = [
  {
    id: "elpolloloco",
    title: "El Pollo Loco",
    text: {
      de: "Jump-and-Run im Browser. Spiellogik, Kollisionen und Gegner sind selbst geschrieben, ohne Spiele-Engine.",
      en: "Browser platformer. Game logic, collisions and enemies are written by hand, without a game engine.",
    },
    stack: "JavaScript, Canvas",
    image: "/projects/elpolloloco.webp",
    width: 1600,
    height: 900,
    liveUrl: "https://elpolloloco.pages.dev",
    githubUrl: "https://github.com/ELHoucineEzzariba/EL-Pollo-Loco",
  },
  {
    id: "speedytl",
    title: "SpeedyTL",
    text: { de: "Entwurf für die Website einer Spedition, mit einem Lkw in 3D. Auf Französisch, Englisch und Arabisch.", en: "Website draft for a haulage company, with a truck in 3D. In French, English and Arabic." },
    stack: "Next.js, Three.js",
    image: "/projects/speedytl-demo.webp",
    width: 1600,
    height: 900,
    liveUrl: "https://speedytl.pages.dev",
    githubUrl: "https://github.com/ELHoucineEzzariba/SpeedyTL",
  },
  {
    id: "dexscope",
    title: "DexScope",
    text: { de: "Pokédex mit Suche auf Deutsch und Englisch, Typfilter und Favoriten.", en: "Pokédex with search in German and English, type filters and favourites." },
    stack: "React, TanStack Query",
    image: "/projects/dexscope-demo.webp",
    width: 1600,
    height: 900,
    liveUrl: "https://dexscope.pages.dev",
    githubUrl: "https://github.com/ELHoucineEzzariba/dexscope",
  },
  {
    id: "novalearn",
    title: "NovaLearn",
    text: {
      de: "Beantwortet Fragen zum eigenen Skript und nennt die Seite dazu. Die Seitenzahl kommt aus dem Code, nicht aus dem Sprachmodell. Die Demo kommt ganz ohne Sprachmodell aus und läuft im Browser.",
      en: "Answers questions about your lecture notes and names the page. The page number comes from code, not from the language model. The demo needs no language model at all and runs in the browser, in German.",
    },
    stack: "Next.js, Firebase, Gemini",
    image: "/projects/novalearn-demo.webp",
    width: 1600,
    height: 900,
    liveUrl: "https://novalearn-app.pages.dev",
    githubUrl: "https://github.com/ELHoucineEzzariba/NovaLearn",
  },
];

/** Bildschirme im 3D-Ring des Einstiegs, Klick führt zum Abschnitt. */
export const ringBilder = [
  { bild: "/projects/stimmtso-fehler.webp", ziel: "stimmtso", name: "Stimmt so" },
  { bild: "/projects/tactiq-heatmap.webp", ziel: "tactiq", name: "TactiQ" },
  { bild: "/projects/elpolloloco.webp", ziel: "elpolloloco", name: "El Pollo Loco" },
  { bild: "/projects/clubos-trainer.webp", ziel: "clubos", name: "ClubOS" },
  { bild: "/projects/speedytl-demo.webp", ziel: "speedytl", name: "SpeedyTL" },
  { bild: "/projects/wohakts.webp", ziel: "wohakts", name: "Wo hakt’s?" },
  { bild: "/projects/reichtdas.webp", ziel: "reichtdas", name: "Reicht das?" },
  { bild: "/projects/dexscope-demo.webp", ziel: "dexscope", name: "DexScope" },
];
