import type { Text } from "./site";

export type Project = {
  id: string;
  title: string;
  text: Text;
  /** Was von mir kommt und was mit Claude entstand. */
  anteil: Text;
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
      de: "Jump-and-Run im Browser. Spiellogik, Kollisionen und Gegner laufen ohne Spiele-Engine.",
      en: "Browser platformer. Game logic, collisions and enemies run without a game engine.",
    },
    anteil: {
      de: "Das Grundgerüst habe ich 2025 gebaut: Spielfigur, Gegner, Kollisionen und das Einsammeln. Springen, Lebensenergie und Sound kamen 2026 mit Claude dazu.",
      en: "I built the foundation in 2025: character, enemies, collisions and collecting items. Jumping, health and sound were added in 2026 with Claude.",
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
    anteil: {
      de: "Ich habe die Richtung vorgegeben und Entwürfe überarbeiten lassen, zum Beispiel bis der Schriftzug auf dem Anhänger saß. Der Code entstand mit Claude.",
      en: "I set the direction and had drafts reworked, for example until the lettering sat right on the trailer. The code was written with Claude.",
    },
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
    anteil: {
      de: "Mein eigenes Übungsprojekt für React und eine fremde Schnittstelle. Der Code entstand mit Claude.",
      en: "My own practice project for React and a public API. The code was written with Claude.",
    },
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
    anteil: {
      de: "Mein eigenes Projekt, seit August 2026 in mehreren Schritten ausgebaut. Der Code entstand mit Claude.",
      en: "My own project, extended in several steps since August 2026. The code was written with Claude.",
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
  { bild: "/projects/join-kontakte.webp", ziel: "join", name: "join" },
];
