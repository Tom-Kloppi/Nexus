# Soll (Edumaps / Projektformat) vs. Ist (Umsetzung `main`)

Quelle Soll: `abgabe/_kontext/kontext.md` (Edumaps-Timeline, Inspirationsliste, WebSockets-Hinweis). Quelle Ist: `docs/DESIGN.md`, `docs/CHANGELOG.md`, `server/app.py`, `README.md`. Edumaps-PDFs und `edumaps_ocr.txt` liegen nicht im Repo; Detailzitate als „zu prüfen“ in Edumaps.

## Projektrahmen

| Thema | Soll / geplant (Edumaps-Kontext) | Ist (Repo, Stand Kontext Nov 2026) |
| --- | --- | --- |
| Produkt | Digitales Brettspiel, spielbarer Prototyp zur Diskussion Smart City | Browser-Spiel `nexus/index.html`, spielbare Wellen auf `main` |
| Zielgruppe | Mitschüler, wenig Technik-Vorwissen | Overlay-Anleitung, einfache Sprache (DESIGN); Probezeit 12/16 Wochen |
| Team-Rollen | Tom (Code/PM), Astrid (Doku/Recht/Anleitung), Jonathan/Jona (Inhalt/Tests) | Entspricht Kontext; Abgabeunterlagen teils noch TODO |
| Inspirationen | Catan, Monopoly, Spiel des Lebens, Scotland Yard, Ticket to Ride, Mini Metro u. a. | Mechanisch: Ressourcen+Bau+Handel; thematisch IoT statt reiner Klassiker-Kopie |

## Multiplayer und Infrastruktur

| Thema | Soll / geplant | Ist |
| --- | --- | --- |
| Mehrspielerbetrieb | Edumaps-Idee: Backend mit WebSockets für Mehrspieler (Kontext, nicht im Repo zitiert) | **Hot-Seat** 2–3 an **einem** Gerät; kein synchroner Mehrclient-Spielstand |
| Server | Technisches Konzept / Würfelserver (Edumaps-PDFs auf Plattform) | FastAPI `server/app.py`: statische Dateien + `/api/roll` + WebSocket nur für Würfelanfragen |
| Parallel spielende Clients | zu prüfen in `technisches konzeptblatt 1-9.pdf` | Nicht umgesetzt; WebSocket ≠ Spiel-Sync |
| Spielerzahl | zu prüfen (frühe README nannte 2–6) | DESIGN: 2–3 (Hot-Seat-Entscheidung laut CHANGELOG) |

## Spielinhalt

| Thema | Soll / geplant (aus Kontext & Konzeptspur) | Ist (DESIGN) |
| --- | --- | --- |
| Thema | Smart Home, IoT, Cloud vs. lokal, Stadt | Setting Speeshain, Leitstand-Geräte, Karma |
| Sieg | Politisches Ziel / Bürgermeister (Konzeptpapier-Flavor) | 10 Punkte **eigene** Metrik; Bürgermeister nur bei erfülltem Ziel |
| Ressourcen | Vereinfachung auf wenige Typen (Redesign 3.0) | 3: Energie, Geld, Daten |
| Dauer | Monats-/Wochen-Metapher in UI | 12 oder 16 Wochen Probezeit (Wertung ab Runde 1) |
| Board | Digitales Brett, später WebGL (Edumaps/Changelog) | `board3d.js`, Kenney-Assets, vendored Three.js |
| Events & Karten | Eventkarten-Dokumente auf Edumaps (Astrid) | Karma-Events, Handkarten-Limit 7, Daten in `state.js` / `data/` |

## Projektmanagement & Dokumentation

| Thema | Soll (Edumaps) | Ist (Repo) |
| --- | --- | --- |
| Vorlagen | Projektprofil, PM, Beratungsprotokoll, KI-Bogen, Bewertungsbogen | Markdown-KI-Protokolle; Blankos nicht im Git (`abgabe/_kontext/vorlagen_inventar.md`) |
| Abgabe-Portfolio | Edumaps „DIGITALES BRETTSPIEL“ | Ordner `abgabe/` wird befüllt (diese Phase) |
| KI-Nutzung | Ausgefüllte Hilfsmittelbögen | `docs/ki-nutzungsprotokolle/*.md` + Cursor-Arbeit |

## Bewusste Abweichungen (kurz begründet, laut Repo)

1. Hot-Seat statt Echtzeit-Mehrspieler: praktikabler am einen Schulgerät; CHANGELOG vermerkt 5–6 am Tisch als unspielbar.
2. Würfelserver statt vollem Online-Spiel-Backend: gleiche Codebasis liefert UI; Zufall serverseitig absicherbar (`secrets`).
3. Scope 2–3 Spieler: Fokus auf kohärente Rundenlänge und UI.
4. Entfernung älterer Mechaniken (proprietärer Standard, verdeckte Versprechen-Varianten): DESIGN als Vertrag nach Playtest.

## Kurzauswertung

Das **Ist** erfüllt das Edumaps-Kernziel „spielbarer digitaler Prototyp mit Diskussionsstoff“; es **erfüllt nicht** ohne Weiteres ein mögliches Soll „gleichzeitige Mehrspieler über WebSockets“. Für die Seminarfach-Abgabe empfiehlt sich ein ehrlicher Abschnitt „Zielkorridor angepasst“ mit Verweis auf Playtest und Hot-Seat-Begründung.

Offen: wörtliche Passage zu WebSockets aus technischem Konzeptblatt; Interview-Datum Playtest (`nexus prototyp interview.pdf`).