export type Language = "de" | "en";
export type Text = Record<Language, string>;

export const SITE = {
  name: "El Houcine Ezzariba",
  email: "el.ezzariba@gmail.com",
  githubUrl: "https://github.com/ELHoucineEzzariba",
  linkedinUrl: "https://linkedin.com/in/el-houcine-ezzariba-97593a252",
  cvUrl: "/El_Houcine_Ezzariba_Lebenslauf_Software_AI.pdf",
} as const;

const de = {
  nav: { projekte: "Projekte", koennen: "Können", werdegang: "Werdegang", kontakt: "Kontakt", menue: "Menü", sprache: "Sprache" },
  hero: {
    zeile1: "Buchführung gelernt,",
    zeile2: "Software gebaut",
    text: "Ich studiere Wirtschaftsinformatik an der TH Köln und suche eine Werkstudentenstelle im Raum Köln/Bonn.",
    projekte: "Projekte ausprobieren",
    lebenslauf: "Lebenslauf (PDF)",
    foto: "Porträt von El Houcine Ezzariba im blau karierten Hemd",
  },
  /** Kleine Fakten, die beim Zeigen auf ein Karo erscheinen. */
  karos: ["Deutsch C1", "Bis zu 20 Stunden pro Woche", "TypeScript", "Arabisch Muttersprache", "Python", "Raum Köln/Bonn", "SQL", "Französisch B1", "Homeoffice möglich", "Buchführung", "Englisch A2"],
  profil:
    "In Marokko habe ich Buchführung gelernt und Gründer bei Budgets beraten. In München habe ich bei UniCredit im Vertrieb gearbeitet. Heute studiere ich in Köln und baue eigene Anwendungen, von der Anforderung bis zum Test.",
  demo: "Demo öffnen",
  code: "Quellcode",
  stimmtSo: {
    titel: "Stimmt so",
    prueft: "Stimmt’s?", falsch: "Stimmt nicht", richtig: "Stimmt so",
    text: "Prüft E-Rechnungen im Browser: Es rechnet jede Zahl nach, sucht die Pflichtangaben und schlägt die Buchung vor.",
    aufgabe: "In der Steuer steckt ein Zahlendreher. Findest du ihn?",
    netto: "Netto", steuer: "19 % Umsatzsteuer", brutto: "Brutto", rechnung: "Rechnung NK-88213",
    hinweis: "49,30 statt 49,03: zwei Ziffern vertauscht",
    andere: "19 % von 258,05 sind nicht dieser Betrag",
    gut: "258,05 × 19 % = 49,03",
    loesen: "Betrag korrigieren", nochmal: "Fehler wieder einbauen",
    details: "React, TypeScript, 25 Tests. Fertig, aber noch nicht online",
  },
  tactiq: {
    titel: "TactiQ",
    text: "Fußballanalyse fürs Trainerteam. Ein Python-Backend schickt neue Spieldaten direkt an die Oberfläche, und jede Empfehlung zeigt, auf welchen Zahlen sie beruht.",
    aufgabe: "Zieh einen Spieler oder wechsle die Formation, die Passwege ändern sich mit",
    formation: "Formation",
    feld: "Spielfeld mit elf Spielern und ihren Passwegen",
    bild: "Die Live-Ansicht von TactiQ mit Spielstand, Spielfeld und Empfehlungen",
    details: "Next.js, Python, FastAPI, WebSockets. Online-Demo mit Beispieldaten",
  },
  clubos: {
    titel: "ClubOS",
    text: "Verwaltung für Sportvereine. Vorstand, Trainer und Eltern nutzen dieselben Daten, dürfen aber nicht dasselbe sehen. Das prüft die Datenbank bei jeder Abfrage selbst.",
    tabelle: "Wer sieht was im Verein?",
    rolle: "Rolle wählen", daten: "Daten", kein: "Kein Zugriff",
    legende: "Dunkel heißt alles, hell heißt ein Teil, leer heißt nichts",
    details: "Next.js, PostgreSQL, Supabase. In Entwicklung, Quellcode privat",
  },
  weitere: { titel: "Vier kleinere Projekte", bild: "Screenshot von" },
  koennen: {
    titel: "Was ich kann und wo man es sieht",
    zeilen: [
      ["TypeScript, React, Next.js", "Stimmt so, TactiQ, ClubOS"],
      ["Python, FastAPI", "TactiQ"],
      ["SQL, PostgreSQL, Zugriffsrechte", "ClubOS"],
      ["Tests mit Vitest und pytest", "Stimmt so, TactiQ, NovaLearn"],
      ["Gemini, Dokumentensuche mit Quellen", "NovaLearn"],
      ["BPMN 2.0, Camunda 8, Anforderungen", "Studium"],
      ["Buchführung, Budgets, Berichte", "Fidumagec, Stimmt so"],
      ["Vertrieb und Kundengespräche", "UniCredit"],
    ],
  },
  werdegang: {
    titel: "Von Meknès nach Köln",
    gruppen: [
      { ort: "Deutschland", stationen: [
        ["seit 09/2024", "B.Sc. Wirtschaftsinformatik", "Technische Hochschule Köln"],
        ["05/2024 bis 08/2024", "Werkstudent Outbound-Vertrieb", "UniCredit Direct Services, München"],
        ["seit 02/2024", "Zertifikatsprogramm Full-Stack Development", "Developer Akademie, München"],
        ["09/2022 bis 01/2024", "Studium Digital Business", "Technische Hochschule Ingolstadt"],
      ] },
      { ort: "Marokko", stationen: [
        ["09/2019 bis 06/2020", "Gründungsberater", "Fidumagec GmbH, Kénitra"],
        ["06/2018 bis 08/2018", "Praktikum Accounting", "Fidumagec GmbH, Kénitra"],
        ["09/2017 bis 06/2019", "Hochschuldiplom Managementtechniken", "Hochschule für Technologie, Meknès"],
      ] },
    ],
  },
  fakten: {
    titel: "Kurz für die Personalabteilung",
    zeilen: [
      ["Gesucht", "Werkstudentenstelle in IT, Daten oder Prozessen"],
      ["Umfang", "Bis zu 20 Stunden pro Woche"],
      ["Ort", "Raum Köln/Bonn oder Homeoffice"],
      ["Sprachen", "Deutsch C1, Arabisch Muttersprache, Französisch B1, Englisch A2"],
    ],
  },
  kontakt: { titel: "Passt das zu Ihrem Team?", text: "Schreiben Sie mir, ich freue mich über jede Nachricht.", kopieren: "Adresse kopieren", kopiert: "Kopiert", schreiben: "E-Mail schreiben" },
  fuss: { impressum: "Impressum", datenschutz: "Datenschutz" },
};

export type Copy = typeof de;

const en: Copy = {
  nav: { projekte: "Projects", koennen: "Skills", werdegang: "Background", kontakt: "Contact", menue: "Menu", sprache: "Language" },
  hero: {
    zeile1: "Trained in accounting,",
    zeile2: "building software",
    text: "I study Business Informatics at TH Köln and I am looking for a working student position in the Cologne/Bonn area.",
    projekte: "Try the projects",
    lebenslauf: "Resume (PDF, German)",
    foto: "Portrait of El Houcine Ezzariba in a blue checked shirt",
  },
  karos: ["German C1", "Up to 20 hours per week", "TypeScript", "Arabic native", "Python", "Cologne/Bonn area", "SQL", "French B1", "Remote possible", "Accounting", "English A2"],
  profil:
    "In Morocco I learned accounting and advised founders on their budgets. In Munich I worked in sales at UniCredit. Today I study in Cologne and build my own applications, from the requirements to the tests.",
  demo: "Open demo",
  code: "Source code",
  stimmtSo: {
    titel: "Stimmt so",
    prueft: "Correct?", falsch: "Not correct", richtig: "All correct",
    text: "Checks German e-invoices in the browser: it recalculates every number, looks for mandatory details and suggests the booking entry.",
    aufgabe: "Two digits in the tax are swapped. Can you find them?",
    netto: "Net", steuer: "19 % VAT", brutto: "Gross", rechnung: "Invoice NK-88213",
    hinweis: "49,30 instead of 49,03: two digits swapped",
    andere: "19 % of 258,05 is not this amount",
    gut: "258,05 × 19 % = 49,03",
    loesen: "Correct the amount", nochmal: "Put the error back",
    details: "React, TypeScript, 25 tests. Finished, but not online yet",
  },
  tactiq: {
    titel: "TactiQ",
    text: "Football analysis for coaches. A Python backend pushes new match data straight to the interface, and every recommendation shows the numbers behind it.",
    aufgabe: "Drag a player or change the formation, the passing lanes follow",
    formation: "Formation",
    feld: "Pitch with eleven players and their passing lanes",
    bild: "The live view of TactiQ with score, pitch and recommendations",
    details: "Next.js, Python, FastAPI, WebSockets. Online demo with sample data",
  },
  clubos: {
    titel: "ClubOS",
    text: "Management for sports clubs. The board, coaches and parents share the same data but must not see the same things. The database checks that itself on every query.",
    tabelle: "Who sees what in the club?",
    rolle: "Choose a role", daten: "Data", kein: "No access",
    legende: "Dark means everything, light means a part, empty means nothing",
    details: "Next.js, PostgreSQL, Supabase. In development, private source code",
  },
  weitere: { titel: "Four smaller projects", bild: "Screenshot of" },
  koennen: {
    titel: "What I can do and where to see it",
    zeilen: [
      ["TypeScript, React, Next.js", "Stimmt so, TactiQ, ClubOS"],
      ["Python, FastAPI", "TactiQ"],
      ["SQL, PostgreSQL, access rights", "ClubOS"],
      ["Tests with Vitest and pytest", "Stimmt so, TactiQ, NovaLearn"],
      ["Gemini, document search with sources", "NovaLearn"],
      ["BPMN 2.0, Camunda 8, requirements", "Studies"],
      ["Accounting, budgets, reports", "Fidumagec, Stimmt so"],
      ["Sales and customer calls", "UniCredit"],
    ],
  },
  werdegang: {
    titel: "From Meknès to Cologne",
    gruppen: [
      { ort: "Germany", stationen: [
        ["since 09/2024", "B.Sc. Business Informatics", "TH Köln"],
        ["05/2024 to 08/2024", "Working student, outbound sales", "UniCredit Direct Services, Munich"],
        ["since 02/2024", "Certificate programme, full-stack development", "Developer Akademie, Munich"],
        ["09/2022 to 01/2024", "Digital Business studies", "Technische Hochschule Ingolstadt"],
      ] },
      { ort: "Morocco", stationen: [
        ["09/2019 to 06/2020", "Start-up consultant", "Fidumagec GmbH, Kénitra"],
        ["06/2018 to 08/2018", "Accounting internship", "Fidumagec GmbH, Kénitra"],
        ["09/2017 to 06/2019", "Diploma in management techniques", "School of Technology, Meknès"],
      ] },
    ],
  },
  fakten: {
    titel: "The short version for HR",
    zeilen: [
      ["Looking for", "Working student position in IT, data or processes"],
      ["Hours", "Up to 20 per week"],
      ["Place", "Cologne/Bonn area or remote"],
      ["Languages", "German C1, Arabic native, French B1, English A2"],
    ],
  },
  kontakt: { titel: "A fit for your team?", text: "Write to me, I am happy about every message.", kopieren: "Copy address", kopiert: "Copied", schreiben: "Write an email" },
  fuss: { impressum: "Legal notice", datenschutz: "Privacy" },
};

export const copy: Record<Language, Copy> = { de, en };
