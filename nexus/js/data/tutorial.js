window.Nexus = window.Nexus || {};

/* Schritttexte der Anleitung. Ablauf und Spotlight: main.js / render.js.
   Lore: Speeshain / #GGW — docs/KONZEPTPAPIER.md (kein Regelvertrag). */
Nexus.TUTORIAL_SECTIONS = [
  { id: "story", title: "Geschichte" },
  { id: "setup", title: "Start" },
  { id: "hud", title: "Oberfläche" },
  { id: "district", title: "Stadt & Ziele" },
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
    body: "Bürgermeister Günter Grottgrüber regierte lange. Die Initiative #GünterGehWeg (#GGW) brachte ihn zum Rücktritt. Ihr zeigt in euren Stadtteilen, dass ihr euer Ziel wirklich umsetzt."
  },
  {
    id: "story-coop",
    section: "story",
    scene: "setup",
    target: "#setup-screen .setup-lede",
    title: "Zusammenarbeiten",
    body: "Ihr habt unterschiedliche Ziele, müsst aber trotzdem zusammenarbeiten. Am Tisch seht ihr, wer welche Figur hat und grob welches Ziel — nicht den genauen Plan."
  },
  {
    id: "story-win",
    section: "story",
    scene: "setup",
    target: "#setup-length",
    title: "Übung und Auswertung",
    body: "Jede Runde ist eine Woche. Woche 1 ist Übung und zählt nicht. Danach 12 oder 16 Wertungswochen. Wer zuerst 10 eigene Punkte hat, gewinnt. Bei Gleichstand entscheidet das Karma."
  },
  {
    id: "setup-welcome",
    section: "setup",
    scene: "setup",
    target: "#setup-title",
    title: "Willkommen",
    body: "Hier wählt ihr, wie viele mitspielen und wie lang das Spiel dauert. Danach werden die Rollen gemischt."
  },
  {
    id: "setup-count",
    section: "setup",
    scene: "setup",
    target: "#setup-player-count",
    title: "Personen am Tisch",
    body: "Zwei oder drei Personen am selben Gerät. Aus sechs Charakteren werden so viele gezogen, wie Personen mitspielen."
  },
  {
    id: "setup-length",
    section: "setup",
    scene: "setup",
    target: "#setup-length",
    title: "Spieldauer",
    body: "3 Monate = Übung + 12 Wochen. 4 Monate = Übung + 16 Wochen. Nur deine eigenen Punkte führen zum Sieg."
  },
  {
    id: "setup-table",
    section: "setup",
    scene: "setup",
    target: "#setup-screen .setup-lede",
    title: "Rollen und Ziele",
    body: "Nach dem Start werden die Figuren gezeigt. Alle sehen die Ziele. Die genaue Strategie bleibt offen."
  },
  {
    id: "setup-gear",
    section: "setup",
    scene: "setup",
    target: "#setup-screen .js-settings-btn",
    title: "Darstellung",
    body: "Zahnrad: Nachtmodus, UI-Größe, Grafik und Boden. Die Einstellungen bleiben auf diesem Gerät."
  },
  {
    id: "setup-theme",
    section: "setup",
    scene: "setup",
    settings: "setup",
    target: "#setup-screen .settings-panel--lean",
    title: "Licht und Größe",
    body: "Nacht ändert Farben und Stadtlicht. Die UI-Größe skaliert Schriften und Knöpfe. Die Regeln bleiben gleich."
  },
  {
    id: "setup-start",
    section: "setup",
    scene: "setup",
    target: "#btn-start-game",
    title: "Spiel starten",
    body: "Startet mit eurer Auswahl. Die Spielerklärung zeigt nur einen Übungsdistrikt. Beenden schließt ihn wieder."
  },
  {
    id: "hud-round",
    section: "hud",
    scene: "build",
    target: ".brand",
    title: "Verbleibende Wochen",
    body: "Oben links siehst du die Übungswoche oder wie viele Wochen noch bleiben. Am Ende wird ausgewertet, falls niemand vorher 10 Punkte hat."
  },
  {
    id: "hud-turn",
    section: "hud",
    scene: "build",
    target: "#turn-row",
    title: "Wer dran ist",
    body: "Jeder Chip zeigt Farbe und Figur. Wer aktiv ist, ist hervorgehoben. Fremde Chips zeigen öffentliche Infos und den Punktestand."
  },
  {
    id: "hud-wallet",
    section: "hud",
    scene: "build",
    target: ".wallet",
    title: "Ressourcen",
    body: "Energie, Geld und Daten. Die große Zahl ist dein Vorrat. Die kleine Zahl mit Plus ist der erwartete Ertrag zu Zugbeginn."
  },
  {
    id: "hud-risk",
    section: "hud",
    scene: "build",
    target: ".risk-pill",
    title: "Karma",
    body: "Karma geht von −5 bis +5. Es beeinflusst Ereignisse und entscheidet bei Gleichstand. Ablehnen von Angeboten kann Karma kosten."
  },
  {
    id: "hud-goal",
    section: "hud",
    scene: "build",
    target: "#goal-pill",
    title: "Deine Punkte",
    body: "Hier siehst du deinen Stand in deiner Kategorie (Öko, Sozial, …). Andere Kategorien zählen für dich nicht."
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
    title: "Die Stadt",
    body: "Hex-Felder. Straßen liegen auf den Kanten. Rechts ziehen dreht die Ansicht, links schiebt, Rad zoomt."
  },
  {
    id: "map-controls",
    section: "district",
    scene: "build",
    target: ".map-controls",
    title: "Zoom",
    body: "Plus, Minus und der Kreis setzen die Kamera zurück, damit Randfelder wieder sichtbar sind."
  },
  {
    id: "coach",
    section: "district",
    scene: "build",
    target: "#table-hint",
    title: "Tipp-Zeile",
    body: "In der Übungswoche erklärt diese Zeile Schritt für Schritt, was du tun kannst. Später kommen kurze Tipps, wenn du eine Weile nichts tippst."
  },
  {
    id: "home-tile",
    section: "district",
    scene: "build",
    target: "#district-canvas",
    fallback: "#map-viewport",
    title: "Dein Startfeld",
    body: "Dein Startfeld liefert jede Runde etwas von allen drei Ressourcen. Antippen öffnet die Geräte."
  },
  {
    id: "expand-tile",
    section: "district",
    scene: "build",
    target: "#district-canvas",
    fallback: "#map-viewport",
    title: "Nachbarfeld",
    body: "Leere Felder neben deinem Netz kannst du bebauen. Das erste Feld ist oft kostenlos. Danach zahlst du Ressourcen."
  },
  {
    id: "legend",
    section: "district",
    scene: "build",
    dock: true,
    legend: true,
    target: "#board-legend",
    title: "Was die Farben bedeuten",
    body: "Wohnen, Strom, Daten, Verkehr und mehr. Der farbige Rand zeigt, wem ein Feld gehört."
  },
  {
    id: "goals",
    section: "district",
    scene: "build",
    dock: true,
    target: "#goal-panel",
    title: "Dein Ziel",
    body: "Figur, Punkteart und Stand. Punkte kommen von Bau, Karten, Ereignissen und Handel. Bürgermeister wird, wer 10 eigene Punkte hat — oder am Ende die meisten."
  },
  {
    id: "tracks",
    section: "district",
    scene: "build",
    dock: true,
    target: "#goal-panel",
    title: "Nur deine Kategorie zählt",
    body: "Stadtwerte können Events beeinflussen. Gewonnen wird aber nur mit deinen eigenen Punkten."
  },
  {
    id: "zone",
    section: "district",
    scene: "zone",
    dock: true,
    target: "#zone-inspect",
    title: "Feld prüfen",
    body: "Typ, Besitzer und Ertrag. Eigene Felder kannst du ausbauen oder abräumen, solange der Weg zum Startfeld bleibt."
  },
  {
    id: "hand",
    section: "actions",
    scene: "build",
    target: "#project-fan",
    title: "Karten",
    body: "Hier liegen offene Angebote und deine Handkarten. Einmal pro Zug kannst du eine neue Akte ziehen."
  },
  {
    id: "trade-btn",
    section: "actions",
    scene: "build",
    target: "#btn-trade",
    title: "Markt",
    body: "Drei öffentliche Angebote pro Person. Andere können sie sofort annehmen — höchstens zwei Mal pro Zug."
  },
  {
    id: "end-btn",
    section: "actions",
    scene: "build",
    target: "#btn-end-round",
    title: "Zug beenden",
    body: "Beendet deinen Zug. In der Übungswoche erst nach dem kostenlosen Nachbarfeld. Danach geht das Gerät weiter."
  },
  {
    id: "expand-types",
    section: "build",
    scene: "expand",
    target: "#expand-choices",
    title: "Feldtyp",
    body: "Strom, Geld, Daten oder Sonstiges. Grüne Einträge passen zu deinem Ziel. Kurze Texte auf den Kacheln erklären den Nutzen."
  },
  {
    id: "expand-variant",
    section: "build",
    scene: "expand-variant",
    target: "#expand-variants",
    title: "Varianten",
    body: "Manche Felder haben Varianten (zum Beispiel Wind oder Solar). Wähle, was zu deinem Ziel und deinen Ressourcen passt."
  },
  {
    id: "devices",
    section: "build",
    scene: "home",
    target: "#device-list",
    title: "Geräte am Startfeld",
    body: "Drei Pfade: Wohnklima, Sicherheit, Mobilität. Die nächste Stufe braucht die vorherige. Cloud ist günstiger, kostet laufend Daten. Lokal ist teurer und robuster. Alles Gebaute ist öffentlich."
  },
  {
    id: "device-modes",
    section: "build",
    scene: "home-device",
    target: "#device-list",
    title: "Cloud oder lokal",
    body: "Cloud: günstiger Einstieg, laufende Datenkosten. Lokal: teurer, keine laufenden Datenkosten, läuft bei Netzproblemen weiter."
  },
  {
    id: "trade-modal",
    section: "trade",
    scene: "build",
    target: "#stall-panel",
    fallback: "#btn-trade",
    title: "Markt-Angebot setzen",
    body: "Trage ein, was du gibst und was du willst (Ressourcen oder 1 eigener Punkt). Das Angebot bleibt, bis jemand annimmt oder du es löschst."
  },
  {
    id: "trade-respond",
    section: "trade",
    scene: "build",
    target: "#stall-board",
    fallback: "#stall-panel",
    title: "Markt annehmen",
    body: "Fremde Angebote antippen — der Tausch passiert sofort. Maximal zwei Annahmen pro Zug."
  },
  {
    id: "event",
    section: "trade",
    scene: "event",
    target: "#event-choices",
    fallback: "#event-modal .modal-card",
    title: "Ereignis",
    body: "Die Karte sagt, was passiert. Die Buttons zeigen die Folgen. Es geht um Ressourcen, Punkte oder Karma — nicht um reines Glück."
  },
  {
    id: "role-reveal",
    section: "hotseat",
    scene: "role_reveal",
    target: "#btn-role-reveal-ok",
    fallback: "#role-reveal-modal .modal-card",
    title: "Figuren zeigen",
    body: "Zu Beginn liegen alle Figuren und Ziele offen. Danach startet die Übungswoche."
  },
  {
    id: "handoff",
    section: "hotseat",
    scene: "handoff",
    target: "#btn-handoff-ok",
    fallback: "#handoff-modal .modal-card",
    title: "Zugübergabe",
    body: "Nur „Ich bin dran“. Rolle und Kasse bleiben sichtbar — das Brett bleibt lesbar."
  },
  {
    id: "public-player",
    section: "hotseat",
    scene: "public",
    target: "#public-player-devices",
    fallback: "#public-player-modal .modal-card",
    title: "Andere ansehen",
    body: "Fremde Chips zeigen Figur, Zielstand, Felder und Geräte. So bleibt klar, womit die anderen arbeiten."
  },
  {
    id: "end-screen",
    section: "hotseat",
    scene: "gameover",
    target: "#btn-restart",
    fallback: "#end-screen .modal-card",
    title: "Spielende",
    body: "Sofortsieg bei 10 eigenen Punkten nach einer vollen Wertungswoche. Sonst gewinnt, wer am Limit die meisten eigenen Punkte hat. Danach könnt ihr neu starten."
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
