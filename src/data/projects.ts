export type LocalizedText = { de: string; en: string };

export type Project = {
  id: string;
  title: string;
  /** Kurze Einordnung für die Projektauswahl. */
  kind?: LocalizedText;
  description: LocalizedText;
  stack: string[];
  liveUrl?: string;
  /** Fehlt, wenn das Repository nicht öffentlich ist. */
  githubUrl?: string;
  featured: boolean;
  /** Fehlt bei ClubOS: dort zeigt AccessView die echten Zugriffsregeln. */
  image?: string;
  status: LocalizedText;
  role?: LocalizedText;
  challenge?: LocalizedText;
  solution?: LocalizedText;
  evidence?: LocalizedText[];
};

export const projects: Project[] = [
  {
    id: "clubos",
    title: "ClubOS",
    kind: { de: "Vereinsverwaltung", en: "Club management" },
    description: {
      de: "Verwaltungssoftware für Sportvereine mit Kalender, Aufstellung, Chat, Mitgliederverwaltung und Beitragskasse.",
      en: "Management software for sports clubs with calendar, line-ups, chat, member administration and membership dues.",
    },
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Supabase"],
    featured: true,
    status: { de: "In Entwicklung, Quellcode privat", en: "In development, private source code" },
    role: { de: "Anforderungen, Datenmodell, Zugriffsrechte und Oberfläche", en: "Requirements, data model, access rights and interface" },
    challenge: { de: "Vorstand, Jugendleitung, Trainer und Eltern arbeiten mit denselben Daten, dürfen aber nicht dasselbe sehen.", en: "The board, youth management, coaches and parents share the same data but must not see the same things." },
    solution: { de: "Die Datenbank prüft bei jeder Abfrage selbst, wer fragt. Ein ausgeblendeter Knopf in der Oberfläche ist nie der einzige Schutz.", en: "The database itself checks who is asking on every query. A hidden button in the interface is never the only protection." },
    evidence: [
      { de: "Row-Level Security in PostgreSQL", en: "Row-level security in PostgreSQL" },
      { de: "Zugriffsregeln automatisiert getestet", en: "Access rules covered by automated tests" },
      { de: "Mehrere Vereine sauber getrennt", en: "Multiple clubs kept separate" },
    ],
  },
  {
    id: "novaflow",
    title: "NovaFlow",
    kind: { de: "Automatisierung", en: "Automation" },
    description: {
      de: "Abläufe aus Bausteinen zusammenstecken oder in Alltagssprache beschreiben und von der KI entwerfen lassen.",
      en: "Build workflows from blocks, or describe them in plain language and let the AI draft them.",
    },
    stack: ["Next.js", "React Flow", "TypeScript", "Gemini API"],
    liveUrl: "https://novaflow.ezzariba.com/flows/new",
    githubUrl: "https://github.com/ELHoucineEzzariba/NovaFlow",
    featured: false,
    image: "/projects/novaflow.png",
    status: { de: "Prototyp mit Online-Demo", en: "Prototype with online demo" },
    role: { de: "Konzept, Oberfläche und Frontend-Architektur", en: "Concept, interface and frontend architecture" },
    challenge: { de: "Wer einen Ablauf automatisieren will, soll dafür nicht programmieren müssen.", en: "Automating a workflow should not require programming." },
    solution: { de: "Auslöser, Bedingungen und Aktionen liegen als Bausteine auf einer Fläche. KI-Entwürfe werden vor der Übernahme geprüft. E-Mail und Chat sind simuliert.", en: "Triggers, conditions and actions sit on one canvas as blocks. AI drafts are validated before use. Email and chat are simulated." },
    evidence: [
      { de: "Node-Editor mit React Flow", en: "Node editor with React Flow" },
      { de: "CSV, PDF und HTTP als Bausteine", en: "CSV, PDF and HTTP blocks" },
      { de: "KI-Antworten gegen Schema geprüft", en: "AI output validated against a schema" },
    ],
  },
  {
    id: "novalearn",
    title: "NovaLearn",
    kind: { de: "Lernplattform", en: "Learning platform" },
    description: {
      de: "Lernplattform, die Fragen zu den eigenen Skripten beantwortet, die Seite dazu nennt und Übungsfragen stellt.",
      en: "Learning platform that answers questions about your own lecture notes, names the page and sets practice questions.",
    },
    stack: ["Next.js", "TypeScript", "Firebase", "Gemini API"],
    liveUrl: "https://novalearn-app.pages.dev",
    githubUrl: "https://github.com/ELHoucineEzzariba/NovaLearn",
    featured: true,
    image: "/projects/novalearn.png",
    status: { de: "Online-Demo", en: "Online demo" },
    role: { de: "User Flow, Dashboard-UI und Service-Integration", en: "User flow, dashboard UI and service integration" },
    challenge: { de: "Beim Lernen hilft eine KI nur, wenn man ihre Antworten im Skript nachprüfen kann.", en: "AI only helps with studying if its answers can be checked in the lecture notes." },
    solution: { de: "PDFs werden in Abschnitte geteilt. Der Chat bekommt nur die passendsten davon, und die Seitenangabe kommt aus dem Code statt aus dem Sprachmodell.", en: "PDFs are split into sections. The chat only receives the best matches, and the page reference comes from code, not from the language model." },
    evidence: [
      { de: "Retrieval mit Quellenangaben", en: "Retrieval with source citations" },
      { de: "Gemini-API-Integration", en: "Gemini API integration" },
      { de: "Unit-Tests mit Vitest", en: "Unit tests with Vitest" },
    ],
  },
  {
    id: "dexscope",
    title: "DexScope",
    description: {
      de: "Pokédex mit Suche, Typfiltern, Detailseiten und gespeicherten Favoriten.",
      en: "Pokédex with search, type filters, detail pages and saved favourites.",
    },
    stack: ["React", "TypeScript", "TanStack Query", "Vite"],
    featured: false,
    image: "/projects/dexscope.png",
    status: { de: "Getestet, Quellcode noch nicht öffentlich", en: "Tested, source code not public yet" },
  },
  {
    id: "tactiq",
    title: "TactiQ",
    kind: { de: "Fußballanalyse", en: "Football analysis" },
    description: {
      de: "Fußballanalyse mit Spielwiederholung, Passnetzwerk, Taktikbrett und Hinweisen für das Trainerteam.",
      en: "Football analysis with match replay, passing network, tactics board and advice for the coaching staff.",
    },
    stack: ["Next.js", "TypeScript", "Python", "FastAPI", "WebSockets"],
    liveUrl: "https://tactiq-2y6.pages.dev",
    githubUrl: "https://github.com/ELHoucineEzzariba/TactiQ",
    featured: true,
    image: "/projects/tactiq.png",
    status: { de: "Online-Demo mit Beispieldaten", en: "Online demo with sample data" },
    role: { de: "Konzept, Diagramme, Backend und Frontend", en: "Concept, charts, backend and frontend" },
    challenge: { de: "Während eines Spiels ändern sich die Zahlen laufend. Das Trainerteam braucht daraus wenige klare Aussagen.", en: "Numbers keep changing during a match. The coaching staff needs a few clear statements from them." },
    solution: { de: "Ein Python-Backend schickt neue Werte direkt an die Oberfläche. Jede Empfehlung zeigt, auf welchen Zahlen sie beruht.", en: "A Python backend pushes new values straight to the interface. Every recommendation shows the numbers behind it." },
    evidence: [
      { de: "FastAPI und WebSockets", en: "FastAPI and WebSockets" },
      { de: "Empfehlungen mit Begründung", en: "Recommendations with reasons" },
      { de: "Tests mit pytest und node:test", en: "Tests with pytest and node:test" },
    ],
  },
  { id: "elpolloloco", title: "El Pollo Loco", description: { de: "Browser-Spiel mit Spiellogik, Animationen, Kollisionserkennung und Gegner-KI.", en: "Browser game with game logic, animations, collision detection and enemy AI." }, stack: ["JavaScript", "HTML", "CSS"], liveUrl: "https://elpolloloco.pages.dev", githubUrl: "https://github.com/ELHoucineEzzariba/EL-Pollo-Loco", featured: false, image: "/projects/elpolloloco.png", status: { de: "Im Browser spielbar", en: "Playable in the browser" } },
  { id: "speedytl", title: "SpeedyTL", description: { de: "Logistik-Website mit interaktiver 3D-Lkw-Szene.", en: "Logistics website with an interactive 3D truck scene." }, stack: ["Next.js", "TypeScript", "Three.js", "Tailwind CSS"], githubUrl: "https://github.com/ELHoucineEzzariba/SpeedyTL", featured: false, image: "/projects/speedytl.png", status: { de: "Quellcode öffentlich", en: "Public source code" } },
];

export const featuredProjects = ["clubos", "tactiq", "novalearn"].flatMap(
  (id) => projects.filter((project) => project.id === id),
);
export const otherProjects = projects.filter((project) => !project.featured);
