window.Nexus = window.Nexus || {};

/*
 * Gemeinsame Übungswoche-Tour. Labels dynamisch via Token {{…}} /
 * live DOM (practice-tour.js Resolver). Keine Regeln.
 */
Nexus.PRACTICE_TOUR_STEPS = [
  {
    id: "welcome",
    target: ".topbar-bar",
    title: "Übungswoche — einmal für alle",
    body: [
      "Ihr sitzt am gleichen Gerät. Diese Führung läuft **einmal für den ganzen Tisch**, bevor jemand baut.",
      "Diese erste Woche **zählt nicht** zur Wertung. Bauten, Ressourcen und Punkte bleiben trotzdem.",
      "Tipp: Schaut gemeinsam zu. Danach spielt ihr normal weiter — ohne Banner-Texte."
    ],
    tips: ["Überspringen geht jederzeit — dann startet ihr sofort."],
    canvas: [{ kind: "callout", anchor: "dim-br", text: "Zählt nicht · bleibt aber" }]
  },
  {
    id: "resources",
    target: ".wallet",
    fallback: ".topbar-bar",
    title: "Energie, Geld, Daten",
    body: [
      "Oben siehst du deine drei Ressourcen: **{{resEnergy}}**, **{{resMoney}}**, **{{resBandwidth}}**.",
      "Zu Beginn jedes Zugs liefern deine Felder automatisch nach. Du musst nichts tippen.",
      "Tipp: Plane Ausgaben so, dass du nach der Ernte noch baust — nicht alles vorher ausgeben."
    ],
    tips: [
      "Beispiel: Ein teures Feld kostet 3 {{resMoney}}. Hast du nur 2, warte auf die Ernte oder handle am {{dockMarket}}."
    ],
    canvas: [
      { kind: "arrow", from: "card", to: "target" },
      { kind: "chip", anchor: "dim-bl", text: "+Ertrag zu Zugbeginn", tone: "ok" }
    ]
  },
  {
    id: "goal",
    target: "#goal-pill",
    fallback: "#goal-panel",
    title: "Dein Ziel: {{metricLabel}}",
    body: [
      "Du sammelst **10 Punkte** in **{{metricLabel}}** — nur diese Metrik zählt für dich.",
      "Die Farbe {{metricSwatch}} gehört zu {{metricLabel}}. Felder mit passendem Punkt oben rechts helfen dir.",
      "Tipp: Bau nicht blind alles. Frag dich: „Bringt das {{metricLabel}}?“"
    ],
    tips: [
      "Beispiel: Liegt dein Ziel bei {{metricLabel}}, lohnen Felder und Aufträge mit derselben Farbe — auch wenn sie weniger Rohstoffe liefern."
    ],
    canvas: [
      { kind: "arrow", from: "card", to: "target" },
      { kind: "chip", anchor: "dim-tr", text: "{{metricLabel}} · 10 Punkte", tone: "metric" }
    ],
    openDock: "goals"
  },
  {
    id: "dock-goals",
    target: "#btn-dock-goals",
    fallback: "#dock",
    title: "{{dockGoals}} — öffentlich",
    body: [
      "Rechts unter **{{dockGoals}}** siehst du Fortschritt und Aufgaben. Am Tisch ist das **öffentlich**.",
      "Rollen, Kasse und gebaute Geräte sind sichtbar — Geheimnistuerei gibt es nicht.",
      "Tipp: Schau kurz auf die anderen Ziele, bevor du baust. So erkennst du Konkurrenz um dieselben Felder."
    ],
    tips: ["Beispiel: Zwei Personen brauchen {{metricLabel}}-Felder → wer zuerst baut, sperrt die Lane."],
    canvas: [{ kind: "arrow", from: "card", to: "target" }],
    openDock: "goals"
  },
  {
    id: "devices",
    target: "#btn-devices",
    fallback: "#dock",
    title: "{{dockDevices}} am Startfeld",
    body: [
      "Unter **{{dockDevices}}** baust du Technik am Startfeld — nicht im Baumenü auf dem Brett.",
      "**Cloud** ist günstiger, kostet später oft laufende {{resBandwidth}}. **Lokal** ist teurer und robuster.",
      "Tipp: Cloud früh, wenn du Daten übrig hast; Lokal, wenn Events und Karma dich nerven."
    ],
    tips: [
      "Beispiel: Du baust Cloud-Thermo → jede Runde weniger {{resBandwidth}}. Fehlt Daten, stockt der Plan."
    ],
    canvas: [
      { kind: "arrow", from: "card", to: "target" },
      {
        kind: "example",
        anchor: "dim-bl",
        title: "Cloud vs Lokal",
        body: "Cloud = günstig + laufende Kosten · Lokal = teurer, stabil"
      }
    ],
    openDock: "devices"
  },
  {
    id: "market",
    target: "#btn-trade",
    fallback: "#dock",
    title: "{{dockMarket}}",
    body: [
      "Im **{{dockMarket}}** stellst du Angebote ein oder nimmst fremde an — **höchstens zwei Annahmen pro Zug**.",
      "So gleicht ihr Engpässe aus: wer {{resEnergy}} hat, gibt sie gegen {{resMoney}}.",
      "Tipp: Stell früh ein kleines Angebot ein, auch wenn du noch nicht kaufen willst — Sichtbarkeit hilft."
    ],
    tips: ["Beispiel: 2 {{resEnergy}} gegen 2 {{resMoney}} — beide Seiten füllen eine Lücke."],
    canvas: [{ kind: "arrow", from: "card", to: "target" }],
    openDock: "market"
  },
  {
    id: "cards",
    target: "#nx-card-dock",
    fallback: ".tray",
    title: "Hand, Ziehen, Ablegen",
    body: [
      "Unten liegen Handkarten. Du darfst **höchstens sieben** behalten.",
      "Ziehen vom Stapel oder eine offene Karte nehmen (einmal pro Zug). Ablegen: Müllslot über dem Stapel.",
      "Tipp: Spiele Karten, die zu {{metricLabel}} passen — der Rest darf weg."
    ],
    tips: ["Beispiel: Volle Hand → erst ablegen oder spielen, dann ziehen."],
    canvas: [
      { kind: "arrow", from: "card", to: "target" },
      { kind: "chip", anchor: "dim-tl", text: "Max. 7 Karten", tone: "warn" }
    ]
  },
  {
    id: "build",
    target: "#map-viewport",
    fallback: "#district-canvas",
    title: "Brett & Bauen",
    body: [
      "Tippe ein **Nachbarfeld** deines Netzes. Das erste Feld ist oft günstig oder kostenlos.",
      "Im Baumenü: **{{tabEnergy}}**, **{{tabCommerce}}**, **{{tabData}}**, **{{tabMisc}}**. Farbige Punkte oben rechts = passende Metrik.",
      "Tipp: Bau zuerst etwas, das {{metricLabel}} füttert — Rohstoffe holst du parallel."
    ],
    tips: [
      "Beispiel: {{tabEnergy}}-Feld liefert {{resEnergy}}; ein Park unter {{tabMisc}} bringt oft Punkte ohne Ertrag."
    ],
    canvas: [
      { kind: "arrow", from: "card", to: "target" },
      {
        kind: "example",
        anchor: "dim-br",
        title: "Schlaue Reihenfolge",
        body: "1. Passendes Feld · 2. Ertrag sichern · 3. Gerät oder Markt"
      }
    ]
  },
  {
    id: "end-turn",
    target: "#btn-end-round",
    fallback: ".action-buttons",
    title: "Zug beenden & weitergeben",
    body: [
      "Wenn du fertig bist: **{{endTurnLabel}}**. Dann geht das Gerät zur nächsten Person.",
      "Hot-Seat heißt: eine Person tippt, alle schauen. Fair bleiben — keine geheimen Screens.",
      "Tipp: Vor dem Weitergeben kurz {{dockGoals}} und Hand prüfen."
    ],
    tips: ["Beispiel: Zugende ohne Bau ist ok — manchmal wartet man auf Ernte oder Handel."],
    canvas: [{ kind: "arrow", from: "card", to: "target" }]
  },
  {
    id: "playstyle",
    target: "#app",
    title: "Was schlau sein kann",
    body: [
      "Kurz merken: **eigene Metrik zuerst**, Engpass handeln, Cloud nur mit Daten-Puffer.",
      "Was passieren kann: Jemand blockiert dein Lieblingsfeld → weiche auf {{tabMisc}} oder Handel aus.",
      "Was passieren kann: Zu viele Cloud-Geräte → {{resBandwidth}} wird knapp, Bau stockt.",
      "Danach startet die Übungswoche zum Ausprobieren. Viel Erfolg in Speeshain."
    ],
    tips: ["Fertig schließt die Tour. Ihr spielt jetzt normal — diese Führung kommt nicht wieder."],
    canvas: [
      {
        kind: "example",
        anchor: "dim-bl",
        title: "Lane halten",
        body: "{{metricLabel}}-Felder + passende Karten schlagen Blindbau"
      },
      {
        kind: "example",
        anchor: "dim-br",
        title: "Engpass",
        body: "Keine {{resEnergy}}? {{dockMarket}} oder Strom-Feld zuerst"
      }
    ]
  }
];
