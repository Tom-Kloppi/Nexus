# NEXUS — Kontext für Abgabedokumentation (Phase 0)

Quellen: Repo-Doku (`README.md`, `docs/DESIGN.md`, `docs/GAME.md`, `docs/CHANGELOG.md`, `docs/AGENT_PLAN.md`, `docs/KONZEPTPAPIER.md`, `docs/ki-nutzungsprotokolle/`), Edumaps-PDF (OCR in `edumaps_ocr.txt`). Keine erfundenen Fakten.

## 1. Projektziel

NEXUS ist ein browserbasiertes Hot-Seat-Brettspiel (ein Gerät, mehrere Personen nacheinander). Thema: Smart City zwischen Komfort und Kontrolle (Smart Home, IoT, Abwägung Cloud vs. lokal). Ziel laut Edumaps: spielbarer Prototyp, der Trade-offs vernetzter Technik erfahrbar macht und zur Diskussion anregt. Zielgruppe: Mitschüler und Interessierte ohne technisches Vorwissen.

Seminarfachprojekt am Herbartgymnasium Oldenburg (README). Portfolio-Titel Edumaps: „Portfolio zur Projektarbeit im 3. HJ: DIGITALES BRETTSPIEL“.

## 2. Team (Edumaps Projektprofil)

1. Tom: Programmierung, Projektmanagement
2. Astrid: Dokumentation, Rechtliches, Spielanleitung, Regeln
3. Jona / Jonathan: Spiel- und Inhaltsentwicklung, Spieltests, Systemkohärenz

Lehrkraft laut Edumaps Beratungsgespräch: Frau Klockgether. [TODO: vollständige Nachnamen und Kurs-/Matrikeldaten]

## 3. Zeitleiste (belegte Daten)

| Datum | Beleg | Inhalt |
| --- | --- | --- |
| 24.08.2026 | Edumaps | Bewertungsbogen aktualisiert |
| 30.08.2026 | Edumaps | Recherche Urheberrecht |
| 01.09.2026 | Edumaps | Spielgestaltung / Projektmanagement-Stand |
| 05.09.2026 | Edumaps | Erster Entwurf Charaktere |
| 15.09.2026 | Edumaps | Planung Beratungsgespräch |
| 20.09.2026 | Edumaps | Anfang Ausarbeitung Spielerklärung (Jonathan) |
| 22.09.2026 | Edumaps / KI-Protokoll | Charaktere Stand; Wahlversprechen-Idee (KI) |
| 29.09.2026 | Edumaps | To-do-Liste; Beratungsgespräch |
| 10.10.2026 | KI-Protokoll | HexaUrbs Look-Referenz |
| 05.11.2026 | Edumaps | Update To-do |
| 10.11.2026 | Edumaps | To-do; Beratungsgespräch; Icon-Erstellung (KI-Doku) |
| 03.11. / 17.11. / 22.–28.11.2026 | Edumaps | Eventkarten, Anleitung, Konzeptpapier mit Bildern |
| 20.–29.11.2026 | CHANGELOG | Viele spielbare Wellen auf `main` (Hot-Seat 2–3, Board, Geräte-Pfade, Probezeit 12/16 u. a.) |

Playtest-Interview (Astrid und Jonathan) nach erstem Prototyp: Edumaps Spalte Recherche (`nexus prototyp interview.pdf`). [TODO: genaues Interview-Datum]

## 4. Spielmechanik (Ist laut DESIGN / GAME, Stand `main`)

1. Spielerzahl: 2–3 Hot-Seat; sechs Charaktere im Pool (Zufallsziehung).
2. Sieg: 10 Punkte der eigenen Metrik (Öko, Verlässlichkeit, Finanz, Innovation, Image/Sozial, Komfort); Tiebreak Karma. Wer das eigene Ziel erfüllt, kommt als Bürgermeisterin in Betracht.
3. Ressourcen: Energie, Geld, Daten (Bandwidth); Start 3/3/3.
4. Probezeit: **12 Wochen** (3 Monate) oder **16 Wochen** (4 Monate). Keine Übungswoche; Wertung ab Runde 1. Einstieg über Overlay-Anleitung.
5. Felder: Hex-Distrikt; Bau-Tabs Strom / Geld / Daten / Sonstiges; Katalog in `nexus/js/data/build-tiles.js`.
6. Geräte am Leitstand/Kontrollbüro: Pfade Wohnklima / Sicherheit / Mobilität·Stadt; Cloud vs. lokal; alle Geräte öffentlich.
7. Karma (−5…+5) beeinflusst Event-Chancen; offener Würfel (Server oder lokal markiert).
8. Weitere Systeme laut CHANGELOG/DESIGN: Stadtakte, Projekte, Nachbarschaftsdruck, Abriss/Ausbau. Ältere GAME-Abschnitte können hinter DESIGN zurückliegen; bei Konflikt gewinnt DESIGN.

Edumaps-Idee nennt Inspirationen (Catan, Monopoly, Spiel des Lebens, Scotland Yard, Ticket to Ride, Mini Metro) und Mehrspieler-Backend. Umgesetzt ist Hot-Seat lokal; FastAPI-Server vor allem für Würfel (`server/app.py`), nicht Online-Multiplayer im Sinne paralleler Clients. [TODO: Soll-Ist zu „WebSockets Mehrspielerbetrieb“ in der Abgabe klar abgrenzen]

## 5. Tech-Stack

1. Frontend: HTML / CSS / JS, Einstieg `nexus/index.html`
2. Regeln: `nexus/js/state.js` (kein DOM/Three); Module u. a. `risk.js`, `mobility.js`, `projects.js`, `arc.js`
3. HUD: `render.js`; Board: `board3d.js` + vendored Three.js / Kenney
4. Würfelserver: Python FastAPI (`server/app.py`); alternativ lokaler HTTP-Server
5. Kein npm-Bundler; Smoke: `node tools/sim.js 0`
6. Branches: `main` = aktueller Stand; `prototype` = Freeze 2.1

## 6. Meilensteine (CHANGELOG / AGENT_PLAN, verkürzt)

1. Freeze `prototype` 2.1
2. Post-Playtest Redesign 3.0 (3 Ressourcen, Cast, WebGL-Board)
3. Visuals/UI 3.1
4. Abgabe-Politur, Hinterzimmer, Kenney City Kit, Hot-Seat 2–3
5. Leitstand-Geräte-Pfade, Stadtakte, Grafik-Presets
6. Einfache Sprache; Übungswoche wieder entfernt → Probezeit 12/16 (CHANGELOG 29.11.)

## 7. KI-Tools (belegt)

1. Cursor (Composer / Agent): ausgefüllte Protokolle unter `docs/ki-nutzungsprotokolle/` (Idee, Look, Risiko-UI, Copy, Regeln, CSS, Doku-Gliederung, Hinterzimmer)
2. Edumaps Spalte Hilfsmittel: Gemini Notebook (Videointro-Test), Icon-Erstellung (Mira Sommer, Jürgen Weiß, Maria Hinterberger u. a.), Trailer-Protokoll, Eventkarten-Hilfsmittel
3. [TODO: genaue Modellversionen und weitere Tools nur mit Beleg ergänzen]

## 8. Entscheidungen mit Begründung (Auswahl)

1. Hot-Seat 2–3 statt 5–6: laut CHANGELOG praktisch unspielbar am einen Gerät.
2. Eine Punktmetrik pro Rolle / Wahlversprechen statt Spurensumme: Playtest und DESIGN (politisches Versprechen statt abstrakter Prozentleiste).
3. Cloud vs. lokal mit Upkeep bzw. höheren Kosten: Lesbarkeit der Trade-offs (Leitstand-Pfade).
4. Regeln nur in `state.js`, HUD/Board ohne Regeln: Wartbarkeit und Agent-Ownership.
5. Einstieg über Overlay-Anleitung (`tutorial.js`), keine eigene Tutorial-Phase und keine unscored Übungswoche.

## 9. Offene Punkte für die Abgabe

1. Bewertungsbogen-PDF (24.08.26) ist in Edumaps nur als Vorschaubild; Kriterien-Text hier nicht lesbar → [TODO: Original-PDF einfügen]
2. Vorlage-PDFs (Projektprofil, Projektmanagement, Beratungsprotokoll, KI-Protokollbogen) liegen nicht im Repo; nur Namen in Edumaps und Markdown-Struktur der KI-Protokolle
3. Unterschriften, Abgabedatum, Kursdaten: nur Tom/Gruppe
4. Quellenverzeichnis: nur Repo-/Edumaps-belegte Quellen; externe Literatur nicht erfinden
5. Diskrepanz Projektformat Edumaps (WebSockets-Mehrspieler) vs. Ist (Hot-Seat + Würfelserver)

Ende Phase-0-Kontext.
