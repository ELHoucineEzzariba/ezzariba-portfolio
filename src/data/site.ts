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
  nav: { projekte: "Projekte", koennen: "Können", werdegang: "Werdegang", kontakt: "Kontakt", menue: "Menü", zu: "Schließen", sprache: "Sprache" },
  hero: {
    text: "Ich studiere Wirtschaftsinformatik in Köln und baue Web-Apps, von der Datenbank bis zur Oberfläche.",
    suche: "Ich suche eine Werkstudentenstelle im Raum Köln/Bonn.",
    projekte: "Projekte ansehen",
    lebenslauf: "Lebenslauf (PDF)",
    foto: "Porträt von El Houcine Ezzariba",
    ansehen: "ansehen",
  },
  profil: {
    titel: "Erst Buchhaltung, dann Code",
    text: "In Marokko habe ich Buchführung gelernt und Gründer bei ihren Budgets beraten. In München habe ich bei UniCredit im Vertrieb gearbeitet. Deshalb frage ich bei jeder Anwendung zuerst, wer damit arbeitet und welche Zahl am Ende stimmen muss.",
  },
  demo: "Demo öffnen",
  code: "Quellcode",
  stimmtSo: {
    titel: "Stimmt so",
    falsch: "Stimmt nicht", richtig: "Stimmt so",
    text: "Seit 2025 müssen Firmen in Deutschland E-Rechnungen annehmen können. Stimmt so öffnet sie im Browser, rechnet jede Zahl nach und schlägt die Buchung vor.",
    probier: "Probier es: In der Steuer sind zwei Ziffern vertauscht.",
    netto: "Netto", steuer: "19 % Umsatzsteuer", brutto: "Brutto", rechnung: "Rechnung NK-88213",
    hinweis: "49,30 statt 49,03", andere: "19 % von 258,05 ergeben einen anderen Betrag", gut: "258,05 × 19 % = 49,03",
    loesen: "Korrigieren", nochmal: "Fehler wieder einbauen",
    bild: "Stimmt so meldet zwei Fehler in einer Beispielrechnung",
    punkte: ["Die Prüfregeln sind reiner TypeScript-Code ohne Oberfläche und mit 47 Tests abgesichert.", "Die Rechnung verlässt den Browser nie. Es gibt keinen Server, der sie speichern könnte."],
    details: "React, TypeScript, Vitest. Fertig, aber noch nicht online",
  },
  woHakts: {
    titel: "Wo hakt’s?",
    text: "In Firmen liegen Vorgänge oft länger herum, als jemand daran arbeitet. Wo hakt’s? liest eine Tabelle mit Zeitstempeln, zeigt den Stau und spielt durch, was eine Person mehr ändern würde.",
    schritte: ["Bedarf melden", "Angebot einholen", "Freigabe", "Bestellen", "Rechnung prüfen", "Bezahlen"],
    stufen: [
      { dauer: "11,1 Tage", satz: "dauert eine Bestellung. Es hakt bei der Freigabe.", knopf: "Eine Person mehr freigeben lassen" },
      { dauer: "3 Tage", satz: "Die Freigabe läuft. Jetzt hakt es bei der Rechnungsprüfung.", knopf: "Eine Person mehr prüfen lassen" },
      { dauer: "1,8 Tage", satz: "Mit zwei Leuten mehr staut sich kaum noch etwas.", knopf: "Zurück zum Anfang" },
    ],
    legende: "Jede Murmel ist eine Bestellung. Je länger sie liegt, desto oranger wird sie. Die Daten sind erfunden.",
    anhalten: "Anhalten", weiter: "Weiter",
    bild: "Sechs Röhren, eine je Arbeitsschritt. Volle Röhren sind ein Stau.",
    punkte: ["SQL wertet die Tabelle direkt im Browser aus. Ein Python-Skript rechnet die Kennzahlen unabhängig nach, die Tests vergleichen beide.", "Trifft das Modell den echten Ablauf nicht, macht es keine Vorhersage und sagt das auch."],
    details: "SQL, Python, TypeScript, React. Fertig, aber noch nicht online",
  },
  tactiq: {
    titel: "TactiQ",
    text: "Spielanalyse für Trainerteams. Neue Spieldaten kommen live aus einem Python-Backend, und jede Empfehlung zeigt, auf welchen Zahlen sie beruht.",
    aufgabe: "Zieh einen Spieler oder wechsle die Formation.",
    formation: "Formation",
    feld: "Spielfeld mit elf Spielern und ihren Passwegen",
    bild: "Live-Ansicht von TactiQ mit Spielstand, Spielfeld und Empfehlungen",
    bild2: "Heatmap von TactiQ mit den gefährlichsten Zonen",
    punkte: ["Die Oberfläche läuft auch ohne Backend weiter und wechselt dann in einen Demo-Datenstrom.", "Die Empfehlungen kommen aus festen Regeln. So lässt sich jede nachprüfen."],
    details: "Next.js, Python, FastAPI, WebSockets",
  },
  clubos: {
    titel: "ClubOS",
    text: "Vereinsverwaltung für Vorstand, Trainer und Eltern. Alle nutzen dieselben Daten, aber nicht jeder darf alles sehen.",
    frage: "Wer bist du im Verein?",
    sieht: (n: number, von: number) => `${n} von ${von} sichtbar`,
    kein: "Kein Zugriff",
    punkte: ["Die Datenbank prüft die Rechte bei jeder Abfrage selbst. Ein vergessener Button in der Oberfläche öffnet nichts.", "Eigene Tests versuchen, an fremde Teams und Vereine zu kommen, und müssen scheitern."],
    details: "Next.js, PostgreSQL, Supabase. In Entwicklung, Quellcode privat",
  },
  weitere: { titel: "Weitere Projekte", bild: "Screenshot von" },
  koennen: {
    titel: "Womit ich arbeite",
    alle: "Alles", hinweis: "Wähle ein Projekt und sieh, was dahintersteckt",
    begriffe: [
      ["TypeScript", ["Stimmt so", "Wo hakt’s?", "TactiQ", "ClubOS", "NovaLearn"]], ["React", ["Stimmt so", "Wo hakt’s?", "TactiQ", "ClubOS", "NovaLearn"]], ["Next.js", ["TactiQ", "ClubOS", "NovaLearn"]],
      ["SQL", ["Wo hakt’s?", "ClubOS"]], ["Python", ["Wo hakt’s?", "TactiQ"]], ["FastAPI", ["TactiQ"]], ["WebSockets", ["TactiQ"]],
      ["PostgreSQL", ["ClubOS"]], ["Supabase", ["ClubOS"]], ["Zugriffsrechte", ["ClubOS"]],
      ["Vitest", ["Stimmt so", "Wo hakt’s?", "ClubOS"]], ["Firebase", ["NovaLearn"]], ["Gemini", ["NovaLearn"]],
      ["Buchführung", ["Stimmt so", "Beruf"]], ["Budgets", ["Beruf"]], ["Vertrieb", ["Beruf"]],
      ["BPMN 2.0", ["Studium"]], ["Camunda 8", ["Studium"]], ["Anforderungen", ["Studium"]],
    ] as [string, string[]][],
  },
  werdegang: {
    titel: "Werdegang",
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
    titel: "Auf einen Blick",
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
  nav: { projekte: "Projects", koennen: "Skills", werdegang: "Background", kontakt: "Contact", menue: "Menu", zu: "Close", sprache: "Language" },
  hero: {
    text: "I study Business Informatics in Cologne and build web apps, from the database to the interface.",
    suche: "I am looking for a working student position in the Cologne/Bonn area.",
    projekte: "See the projects",
    lebenslauf: "Resume (PDF, German)",
    foto: "Portrait of El Houcine Ezzariba",
    ansehen: "view",
  },
  profil: {
    titel: "Accounting first, then code",
    text: "In Morocco I learned accounting and advised founders on their budgets. In Munich I worked in sales at UniCredit. That is why my first questions about any application are who will work with it and which number has to be right in the end.",
  },
  demo: "Open demo",
  code: "Source code",
  stimmtSo: {
    titel: "Stimmt so",
    falsch: "Not correct", richtig: "All correct",
    text: "Since 2025 companies in Germany have to be able to receive e-invoices. Stimmt so opens them in the browser, recalculates every number and suggests the booking entry.",
    probier: "Try it: two digits in the tax are swapped.",
    netto: "Net", steuer: "19 % VAT", brutto: "Gross", rechnung: "Invoice NK-88213",
    hinweis: "49,30 instead of 49,03", andere: "19 % of 258,05 is a different amount", gut: "258,05 × 19 % = 49,03",
    loesen: "Correct it", nochmal: "Put the error back",
    bild: "Stimmt so reports two errors in a sample invoice",
    punkte: ["The checks are plain TypeScript without any interface code, covered by 47 tests.", "The invoice never leaves the browser. There is no server that could store it."],
    details: "React, TypeScript, Vitest. Finished, but not online yet",
  },
  woHakts: {
    titel: "Wo hakt’s?",
    text: "In companies, work often sits around longer than anyone works on it. Wo hakt’s? (Where is it stuck?) reads a table of timestamps, shows the queue and plays through what one more person would change.",
    schritte: ["Report need", "Get quote", "Approval", "Order", "Check invoice", "Pay"],
    stufen: [
      { dauer: "11.1 days", satz: "is what one order takes. It gets stuck at approval.", knopf: "Add a person to approval" },
      { dauer: "3 days", satz: "Approval runs smoothly. Now invoices are the bottleneck.", knopf: "Add a person to invoices" },
      { dauer: "1.8 days", satz: "With two more people, hardly anything piles up.", knopf: "Back to the start" },
    ],
    legende: "Each marble is an order. The longer it waits, the more orange it gets. The data is made up.",
    anhalten: "Pause", weiter: "Play",
    bild: "Six tubes, one per step. Full tubes are a queue.",
    punkte: ["SQL analyses the table right in the browser. A Python script calculates the key figures independently, and the tests compare both.", "If the model cannot reproduce the real process, it makes no prediction and says so."],
    details: "SQL, Python, TypeScript, React. Finished, but not online yet",
  },
  tactiq: {
    titel: "TactiQ",
    text: "Match analysis for coaching teams. New match data arrives live from a Python backend, and every recommendation shows the numbers behind it.",
    aufgabe: "Drag a player or change the formation.",
    formation: "Formation",
    feld: "Pitch with eleven players and their passing lanes",
    bild: "Live view of TactiQ with score, pitch and recommendations",
    bild2: "TactiQ heatmap with the most dangerous zones",
    punkte: ["The interface keeps running without the backend and switches to a demo data stream.", "Recommendations come from fixed rules, so each one can be checked."],
    details: "Next.js, Python, FastAPI, WebSockets",
  },
  clubos: {
    titel: "ClubOS",
    text: "Club management for the board, coaches and parents. Everyone uses the same data, but not everyone may see everything.",
    frage: "Who are you in the club?",
    sieht: (n: number, von: number) => `${n} of ${von} visible`,
    kein: "No access",
    punkte: ["The database checks permissions on every single query. A forgotten button in the interface opens nothing.", "Dedicated tests try to reach other teams and clubs, and have to fail."],
    details: "Next.js, PostgreSQL, Supabase. In development, private source code",
  },
  weitere: { titel: "More projects", bild: "Screenshot of" },
  koennen: {
    titel: "What I work with",
    alle: "Everything", hinweis: "Pick a project and see what is behind it",
    begriffe: [
      ["TypeScript", ["Stimmt so", "Wo hakt’s?", "TactiQ", "ClubOS", "NovaLearn"]], ["React", ["Stimmt so", "Wo hakt’s?", "TactiQ", "ClubOS", "NovaLearn"]], ["Next.js", ["TactiQ", "ClubOS", "NovaLearn"]],
      ["SQL", ["Wo hakt’s?", "ClubOS"]], ["Python", ["Wo hakt’s?", "TactiQ"]], ["FastAPI", ["TactiQ"]], ["WebSockets", ["TactiQ"]],
      ["PostgreSQL", ["ClubOS"]], ["Supabase", ["ClubOS"]], ["Access rights", ["ClubOS"]],
      ["Vitest", ["Stimmt so", "Wo hakt’s?", "ClubOS"]], ["Firebase", ["NovaLearn"]], ["Gemini", ["NovaLearn"]],
      ["Accounting", ["Stimmt so", "Work"]], ["Budgets", ["Work"]], ["Sales", ["Work"]],
      ["BPMN 2.0", ["Studies"]], ["Camunda 8", ["Studies"]], ["Requirements", ["Studies"]],
    ],
  },
  werdegang: {
    titel: "Background",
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
    titel: "At a glance",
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
