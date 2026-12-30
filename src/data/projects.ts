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

/** Die drei großen Projekte haben eigene Bühnen, hier stehen die übrigen. */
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
    text: { de: "Website für eine Spedition, mit einem Lkw in 3D.", en: "Website for a haulage company, with a truck in 3D." },
    stack: "Next.js, Three.js",
    image: "/projects/speedytl.webp",
    width: 1250,
    height: 711,
    githubUrl: "https://github.com/ELHoucineEzzariba/SpeedyTL",
  },
  {
    id: "dexscope",
    title: "DexScope",
    text: { de: "Pokédex mit Suche, Typfiltern und Favoriten.", en: "Pokédex with search, type filters and favourites." },
    stack: "React, TanStack Query",
    image: "/projects/dexscope.webp",
    width: 1280,
    height: 720,
  },
  {
    id: "novalearn",
    title: "NovaLearn",
    text: {
      de: "Beantwortet Fragen zum eigenen Skript und nennt die Seite dazu. Die Seitenzahl kommt aus dem Code, nicht aus dem Sprachmodell.",
      en: "Answers questions about your lecture notes and names the page. The page number comes from code, not from the language model.",
    },
    stack: "Next.js, Firebase, Gemini",
    image: "/projects/novalearn.webp",
    width: 1600,
    height: 905,
    liveUrl: "https://novalearn-app.pages.dev",
    githubUrl: "https://github.com/ELHoucineEzzariba/NovaLearn",
  },
];

/** Bildschirme im 3D-Ring des Einstiegs, Klick führt zum Abschnitt. */
export const ringBilder = [
  { bild: "/projects/stimmtso-fehler.webp", ziel: "stimmtso", name: "Stimmt so" },
  { bild: "/projects/tactiq-heatmap.webp", ziel: "tactiq", name: "TactiQ" },
  { bild: "/projects/elpolloloco.webp", ziel: "elpolloloco", name: "El Pollo Loco" },
  { bild: "/projects/clubos-rechte.webp", ziel: "clubos", name: "ClubOS" },
  { bild: "/projects/speedytl.webp", ziel: "speedytl", name: "SpeedyTL" },
  { bild: "/projects/stimmtso-richtig.webp", ziel: "stimmtso", name: "Stimmt so" },
  { bild: "/projects/tactiq-live.webp", ziel: "tactiq", name: "TactiQ" },
  { bild: "/projects/dexscope.webp", ziel: "dexscope", name: "DexScope" },
];
