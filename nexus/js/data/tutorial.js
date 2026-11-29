window.Nexus = window.Nexus || {};

/* Schritttexte der Anleitung. Ablauf und Spotlight: main.js / render.js.
   Lore: Speeshain / #GGW — docs/KONZEPTPAPIER.md (kein Geheimhaltungsschild). */
Nexus.TUTORIAL_SECTIONS = [
  { id: "story", title: "Geschichte" },
  { id: "setup", title: "Start" },
  { id: "hud", title: "Oberfläche" },
  { id: "district", title: "Distrikt & Ziele" },
  { id: "actions", title: "Zug & Karten" },
  { id: "build", title: "Bauen & Geräte" },
  { id: "trade", title: "Markt & Ereignisse" },
  { id: "hotseat", title: "Übergabe & Ende" }
];

Nexus.TUTORIAL_STEPS = [
  {
    id: "story-speeshain",
    section: "story",
    scene: "setup",
    target: "#setup-title",
    title: "Speeshain braucht Wechsel",
    body: "Nach einer langen Amtszeit von Bürgermeister Günter Grottgrüber wurde #GünterGehWeg (#GGW) gestartet. Nun braucht Speeshain einen Tapetenwechsel: Ihr beweist in zugelosten Stadtteilen, dass Wahlversprechen auch aktiv umgesetzt werden."
  },
  {
    id: "story-coop",
    section: "story",
    scene: "setup",
    target: "#setup-screen .setup-lede",
    title: "Diskurs und Kompromiss",
    body: "Auch wenn sich eure Grundwerte unterscheiden, müsst ihr mit den anderen Kandidatinnen und Kandidaten kooperieren. Am Tisch kennt ihr Parteizugehörigkeit und grobe Versprechen — nicht die genaue Siegstrategie."
  },
  {
    id: "story-win",
    section: "story",
    scene: "setup",
    target: "#setup-length",
    title: "Probezeit und Auswertung",
    body: "Jede Runde ist eine Woche (3 oder 4 Monate). Wer zuerst 10 der eigenen Parteipunkte sammelt, hat sich das Stadtoberhaupt erkämpft. Bei Gleichstand entscheiden die Karmapunkte."
  },
  {
    id: "setup-welcome",
    section: "setup",
    scene: "setup",
    target: "#setup-title",
    title: "Willkommen im Pilotprojekt",
    body: "Zu Beginn wählt ihr, wie viele Personen mitspielen und wie viele Wochen die Probezeit dauert. Jede Runde ist eine Woche. Anschließend werden die Rollen zugelost."
  },
  {
    id: "setup-count",
    section: "setup",
    scene: "setup",
    target: "#setup-player-count",
    title: "Personen am Tisch",
    body: "Zwei oder drei Personen am selben Gerät. Aus dem Pool von sechs Charakteren werden so viele Rollen zugelost, wie Personen mitspielen."
  },
  {
    id: "setup-length",
    section: "setup",
    scene: "setup",
    target: "#setup-length",
    title: "Probezeit",
    body: "3 Monate (12 Wochen) oder 4 Monate (16 Wochen). Bleibt fokussiert auf eure eigenen Wahlversprechen — nur die eigenen Parteipunkte führen zum Sieg."
  },
  {
    id: "setup-table",
    section: "setup",
    scene: "setup",
    target: "#setup-screen .setup-lede",
    title: "Rollen und Versprechen",
    body: "Nach dem Start werden die Rollen zugelost. Am Tisch kennt ihr Parteizugehörigkeit und grobe Wahlversprechen — nicht die genaue Siegstrategie der anderen."
  },
  {
    id: "setup-gear",
    section: "setup",
    scene: "setup",
    target: "#setup-screen .js-settings-btn",
    title: "Darstellung",
    body: "Zahnrad: Tageslicht/Nachtstadt, UI-Größe, Grafik (Niedrig/Mittel/Hoch) und Biom. Einstellungen bleiben auf diesem Gerät gespeichert."
  },
  {
    id: "setup-theme",
    section: "setup",
    scene: "setup",
    settings: "setup",
    target: "#setup-screen .js-theme-pick",
    title: "Licht",
    body: "Tag und Nacht ändern Farben und Stadtlicht. Zahlen und Besitz bleiben lesbar."
  },
  {
    id: "setup-scale",
    section: "setup",
    scene: "setup",
    settings: "setup",
    target: "#setup-screen .settings-panel--lean",
    title: "UI-Größe",
    body: "Klein, Normal oder Groß skaliert Schriften und Knöpfe. Die Regeln ändern sich nicht."
  },
  {
    id: "setup-start",
    section: "setup",
    scene: "setup",
    target: "#btn-start-game",
    title: "Probezeit beginnen",
    body: "Startet mit Teilnehmendenzahl und Probezeit. Weiter in der Spielerklärung öffnet nur einen Übungsdistrikt. Beenden legt ihn weg."
  },
  {
    id: "hud-round",
    section: "hud",
    scene: "build",
    target: ".brand",
    title: "Verbleibende Tage",
    body: "Oben links: wie viele Tage der Probezeit noch bleiben. Am letzten Tag wird ausgewertet, falls niemand vorher 10 Punkte hat."
  },
  {
    id: "hud-turn",
    section: "hud",
    scene: "build",
    target: "#turn-row",
    title: "Wer dran ist",
    body: "Jeder Chip zeigt Farbe und Figur. Der aktive Zug ist hervorgehoben. Fremde Chips zeigen öffentliche Daten — inklusive Fortschritt der Rolle."
  },
  {
    id: "hud-wallet",
    section: "hud",
    scene: "build",
    target: ".wallet",
    title: "Ressourcen",
    body: "Energie, Geld und Bandbreite. Große Zahl = Vorrat, kleine mit Plus = erwarteter Ertrag. Produktion kommt zu Zugbeginn als Flug von den Feldern."
  },
  {
    id: "hud-risk",
    section: "hud",
    scene: "build",
    target: ".risk-pill",
    title: "Risiko",
    body: "Zahl plus Ursache (Cyber oder Netz) und Schwelle /8. Ab 8 kommt ein Ereignis. Bau-Kacheln zeigen Risiko-Delta; die Karte nennt Ursache und Gegensteuern."
  },
  {
    id: "hud-goal",
    section: "hud",
    scene: "build",
    target: "#goal-pill",
    title: "Rollenpunkte",
    body: "Dein Fortschritt in der eigenen Punktart (Farbe/Icon). Andere Arten siehst du nicht — nur was für deine Figur zählt."
  },
  {
    id: "dock-toggle",
    section: "district",
    scene: "build",
    target: "#dock",
    targetSheet: "#btn-dock-toggle",
    title: "Ziele und Feld",
    body: "Große Bildschirme: Seitenpanel. Schmal: „Ziele“ öffnet dasselbe Panel über dem Brett."
  },
  {
    id: "map",
    section: "district",
    scene: "build",
    target: "#map-viewport",
    title: "Distrikt",
    body: "Hex-Stadt. Straßen auf den Kanten, ein Hauptgebäude pro Feld. Rechtsziehen = Orbit, Linksziehen = Schieben, Rad = Zoom."
  },
  {
    id: "map-controls",
    section: "district",
    scene: "build",
    target: ".map-controls",
    title: "Zoom",
    body: "Plus/Minus und der Kreis setzen die Kamera zurück, damit Randfelder wieder im Bild sind."
  },
  {
    id: "coach",
    section: "district",
    scene: "build",
    target: "#table-hint",
    title: "Idle-Tipp",
    body: "Bleibt die Hinweiszeile leer, bis du eine Weile nichts tippst — dann kommt ein konkreter Vorschlag zum Zug. Toasts darüber verschwinden von selbst."
  },
  {
    id: "home-tile",
    section: "district",
    scene: "build",
    target: "#district-canvas",
    fallback: "#map-viewport",
    title: "Kontrollbüro",
    body: "Dein Startfeld. Jede Runde etwas von allen drei Ressourcen. Antippen: Geräte am Leitstand."
  },
  {
    id: "expand-tile",
    section: "district",
    scene: "build",
    target: "#district-canvas",
    fallback: "#map-viewport",
    title: "Nachbarfeld",
    body: "Leere Nachbarn kannst du bebauen. Erstes Feld oft als Startcoupon gratis. Danach kosten Ressourcen. Jeder Typ hat einen Einzeiler, was er tut."
  },
  {
    id: "legend",
    section: "district",
    scene: "build",
    dock: true,
    legend: true,
    target: "#board-legend",
    title: "Landnutzung",
    body: "Wohnen, Energie, Rechenzentrum, Verkehr. Der farbige Rand zeigt Besitz. Gebäudetyp vor Besitzfarbe lesen."
  },
  {
    id: "goals",
    section: "district",
    scene: "build",
    dock: true,
    target: "#goal-panel",
    title: "Wahlversprechen",
    body: "Figur, Punktart und Stand. Punkte entstehen an der Ursache (Bau, Karte, Ereignis, Handel) und fliegen zur Rolle. Bürgermeister = 10 Punkte oder beste Punktzahl am Limit."
  },
  {
    id: "tracks",
    section: "district",
    scene: "build",
    dock: true,
    target: "#goal-panel",
    title: "Stadtwerte vs. Sieg",
    body: "Sozial, Komfort, Umwelt und Sicherheit wirken weiter in Risiko und Events. Der Sieg läuft nur über deine Rollenpunkte — die Spurensumme gewinnt nicht."
  },
  {
    id: "zone",
    section: "district",
    scene: "zone",
    dock: true,
    target: "#zone-inspect",
    title: "Feld prüfen",
    body: "Typ, Besitzer, Ertrag. Eigene Felder: Aktionen im Feldmenü. Abriss nur, wenn das Netz zum Kontrollbüro verbunden bleibt. Das Büro selbst bleibt."
  },
  {
    id: "hand",
    section: "actions",
    scene: "build",
    target: "#project-fan",
    title: "Stadtakte",
    body: "Ausschreibungen = drei Briefings (Kauf sofort). Hand = Briefing, Mandat oder Druckstück. Einmal pro Bauphase Akte ziehen."
  },
  {
    id: "trade-btn",
    section: "actions",
    scene: "build",
    target: "#btn-trade",
    title: "Markt",
    body: "Öffnet den Stall-Markt: drei öffentliche Angebote pro Person. Fremde Annahmen sofort, höchstens zwei pro Zug."
  },
  {
    id: "end-btn",
    section: "actions",
    scene: "build",
    target: "#btn-end-round",
    title: "Zug beenden",
    body: "Schließt deinen Zug. In Runde 1 erst nach dem Startcoupon. Danach Übergabe an die nächste Person."
  },
  {
    id: "expand-types",
    section: "build",
    scene: "expand",
    target: "#expand-choices",
    title: "Feldtyp",
    body: "Wohnen (Bandbreite, braucht Rechenzentrum), Solar/Umspannwerk, ein Rechenzentrum (offen oder geschlossen), Parkplatz/Verkehr. Einzeiler auf der Kachel erklärt den Sinn."
  },
  {
    id: "expand-variant",
    section: "build",
    scene: "expand-variant",
    target: "#expand-variants",
    title: "Rechenzentrum",
    body: "Pro Person nur eines. Offen = günstiger, mehr Risiko. Geschlossen = teurer, sicherer. Später kannst du den Modus gegen Kosten wechseln."
  },
  {
    id: "devices",
    section: "build",
    scene: "home",
    target: "#device-list",
    title: "Kontrollbüro: Cloud oder Lokal",
    body: "Drei Pfade am Leitstand (Wohnklima, Sicherheit, Mobilität/Stadt). Stufe 2 braucht Stufe 1. Cloud = Innovation und Daten-Upkeep; Lokal = Verlässlichkeit ohne Upkeep. Alles Gebaute ist öffentlich."
  },
  {
    id: "device-modes",
    section: "build",
    scene: "home-device",
    target: "#device-list",
    title: "Cloud oder lokal",
    body: "Cloud günstiger, zieht Daten und erhöht Karma-Druck. Lokal teurer, läuft bei Netzausfall weiter. Prognose steht auf der Karte."
  },
  {
    id: "trade-modal",
    section: "trade",
    scene: "build",
    target: "#stall-panel",
    fallback: "#btn-trade",
    title: "Stall setzen",
    body: "Eigene Slots: was du gibst und was du willst (Ressourcen oder 1 Parteipunkt). Angebot bleibt liegen, bis jemand annimmt oder du es löschst."
  },
  {
    id: "trade-respond",
    section: "trade",
    scene: "build",
    target: "#stall-board",
    fallback: "#stall-panel",
    title: "Stall annehmen",
    body: "Fremde Angebote antippen — Tausch sofort. Max. zwei Annahmen pro Zug. Danach ist der Slot leer."
  },
  {
    id: "event",
    section: "trade",
    scene: "event",
    target: "#event-choices",
    fallback: "#event-modal .modal-card",
    title: "Ereignis",
    body: "Karte nennt Ursache und Wahl. Effekte treffen Ressourcen, Spuren, Risiko oder Rollenpunkte — immer mit klarem Vorzeichen. Kein reiner Glückssieg."
  },
  {
    id: "role-reveal",
    section: "hotseat",
    scene: "role_reveal",
    target: "#btn-role-reveal-ok",
    fallback: "#role-reveal-modal .modal-card",
    title: "Rollen zeigen",
    body: "Zu Beginn erscheinen alle Figuren und Versprechen gemeinsam. Danach weiß der Tisch, wer worauf spielt."
  },
  {
    id: "handoff",
    section: "hotseat",
    scene: "handoff",
    target: "#btn-handoff-ok",
    fallback: "#handoff-modal .modal-card",
    title: "Zugübergabe",
    body: "Nur „du bist dran“. Kein Verdunkeln von Rolle oder Kasse — das Brett bleibt lesbar."
  },
  {
    id: "public-player",
    section: "hotseat",
    scene: "public",
    target: "#public-player-devices",
    fallback: "#public-player-modal .modal-card",
    title: "Öffentliche Ansicht",
    body: "Fremde Chips: Figur, Ausrichtung, Zonen, Geräte, Rollenfortschritt. So bleibt Kooperation und Konkurrenz nachvollziehbar."
  },
  {
    id: "end-screen",
    section: "hotseat",
    scene: "gameover",
    target: "#btn-restart",
    fallback: "#end-screen .modal-card",
    title: "Spielende",
    body: "Sofortsieg bei 10 Punkten nach voller Runde, sonst die meisten Rollenpunkte am Limit. Neue Partie führt zurück zum Start."
  },
  {
    id: "hud-gear",
    section: "hud",
    scene: "build",
    target: "#app .settings-wrap--hud .js-settings-btn",
    title: "Darstellung im Spiel",
    body: "Dieselbe Wahl wie am Start, ohne die Partie zu verlassen. Hilfe öffnet die Anleitung erneut."
  },
  {
    id: "hud-settings",
    section: "hud",
    scene: "build",
    settings: "hud",
    target: "#app .settings-wrap--hud .settings-panel",
    title: "Nacht und Größe",
    body: "Schalter wirken sofort. Danach Anleitung beenden oder mit Zurück noch einmal schauen."
  }
];
