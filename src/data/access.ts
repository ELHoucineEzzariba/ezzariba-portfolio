import type { LocalizedText } from "./projects";

export type Role = "vorstand" | "jugendleitung" | "trainer" | "eltern";

export const roles: { id: Role; label: LocalizedText }[] = [
  { id: "vorstand", label: { de: "Vorstand", en: "Board" } },
  { id: "jugendleitung", label: { de: "Jugendleitung", en: "Youth management" } },
  { id: "trainer", label: { de: "Trainer", en: "Coach" } },
  { id: "eltern", label: { de: "Eltern", en: "Parents" } },
];

/**
 * Leserechte aus den RLS-Policies von ClubOS (membership_payments, aufstellungen,
 * spieler_bewertungen, trainer_notizen, trainer_compliance). Fehlt eine Rolle,
 * hat sie keinen Zugriff.
 */
export const accessRules: { label: LocalizedText; access: Partial<Record<Role, LocalizedText>> }[] = [
  {
    label: { de: "Mitgliedsbeiträge", en: "Membership dues" },
    access: {
      vorstand: { de: "Alle im Verein", en: "Whole club" },
      trainer: { de: "Nur die eigenen", en: "Own only" },
      eltern: { de: "Nur die der eigenen Kinder", en: "Own children only" },
    },
  },
  {
    label: { de: "Aufstellungen", en: "Line-ups" },
    access: {
      vorstand: { de: "Sobald veröffentlicht", en: "Once published" },
      jugendleitung: { de: "Alle im Verein", en: "Whole club" },
      trainer: { de: "Eigene Teams", en: "Own teams" },
      eltern: { de: "Team des Kindes, sobald veröffentlicht", en: "Child's team, once published" },
    },
  },
  {
    label: { de: "Spielerbewertungen", en: "Player ratings" },
    access: {
      trainer: { de: "Eigene Teams", en: "Own teams" },
      eltern: { de: "Nur die der eigenen Kinder", en: "Own children only" },
    },
  },
  {
    label: { de: "Notizen der Trainer", en: "Coaches' notes" },
    access: {
      vorstand: { de: "Nur wenn geteilt", en: "Only if shared" },
      jugendleitung: { de: "Nur wenn geteilt", en: "Only if shared" },
      trainer: { de: "Eigene und geteilte", en: "Own and shared" },
    },
  },
  {
    label: { de: "Führungszeugnisse", en: "Background checks" },
    access: {
      jugendleitung: { de: "Nur mit Kinderschutz-Amt", en: "Child protection officer only" },
    },
  },
];
