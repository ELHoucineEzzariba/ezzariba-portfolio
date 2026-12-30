export const SITE = {
  name: "El Houcine Ezzariba",
  role: "Wirtschaftsinformatik, Software und Prozesse",
  email: "el.ezzariba@gmail.com",
  location: "Sankt Augustin, Raum Köln/Bonn",
  githubUrl: "https://github.com/ELHoucineEzzariba",
  linkedinUrl: "https://linkedin.com/in/el-houcine-ezzariba-97593a252",
  cvUrl: "/El_Houcine_Ezzariba_Lebenslauf_Software_AI.pdf",
  cvWordUrl: "/El_Houcine_Ezzariba_Lebenslauf_Software_AI.docx",
  cvPreviewUrl: "/El_Houcine_Ezzariba_Lebenslauf_Software_AI_preview.png",
  url: "https://ezzariba.com",
} as const;

export type Language = "de" | "en";

/** Beteiligte im Prozessdiagramm, von oben nach unten. */
export type Lane = "user" | "app" | "model";

type ProcessStep = { lane: Lane; label: string };
type Pair = { label: string; value: string };

type Copy = {
  nav: { about: string; work: string; skills: string; resume: string; contact: string; open: string; close: string; language: string };
  hero: { title: string; titleLead: string; rotating: string[]; subtitle: string; ctaPrimary: string; ctaSecondary: string; portraitAlt: string };
  diagram: { title: string; caption: string; play: string; pause: string; start: string; end: string; lanes: Record<Lane, string>; steps: ProcessStep[] };
  about: { title: string; text: string; facts: Pair[]; stats: { value: number; label: string }[]; journey: string; stops: { place: string; year: string; what: string }[] };
  work: {
    title: string; subtitle: string;
    challenge: string; solution: string; contribution: string; evidence: string; stack: string;
    liveDemo: string; sourceCode: string; screenshotOf: string;
    more: string; filterLabel: string; allRepos: string;
    filters: { all: string; ai: string; data: string; software: string; frontend: string };
  };
  access: { title: string; note: string; choose: string; none: string };
  skills: { title: string; subtitle: string; groups: Pair[] };
  process: { title: string; steps: { title: string; desc: string }[] };
  resume: { title: string; subtitle: string; stations: { period: string; title: string; place: string }[]; pdf: string; word: string; previewAlt: string };
  contact: { title: string; subtitle: string; email: string; cv: string };
  footer: { nav: string; imprint: string; privacy: string; built: string };
};

export const translations: Record<Language, Copy> = {
  de: {
    nav: { about: "Profil", work: "Projekte", skills: "Kenntnisse", resume: "Lebenslauf", contact: "Kontakt", open: "Menü öffnen", close: "Menü schließen", language: "Sprache" },
    hero: {
      title: "Erst Buchhaltung und Vertrieb, jetzt Software",
      titleLead: "Erst Buchhaltung und Vertrieb, jetzt",
      rotating: ["Software", "Datenbanken", "Prozesse", "KI-Tools"],
      subtitle:
        "Ich bin El Houcine Ezzariba, studiere Wirtschaftsinformatik an der TH Köln und entwickle Web-Anwendungen mit TypeScript und Python. Ich suche eine Werkstudentenstelle im Raum Köln/Bonn.",
      ctaPrimary: "Projekte ansehen",
      ctaSecondary: "Lebenslauf (PDF)",
      portraitAlt: "Porträt von El Houcine Ezzariba",
    },
    diagram: {
      title: "So beantwortet mein Projekt NovaLearn eine Frage zum Skript",
      caption: "Vereinfachtes Prozessdiagramm nach BPMN",
      play: "Abspielen",
      pause: "Anhalten",
      start: "Start",
      end: "Ende",
      lanes: { user: "Nutzer", app: "Anwendung", model: "Gemini" },
      steps: [
        { lane: "user", label: "PDF hochladen" },
        { lane: "app", label: "Text in Abschnitte teilen" },
        { lane: "user", label: "Frage stellen" },
        { lane: "app", label: "Passende Abschnitte suchen" },
        { lane: "model", label: "Antwort formulieren" },
        { lane: "user", label: "Antwort mit Seitenangabe lesen" },
      ],
    },
    about: {
      title: "Ich kenne die Fachabteilung und den Code",
      text: "In Marokko habe ich Managementtechniken mit Schwerpunkt Informatik und Buchführung gelernt und danach als Gründungsberater Budgets und Berichte für Kunden erstellt. In Deutschland habe ich als Werkstudent bei UniCredit im Vertrieb gearbeitet. Heute studiere ich Wirtschaftsinformatik und baue eigene Anwendungen, von der Anforderung bis zur Veröffentlichung.",
      facts: [
        { label: "Studium", value: "B.Sc. Wirtschaftsinformatik, TH Köln" },
        { label: "Schwerpunkte", value: "Softwareentwicklung, Daten, Geschäftsprozesse" },
        { label: "Sprachen", value: "Deutsch C1, Arabisch Muttersprache, Französisch B1, Englisch A2" },
        { label: "Verfügbar", value: "Bis zu 20 Stunden pro Woche, Homeoffice möglich" },
      ],
      stats: [
        { value: 13, label: "eigene Projekte" },
        { value: 5, label: "Städte in zwei Ländern" },
        { value: 4, label: "Sprachen" },
      ],
      journey: "Mein Weg nach Köln",
      stops: [
        { place: "Meknès", year: "2017", what: "Diplom in Managementtechniken" },
        { place: "Kénitra", year: "2018", what: "Accounting und Gründungsberatung" },
        { place: "Ingolstadt", year: "2022", what: "Studium Digital Business" },
        { place: "München", year: "2024", what: "Vertrieb bei UniCredit" },
        { place: "Köln", year: "2024", what: "Wirtschaftsinformatik an der TH" },
      ],
    },
    work: {
      title: "Vier Projekte im Detail",
      subtitle: "Eigene Projekte neben dem Studium. Bei jedem steht dabei, womit es gebaut ist und wie weit es ist.",
      challenge: "Ausgangslage",
      solution: "Lösung",
      contribution: "Mein Beitrag",
      evidence: "Technische Belege",
      stack: "Gebaut mit",
      liveDemo: "Demo öffnen",
      sourceCode: "Quellcode",
      screenshotOf: "Screenshot von",
      more: "Weitere Projekte",
      filterLabel: "Projekte filtern",
      allRepos: "Alle Repositories auf GitHub",
      filters: { all: "Alle", ai: "KI", data: "Daten", software: "Software", frontend: "Frontend" },
    },
    access: {
      title: "Wer sieht was im Verein?",
      note: "Vereinfacht aus den Zugriffsregeln der Datenbank",
      choose: "Rolle auswählen",
      none: "Kein Zugriff",
    },
    skills: {
      title: "Womit ich arbeite",
      subtitle: "Aus dem Studium, dem Beruf und den Projekten auf dieser Seite",
      groups: [
        { label: "Programmierung", value: "TypeScript, JavaScript, Python, HTML, CSS" },
        { label: "Anwendungen", value: "React, Next.js, FastAPI, REST-Schnittstellen, WebSockets" },
        { label: "Daten", value: "SQL, PostgreSQL, Firebase, Dashboards, Kennzahlen" },
        { label: "Prozesse", value: "BPMN 2.0, Camunda 8, Anforderungsanalyse" },
        { label: "KI", value: "Google Gemini, Dokumentensuche mit Quellenangaben (RAG)" },
        { label: "Betriebswirtschaft", value: "Buchführung, Budgetierung, Reporting, Vertrieb" },
        { label: "Werkzeuge", value: "Git, GitHub Actions, Vitest, pytest, Figma, MS Office" },
      ],
    },
    process: {
      title: "So gehe ich vor",
      steps: [
        { title: "Verstehen", desc: "Ablauf aufzeichnen, Beteiligte klären und Anforderungen in Aufgaben übersetzen" },
        { title: "Entwerfen", desc: "Datenmodell festlegen und die Oberfläche skizzieren, bevor Code entsteht" },
        { title: "Entwickeln", desc: "In kleinen Schritten bauen und die Kernlogik mit Tests absichern" },
        { title: "Veröffentlichen", desc: "Online stellen, auf Handy und Desktop prüfen und nachbessern" },
      ],
    },
    resume: {
      title: "Lebenslauf in Kürze",
      subtitle: "Eine Auswahl meiner Stationen. Vollständig steht alles im PDF.",
      stations: [
        { period: "seit 09/2024", title: "B.Sc. Wirtschaftsinformatik", place: "Technische Hochschule Köln" },
        { period: "05/2024 bis 08/2024", title: "Werkstudent Outbound-Vertrieb", place: "UniCredit Direct Services, München" },
        { period: "seit 02/2024", title: "Zertifikatsprogramm Full-Stack Development", place: "Developer Akademie, München" },
        { period: "09/2022 bis 01/2024", title: "Studium Digital Business", place: "Technische Hochschule Ingolstadt" },
        { period: "09/2019 bis 06/2020", title: "Gründungsberater", place: "Fidumagec GmbH, Kénitra" },
        { period: "06/2018 bis 08/2018", title: "Praktikum Accounting", place: "Fidumagec GmbH, Kénitra" },
        { period: "09/2017 bis 06/2019", title: "Hochschuldiplom Managementtechniken", place: "Hochschule für Technologie, Meknès" },
      ],
      pdf: "PDF öffnen",
      word: "Word herunterladen",
      previewAlt: "Vorschau der ersten Seite des Lebenslaufs",
    },
    contact: {
      title: "Ich suche eine Werkstudentenstelle in IT, Daten oder Prozessen",
      subtitle: "Bis zu 20 Stunden pro Woche neben dem Studium, im Raum Köln/Bonn oder im Homeoffice. Schreiben Sie mir gern eine E-Mail.",
      email: "E-Mail schreiben",
      cv: "Lebenslauf (PDF)",
    },
    footer: { nav: "Links im Seitenende", imprint: "Impressum", privacy: "Datenschutz", built: "Gebaut mit Next.js und Magic UI" },
  },
  en: {
    nav: { about: "Profile", work: "Projects", skills: "Skills", resume: "Resume", contact: "Contact", open: "Open menu", close: "Close menu", language: "Language" },
    hero: {
      title: "Accounting and sales first, now software",
      titleLead: "Accounting and sales first, now",
      rotating: ["software", "databases", "processes", "AI tools"],
      subtitle:
        "I am El Houcine Ezzariba. I study Business Informatics at TH Köln and build web applications with TypeScript and Python. I am looking for a working student position in the Cologne/Bonn area.",
      ctaPrimary: "View projects",
      ctaSecondary: "Resume (PDF, German)",
      portraitAlt: "Portrait of El Houcine Ezzariba",
    },
    diagram: {
      title: "How my project NovaLearn answers a question about lecture notes",
      caption: "Simplified process diagram based on BPMN",
      play: "Play",
      pause: "Pause",
      start: "Start",
      end: "End",
      lanes: { user: "User", app: "Application", model: "Gemini" },
      steps: [
        { lane: "user", label: "Upload PDF" },
        { lane: "app", label: "Split text into sections" },
        { lane: "user", label: "Ask a question" },
        { lane: "app", label: "Find matching sections" },
        { lane: "model", label: "Write the answer" },
        { lane: "user", label: "Read answer with page number" },
      ],
    },
    about: {
      title: "I know the business side and the code",
      text: "In Morocco I studied management techniques with a focus on computing and accounting, then prepared budgets and reports for clients as a start-up consultant. In Germany I worked in sales at UniCredit as a working student. Today I study Business Informatics and build my own applications, from requirements to release.",
      facts: [
        { label: "Studies", value: "B.Sc. Business Informatics, TH Köln" },
        { label: "Focus", value: "Software development, data, business processes" },
        { label: "Languages", value: "German C1, Arabic native, French B1, English A2" },
        { label: "Available", value: "Up to 20 hours per week, remote work possible" },
      ],
      stats: [
        { value: 13, label: "projects of my own" },
        { value: 5, label: "cities in two countries" },
        { value: 4, label: "languages" },
      ],
      journey: "My way to Cologne",
      stops: [
        { place: "Meknès", year: "2017", what: "Diploma in management techniques" },
        { place: "Kénitra", year: "2018", what: "Accounting and start-up consulting" },
        { place: "Ingolstadt", year: "2022", what: "Digital Business studies" },
        { place: "Munich", year: "2024", what: "Sales at UniCredit" },
        { place: "Cologne", year: "2024", what: "Business Informatics at TH Köln" },
      ],
    },
    work: {
      title: "Four projects in detail",
      subtitle: "My own projects alongside my studies. Each one states what it is built with and how far along it is.",
      challenge: "Starting point",
      solution: "Solution",
      contribution: "My contribution",
      evidence: "Technical evidence",
      stack: "Built with",
      liveDemo: "Open demo",
      sourceCode: "Source code",
      screenshotOf: "Screenshot of",
      more: "More projects",
      filterLabel: "Filter projects",
      allRepos: "All repositories on GitHub",
      filters: { all: "All", ai: "AI", data: "Data", software: "Software", frontend: "Frontend" },
    },
    access: {
      title: "Who sees what in the club?",
      note: "Simplified from the access rules in the database",
      choose: "Choose a role",
      none: "No access",
    },
    skills: {
      title: "What I work with",
      subtitle: "From my studies, my jobs and the projects on this page",
      groups: [
        { label: "Programming", value: "TypeScript, JavaScript, Python, HTML, CSS" },
        { label: "Applications", value: "React, Next.js, FastAPI, REST APIs, WebSockets" },
        { label: "Data", value: "SQL, PostgreSQL, Firebase, dashboards, key figures" },
        { label: "Processes", value: "BPMN 2.0, Camunda 8, requirements analysis" },
        { label: "AI", value: "Google Gemini, document search with sources (RAG)" },
        { label: "Business", value: "Accounting, budgeting, reporting, sales" },
        { label: "Tools", value: "Git, GitHub Actions, Vitest, pytest, Figma, MS Office" },
      ],
    },
    process: {
      title: "How I work",
      steps: [
        { title: "Understand", desc: "Map the process, clarify who is involved and turn requirements into tasks" },
        { title: "Design", desc: "Define the data model and sketch the interface before writing code" },
        { title: "Build", desc: "Work in small steps and cover the core logic with tests" },
        { title: "Release", desc: "Put it online, check it on phone and desktop and improve it" },
      ],
    },
    resume: {
      title: "Resume in brief",
      subtitle: "A selection of my stations. The PDF, in German, has the full list.",
      stations: [
        { period: "since 09/2024", title: "B.Sc. Business Informatics", place: "TH Köln" },
        { period: "05/2024 to 08/2024", title: "Working student, outbound sales", place: "UniCredit Direct Services, Munich" },
        { period: "since 02/2024", title: "Certificate programme, full-stack development", place: "Developer Akademie, Munich" },
        { period: "09/2022 to 01/2024", title: "Digital Business studies", place: "Technische Hochschule Ingolstadt" },
        { period: "09/2019 to 06/2020", title: "Start-up consultant", place: "Fidumagec GmbH, Kénitra" },
        { period: "06/2018 to 08/2018", title: "Accounting internship", place: "Fidumagec GmbH, Kénitra" },
        { period: "09/2017 to 06/2019", title: "Diploma in management techniques", place: "School of Technology, Meknès" },
      ],
      pdf: "Open PDF",
      word: "Download Word",
      previewAlt: "Preview of the first page of the resume",
    },
    contact: {
      title: "I am looking for a working student position in IT, data or processes",
      subtitle: "Up to 20 hours per week alongside my studies, in the Cologne/Bonn area or remotely. Feel free to send me an email.",
      email: "Write an email",
      cv: "Resume (PDF)",
    },
    footer: { nav: "Footer links", imprint: "Legal notice", privacy: "Privacy", built: "Built with Next.js and Magic UI" },
  },
};
