import type { Text } from "./site";

export type Project = {
  id: string;
  title: string;
  text: Text;
  stack: string;
  status: Text;
  image: string;
  liveUrl?: string;
  githubUrl?: string;
};

/** Die drei großen Projekte haben eigene Abschnitte, hier stehen die übrigen. */
export const moreProjects: Project[] = [
  {
    id: "novalearn",
    title: "NovaLearn",
    text: {
      de: "Beantwortet Fragen zum eigenen Skript und nennt die Seite dazu. Die Seitenangabe kommt aus dem Code, nicht aus dem Sprachmodell",
      en: "Answers questions about your lecture notes and names the page. The page number comes from code, not from the language model",
    },
    stack: "Next.js, Firebase, Gemini",
    status: { de: "Online-Demo", en: "Online demo" },
    image: "/projects/novalearn.png",
    liveUrl: "https://novalearn-app.pages.dev",
    githubUrl: "https://github.com/ELHoucineEzzariba/NovaLearn",
  },
  {
    id: "elpolloloco",
    title: "El Pollo Loco",
    text: {
      de: "Browser-Spiel mit eigener Spiellogik, Kollisionen und Gegnern",
      en: "Browser game with its own game logic, collisions and enemies",
    },
    stack: "JavaScript, HTML, CSS",
    status: { de: "Im Browser spielbar", en: "Playable in the browser" },
    image: "/projects/elpolloloco.png",
    liveUrl: "https://elpolloloco.pages.dev",
    githubUrl: "https://github.com/ELHoucineEzzariba/EL-Pollo-Loco",
  },
  {
    id: "speedytl",
    title: "SpeedyTL",
    text: { de: "Logistik-Website mit einem Lkw in 3D", en: "Logistics website with a truck in 3D" },
    stack: "Next.js, Three.js",
    status: { de: "Quellcode öffentlich", en: "Public source code" },
    image: "/projects/speedytl.png",
    githubUrl: "https://github.com/ELHoucineEzzariba/SpeedyTL",
  },
  {
    id: "dexscope",
    title: "DexScope",
    text: { de: "Pokédex mit Suche, Typfiltern und Favoriten", en: "Pokédex with search, type filters and favourites" },
    stack: "React, TanStack Query",
    status: { de: "Quellcode noch nicht öffentlich", en: "Source code not public yet" },
    image: "/projects/dexscope.png",
  },
];
