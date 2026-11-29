window.Nexus = window.Nexus || {};

/* Coach-Schritte der Übungswoche. Logik: state.js (kein DOM). */
Nexus.COACH_BEATS = [
  {
    id: "goal",
    title: "Dein Ziel",
    body: "Oben siehst du deine Punkteart. Sammle 10 davon — nur deine eigenen zählen."
  },
  {
    id: "harvest",
    title: "Ernte zu Zugbeginn",
    body: "Zu Beginn deines Zugs liefern deine Felder automatisch Energie, Geld oder Daten."
  },
  {
    id: "expand",
    title: "Erstes Feld bauen",
    body: "Tippe ein leeres Feld neben deinem Startfeld. Das erste Feld ist kostenlos."
  },
  {
    id: "build_menu",
    title: "Was du bauen kannst",
    body: "Beim Bauen wählst du Strom, Geld, Daten oder Sonstiges. Grüne Einträge passen zu deinem Ziel."
  },
  {
    id: "devices",
    title: "Geräte am Startfeld",
    body: "Am Startfeld kannst du Geräte kaufen. Cloud ist günstiger, kostet aber später Daten. Lokal ist teurer und robuster."
  },
  {
    id: "market",
    title: "Markt",
    body: "Im Markt stellst du Angebote ein oder nimmst die der anderen an — maximal zwei Annahmen pro Zug."
  },
  {
    id: "cards",
    title: "Karten",
    body: "Karten auf der Hand kannst du in deinem Zug spielen. Du darfst höchstens sieben behalten."
  },
  {
    id: "transfer",
    title: "Felder weitergeben",
    body: "Angrenzende Felder kannst du verschenken oder verkaufen. Ablehnen kostet dich etwas."
  },
  {
    id: "contracts",
    title: "Extra-Aufgaben",
    body: "Dauerziele und Aufträge bringen Extra-Punkte. Schau ins Ziele-Menü, wenn du magst."
  },
  {
    id: "end_turn",
    title: "Zug beenden",
    body: "Wenn du fertig bist, beende den Zug und gib das Gerät weiter. Diese Woche zählt noch nicht."
  }
];
