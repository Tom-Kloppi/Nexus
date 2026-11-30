# Projektdokumentation NEXUS

**Seminarfachprojekt · Portfolio 3. HJ · Digitales Brettspiel**  
**Schule:** Herbartgymnasium Oldenburg  
**Stand der Beschreibung:** Branch `main` laut Repo-Vertrag `docs/DESIGN.md` und Wellen in `docs/CHANGELOG.md`  
**Quellenbasis:** Edumaps-Portfolio (OCR `abgabe/_kontext/edumaps_ocr.txt`), Phase-0-Kontext `abgabe/_kontext/kontext.md`, Repo-Doku

Hinweis zur Form: Unbelegte Angaben sind mit `[TODO: …]` markiert. Spiegelstrich-Listen sind vermieden; nummerierte Aufzählungen und Fließtext.

---

## 1. Projektidee und Zielsetzung (Projektprofil)

### 1.1 Stammdaten (Edumaps-Spalte Projektprofil)

1. **Projektname:** NEXUS — Smart City zwischen Komfort und Kontrolle.
2. **Projektmitglieder:** Tom (Programmierung, Projektmanagement); Astrid (Dokumentation, Rechtliches, Spielanleitung, Regeln); Jona / Jonathan (Spiel- und Inhaltsentwicklung, Spieltests, Systemkohärenz). [TODO: vollständige Nachnamen und Kurs-/Matrikeldaten]
3. **Ersteller des Profils in Edumaps:** Tom (`projektprofil 1-9.pdf`).
4. **Lehrkraft (Beratung):** Frau Klockgether.

### 1.2 Idee und Beschreibung

NEXUS ist ein browserbasiertes digitales Brettspiel. Laut Edumaps greift die Idee Mechaniken bekannter Brettspiele (unter anderem Catan, Monopoly, Spiel des Lebens, Scotland Yard, Ticket to Ride, Mini Metro) auf und verbindet sie mit Smart Home, autonomem Fahren und IoT. Spielerinnen und Spieler bauen einen Smart District auf, vernetzen Wohnen und Technik und treffen immer wieder die Abwägung zwischen Komfort, Effizienz, Datenschutz und Sicherheit — besonders bei Cloud- versus lokaler Verarbeitung von Gerätedaten.

Im aktuellen spielbaren Stand (`docs/DESIGN.md`) ist NEXUS ein **Hot-Seat-Spiel**: zwei bis drei Personen spielen nacheinander an **einem Gerät**. Setting-Flavor (Stadt Speeshain, Bürgerinitiative #GGW, Probezeit für Kandidatinnen und Kandidaten) steht in `docs/KONZEPTPAPIER.md` und ersetzt keine Regeln.

### 1.3 Ziel und Zielgruppe

1. **Projektziel (Edumaps):** Entwicklung eines spielbaren Prototyps, der Trade-offs realer Smart-City-Technologien erfahrbar macht und zur Diskussion über gesellschaftliche Implikationen anregt.
2. **Zielgruppe:** Mitschülerinnen und Mitschüler sowie Interessierte ohne technisches Vorwissen.

### 1.4 Projektformat: Soll und Ist

Laut Edumaps-Projektprofil war das Format als Webanwendung mit Frontend HTML/CSS/JS und Backend Python FastAPI/**WebSockets für Mehrspielerbetrieb** sowie Regelheft geplant.

Umgesetzt ist ein lokales Hot-Seat-Frontend (`nexus/index.html`) mit optionalem Würfelserver (`server/app.py`, FastAPI). Parallel laufende Clients über WebSockets für Online-Multiplayer sind bewusst nicht gebaut (`docs/DESIGN.md`, Abschnitt „Was bewusst fehlt“: Online-Multiplayer). [TODO: Soll-Ist zu „WebSockets Mehrspielerbetrieb“ in der Abgabe ggf. noch einmal mit dem Bewertungsbogen abstimmen]

---

## 2. Planung und Zeitleiste / Projektmanagement

### 2.1 Edumaps-Spalte Projektmanagement

In Edumaps dokumentiert die Gruppe Zeitplan, Ziele, Aufgabenverteilung und Anpassungen. Belegte Uploads und Stand-Notizen:

1. **01.09.2026:** `projektmanagement 1-9.pdf` (Tom); parallel Spielgestaltung `spielplanung stand 1.9.26.pdf` (Jonathan) und technisches Konzeptblatt.
2. **29.09.2026:** To-do-Liste (Anleitung, Eventkarten, Charakter-Icons, Designbegründung, Hintergrundgeschichte / ggf. Videoeinspieler).
3. **05.11.2026:** Update der To-do-Liste (Anleitung und Eventkarten weiter in Arbeit; Designbegründung bis 05.11. als Entwurf erledigt, bei neuen Anpassungen fortführen).
4. **10.11.2026:** Aufgeteilte To-dos: Tom (Board-Performance, Besitzfarben, Fahrzeuge, Ressourcenfluss, Karten-/Leisten-UI); Astrid und Jonathan (Anleitung, Eventkarten, Icons, Hintergrundgeschichte; erstes Video nicht den Erwartungen entsprechend).

Vorlagen für Projektmanagement und Projektprofil liegen laut Inventar **nicht** im Git-Repo; sie sind nur in Edumaps referenziert. [TODO: ausgefüllte PDFs `projektmanagement 1-9.pdf` / `Projektmanagement update.pdf` und Bewertungsbogen vom 24.08.2026 als Datei unter `abgabe/` spiegeln]

### 2.2 Belegte Zeitleiste (Auswahl)

| Datum | Beleg | Inhalt |
| --- | --- | --- |
| 24.08.2026 | Edumaps Bewertungsbogen | Bogen aktualisiert (Inhalt im OCR nicht lesbar) |
| 30.08.2026 | Edumaps Recherche | Urheberrecht (`Urheberrecht SF.docx`, Astrid) |
| 01.09.2026 | Edumaps | Spielplanung, Projektmanagement, technisches Konzeptblatt |
| 05.09.2026 | Edumaps | Erster Entwurf Charaktere |
| 15.09.2026 | Edumaps Beratung | Planung Beratungsgespräch (Termin 29.09., Prototyp fertig) |
| 20.09.2026 | Edumaps | Anfang Ausarbeitung Spielerklärung (Jonathan) |
| 22.09.2026 | Edumaps / KI-Protokoll | Charaktere Stand 22.9; Wahlversprechen-Idee (KI) |
| 29.09.2026 | Edumaps | To-do; Beratungsgespräch |
| 10.10.2026 | KI-Protokoll | HexaUrbs Look-Referenz |
| 03.11. / 17.11. / 22.–28.11.2026 | Edumaps Produkterstellung | Eventkarten, Anleitung, Konzeptpapier mit Bildern |
| 05.11. / 10.11.2026 | Edumaps | To-do-Updates; Beratung 10.11.; Icon-Erstellung (KI-Doku) |
| 20.–29.11.2026 | `docs/CHANGELOG.md` | Viele spielbare Wellen auf `main` (Hot-Seat 2–3, Board, Geräte-Pfade, Übungswoche u. a.) |

Playtest-Interview (Astrid und Jonathan) nach dem ersten Prototyp: Edumaps Spalte Recherche (`nexus prototyp interview.pdf`). [TODO: genaues Interview-Datum]

### 2.3 Arbeitsweise im Repo

Regeln und Vertrag liegen in Markdown (`docs/DESIGN.md`); spielbare Wellen werden in `docs/CHANGELOG.md` festgehalten. Agent- und Ownership-Regeln (`AGENTS.md`) trennen Logik, HUD und Board. Das ist Projektmanagement im technischen Sinne: kleine Wellen, klarer Vertrag, nachvollziehbare Geschichte.

---

## 3. Rollen im Team

Die Rollenverteilung entspricht dem Edumaps-Projektprofil:

1. **Tom:** Programmierung und Projektmanagement (Code, Board/UI-Wellen laut To-do 10.11., Repo-Struktur, technisches Konzeptblatt).
2. **Astrid:** Dokumentation, Rechtliches (Urheberrecht-Recherche), Spielanleitung und Regeln (Anleitungs-PDFs, Eventkarten-Entwürfe, Beratungsprotokoll-Upload).
3. **Jona / Jonathan:** Spiel- und Inhaltsentwicklung, Spieltests, Systemkohärenz (Spielplanung, Features/Inspirationen, Konzeptausbau nach Playtest, Trailer, Mitarbeit an Charakteren und Anleitung).

Gemeinsame Schnittstellen sind Charakter-Stand 22.9 (Astrid und Jonathan), Beratungstermine und die Abstimmung von Copy/Regeln mit dem Code-Vertrag.

[TODO: individuelle Stundenanteile oder Selbstreflexion je Person, falls der Bewertungsbogen das verlangt]

---

## 4. Recherchearbeit

Edumaps-Spalte Recherchearbeit verlangt systematische Quellenarbeit, kommentierte Literatur und Qualitätsreflexion. Belegt sind:

### 4.1 Urheberrecht

Am **30.08.2026** wurde eine Recherche zum Urheberrecht hinterlegt (`Urheberrecht SF.docx`, Astrid). Der Inhalt der Datei liegt **nicht** im Git-Repo.

[TODO: Kernaussagen der Urheberrecht-Recherche (genutzte Quellen, Fazit zu Assets/KI/Icons/Musik) hier oder als Anhang aus dem DOCX übernehmen]

### 4.2 Playtest-Interview als empirische Recherche am eigenen Produkt

Laut Edumaps wurde nach einem Playtest des Prototyps ein Interview mit Astrid und Jonathan geführt (`nexus prototyp interview.pdf`, Upload Tom). Die Antworten sind teilweise sinngemäß gekürzt und dienten der Planung des weiteren Spieldesigns. Die inhaltliche Auswertung für das Redesign ist im Repo in `docs/PLAYTEST_AENDERUNGSLISTE.md` verdichtet (historische Stimme zu Freeze 2.1, Branch `prototype`).

### 4.3 Spiel- und Look-Inspirationen

1. Edumaps-Projektidee nennt Brettspiel-Inspirationen (Catan, Monopoly, Spiel des Lebens, Scotland Yard, Ticket to Ride, Mini Metro u. a.). Eine Ausarbeitung „Features und Inspirationen“ liegt in Edumaps als `features und inspo 01.pdf` / `02.pdf` (Jonathan).
2. Im Repo: Look-Referenz HexaUrbs (KI-Protokoll `docs/ki-nutzungsprotokolle/02_hexaurbs-look-referenz.md`, 10.10.2026) — Lernen für Hex-Board und Besitzfarben, ohne das Genre zu kopieren.
3. Vergleichsskizze für die Abgabe: `abgabe/vergleiche/nexus_vs_brettspiele.md` (nur belegte NEXUS-Mechaniken vs. verbreitete Kernideen der Klassiker).

### 4.4 Quellenverzeichnis (nur Belegtes)

1. Edumaps-Portfolio „DIGITALES BRETTSPIEL“ (Druckansicht OCR).
2. `docs/DESIGN.md`, `docs/GAME.md`, `docs/CHANGELOG.md`, `docs/KONZEPTPAPIER.md`, `docs/CAST_22_9.md`, `docs/PLAYTEST_AENDERUNGSLISTE.md`, `README.md`.
3. `docs/concepts/` (Konzept-PDFs, u. a. `Nexus_Konzeptpapier_fertig.pdf`).
4. `docs/ki-nutzungsprotokolle/` (exemplarische KI-Bögen).
5. [TODO: vollständiges kommentiertes Literaturverzeichnis inkl. Urheberrecht-Quellen und externer Fachliteratur — nichts erfinden]

---

## 5. Spielkonzept

Vertrag: `docs/DESIGN.md`. Flavor: `docs/KONZEPTPAPIER.md`. Figuren-Labels: `docs/CAST_22_9.md`. Bei Konflikt gewinnt DESIGN.

### 5.1 Spielerzahl, Setting, Probezeit

1. Hot-Seat **2–3** Personen, ein Gerät; sechs Charaktere im Pool (Zufallsziehung).
2. Flavor-Stadt Speeshain: nach dem Rücktritt von Bürgermeister Günter Grottgrüber (#GGW) beweisen Kandidatinnen und Kandidaten in einer Probezeit, dass sie ihre Ziele umsetzen.
3. Probezeit: **13 Wochen** (1 Übung + 12 Wertung) oder **17 Wochen** (1 Übung + 16 Wertung).
4. **Übungswoche** = Runde 1 mit Coach (`nexus/js/data/coach-beats.js`): echte Züge, kein Siegcheck; Ressourcen und Bauten bleiben. Zusätzlich Overlay-Anleitung (`nexus/js/data/tutorial.js`), keine eigene Tutorial-Phase.

### 5.2 Rollen und Sieg

Sechs Charaktere (Stand 22.9), je eine Punktmetrik, Ziel **10 Siegpunkte** der eigenen Metrik; Tiebreak höheres **Karma**. Wer das eigene Ziel erfüllt, kommt als Bürgermeisterin / Bürgermeister in Betracht.

| Charakter (PDF) | Interne ID | Ausrichtung | Metrik |
| --- | --- | --- | --- |
| Mira Blüte | `climate` | Umwelt | Öko |
| Isabella Roth | `privacy` | Sicherheit | Verlässlichkeit |
| Maria Hinterberger | `investor` | Wirtschaft | Finanz |
| Jürgen Weiß | `visionary` | Zukunft | Innovation |
| Thomas Smurf | `networker` | Sozial | Sozial (`image`) |
| Heinz Kohle | `controller` | Komfort | Komfort |

Rollen, Kassen, Ziele und Fortschritt sind laut aktuellem DESIGN **öffentlich** (Hot-Seat am einen Gerät).

### 5.3 Ressourcen

Genau drei Ressourcen: Energie, Geld, Daten (intern `bandwidth`). Start jeweils 3.

### 5.4 Felder und Bau

Hex-Distrikt: 15 Felder plus Home. Bau-Tabs Strom / Geld / Daten / Sonstiges. Zahlenkatalog: `nexus/js/data/build-tiles.js`. Ausbau eine Stufe; Abriss, wenn das Netz verbunden ist. Beispiele laut DESIGN: Wind/Solar/Atom/Kohle; Fabrik/Unternehmen/Recycling; Wohnen/Serverfarm/E-Taxi/Verwaltung; Park/Lager/Bahnhof.

### 5.5 Geräte am Leitstand (Kontrollbüro)

Neun Geräte, alle **öffentlich**, Cloud oder lokal. Drei Pfade (Stufe n braucht Stufe n−1):

1. Wohnklima: Thermostat → HEMS → Fassade.
2. Sicherheit: Kamera → Schloss → Edge.
3. Mobilität / Stadt: Ladepunkt → Ledger → Labor.

Cloud: günstigerer Einstieg, laufende Datenkosten, höheres Karma-/Event-Risiko. Lokal: teurer, kein Daten-Upkeep, läuft bei Cloud-Ausfall weiter. Daten: `nexus/js/data/devices.js`.

### 5.6 Karma und Würfel

Karma von −5 bis +5 (Start 0) beeinflusst Event-Chancen zu Zugbeginn und den Tiebreak. Offener Würfel: über den FastAPI-Server (`server/app.py`) oder lokal und dann als `local` markiert (`README.md`, `nexus/js/dice.js`).

### 5.7 Weitere Systeme (kurz)

Dauerziele und Aufträge, Stall-Handel (öffentliche Slots), Tile-Übertragung, Handkarten (Limit 7), Stadtakte und Projekte (siehe CHANGELOG-Wellen). Bewusst nicht im Vertrag: Online-Multiplayer, Koalition als Regelkern, Material-Transport, Catch-up.

---

## 6. Technische Umsetzung

### 6.1 Stack

1. Frontend: HTML, CSS, JavaScript; Einstieg `nexus/index.html` (kein npm-Bundler).
2. 3D-Board: vendored Three.js und Kenney-`.glb` unter `nexus/vendor/`.
3. Optionaler Würfelserver: Python FastAPI (`server/app.py`); alternativ `python3 -m http.server` im Ordner `nexus/`.
4. Smoke-Test ohne Browser-UI: `node tools/sim.js 0`.
5. Branches: `main` = aktueller Stand; `prototype` = Freeze 2.1.

### 6.2 Architekturprinzip

`main.js` nimmt Ereignisse entgegen und ruft Regeln auf. Spielregeln leben in `state.js` (kein DOM, kein Three). Darstellung: `render.js` (HUD) und `board3d.js` (Distrikt). Nach JS/CSS-Änderungen wird `?v=` in `nexus/index.html` erhöht.

### 6.3 Wichtige Module (Dateipfade)

| Bereich | Pfad | Aufgabe |
| --- | --- | --- |
| Einstieg / Shell | `nexus/index.html` | Script-Reihenfolge, Cache-Bust |
| Orchestrierung | `nexus/js/main.js` | Events, `commit()` |
| Regeln | `nexus/js/state.js` | Kernlogik |
| Regel-Hilfen | `nexus/js/risk.js`, `mobility.js`, `projects.js`, `arc.js`, `goals.js`, `roles.js` | Risiko/Mobilität/Projekte/Arc/Ziele/Rollenfortschritt ohne DOM |
| HUD | `nexus/js/render.js`, `nexus/js/ui/*.js` | DOM-Oberfläche |
| Board | `nexus/js/board3d.js`, `board-kit.js`, `kenney-buildings.js`, … | WebGL, keine Regeln |
| Daten | `nexus/js/data/build-tiles.js`, `devices.js`, `roles.js`, `events.js`, `coach-beats.js`, `tutorial.js`, … | Konstanten und Copy |
| Würfel | `nexus/js/dice.js`, `server/app.py` | Serverwurf oder lokal markiert |
| Qualität | `nexus/js/quality.js` | Grafik-Presets |

Ownership-Tabelle und Verbote (keine Regeln in HUD/Board) stehen in `AGENTS.md`.

### 6.4 Start laut README

Mit Server: Abhängigkeiten aus `requirements.txt`, dann `uvicorn server.app:app` und Aufruf von `http://127.0.0.1:8765/index.html`. Ohne Server: lokaler HTTP-Server im Ordner `nexus/`; Würfel dann lokal markiert.

---

## 7. Produkterstellung / Meilensteine

Edumaps-Spalte Produkterstellung verlangt wöchentliche Produktstände. Parallel dokumentiert `docs/CHANGELOG.md` die spielbaren Wellen auf `main`.

### 7.1 Inhalts- und Anleitungsstände (Edumaps)

1. Spielplanung und technisches Konzeptblatt (01.09.2026).
2. Charakter-Entwürfe (05.09., Überarbeitung, Stand 22.09. als PDF).
3. Konzeptblatt / UI-Proof und Konzeptausbau nach Playtest (`nexuskonzeptblatt.pdf`, `projektkonzept.pdf`).
4. Eventkarten in mehreren Entwürfen (u. a. 03.11., 17.11.).
5. Spielerklärung / Anleitung / Konzeptpapier mit Bildern (20.09. bis 28.11.2026), Endstand u. a. als `docs/concepts/Nexus_Konzeptpapier_fertig.pdf`.

### 7.2 Code- und Design-Meilensteine (CHANGELOG, verkürzt)

1. **Freeze 2.1** auf Branch `prototype` (fünf Ressourcen, flaches Board; Playtest-Stimme in `PLAYTEST_AENDERUNGSLISTE.md`).
2. **Post-Playtest / 3.0:** WebGL-Stadt, Cast, öffentliche Geräte, Anleitung-Overlay.
3. **3.1 Visuals/UI:** Biom, Nacht, Overlay-HUD, Ressourcen-Feedback.
4. **Overhaul 2 und Folgewellen:** abgeleitetes Risiko bzw. später Karma, Projekte, Mobilität/Verkehr als Gebäude, Stadtbausatz.
5. **Abgabe-Politur (ab ca. 20.11.2026):** eine Punktart pro Rolle, Hot-Seat auf 2–3, Kenney City Kit, Hinterzimmer, Stall/Stadtakte-Wellen, Leitstand-Geräte-Pfade (28.11.), Übungswoche und einfache Sprache (29.11.).

Die genaue Reihenfolge und Begründung jeder Welle steht in `docs/CHANGELOG.md` (neueste Welle zuerst). Agent-Phasenplan: `docs/AGENT_PLAN.md` (Phasen 0–4 als Done markiert).

---

## 8. Testen und Balancing

### 8.1 Playtest und Interview (belegt)

Nach dem Prototyp (Freeze 2.1) fand ein Playtest statt; danach Interview mit Astrid und Jonathan (`nexus prototyp interview.pdf`). Die Änderungsliste fasst die Stimme zusammen. **Zentrale, belegte Beobachtungen** (keine neuen Testergebnisse erfunden):

1. Die Partie fühlte sich wie Wiederholung derselben Aktionen an, nicht wie Arbeit an einem greifbaren Ziel.
2. Erklärungen und ein roter Faden fehlten; ab etwa Runde drei wurde es langweilig; alle bauten Ähnliches.
3. Cloud vs. lokal wirkte wie „immer das Günstigere“.
4. Handel fühlte sich unvollständig an; Ereignisse kamen gefühlt zu oft.
5. Wunsch nach Straffung: drei Ressourcen statt fünf; Wahlversprechen / Spuren müssen **im Spiel** erklärt werden; Koalition wirkte unfair.

Das Redesign (drei Ressourcen, eine Metrik/Versprechen, Coach/Anleitung, Geräte-Pfade, kürzere Hot-Seat-Spielerzahl) antwortet auf diese Punkte laut CHANGELOG und DESIGN.

### 8.2 Technische Checks

1. Smoke: `node tools/sim.js 0` (CHANGELOG / README).
2. Abgabe-nah: `tools/abgabe-smoke.js` (Hilfsskript im Repo).
3. [TODO: protokollierte Balancing-Zahlen aus späteren Partien nach dem Redesign — falls vorhanden aus Edumaps oder Sitzungsnotizen nachtragen; hier keine erfundenen Ergebniswerte]

### 8.3 Offene To-dos aus Playtest-Liste / DESIGN

Beispiele für bewusst zurückgestellte Ideen: voller Online-Mehrspieler, Koalitionsmodus, Material-Transport. Aktueller Vertrag listet unter „Was bewusst fehlt“ unter anderem Online-Multiplayer und Catch-up.

---

## 9. Beratungsgespräche

Edumaps-Spalte Beratungsgespräche (OCR):

### 9.1 Planung (15.09.2026)

Ansetzung des Gesprächs auf den **29.09.**: sinnvoll, weil dann der erste Prototyp fertig sein sollte; Rücksprache mit der Lehrkraft vor der Erweiterung des Spiels.

### 9.2 Ergebnis 29.09.2026

Upload `Beratungsgespräch 29.9.pdf` (Astrid). [TODO: Inhalt des Protokolls (Status quo, Zielvereinbarungen, Schwierigkeiten) aus dem PDF wörtlich/sinngemäß ergänzen — Datei nicht im Git]

### 9.3 Beratungsgespräch 10.11.2026

Laut Edumaps: produktives und ausführliches Gespräch mit **Frau Klockgether**; Fortschritt des Projekts „approved“; die Lehrkraft konnte einen weitreichenden Einblick in das Spiel erhalten. [TODO: ausgefüllter Formbogen / genaue Zielvereinbarungen vom 10.11. nachtragen]

Vorlage Beratungsprotokoll: nur in Edumaps, nicht im Repo (`abgabe/_kontext/vorlagen_inventar.md`).

---

## 10. Probleme und Lösungen

Nur belegte Herausforderungen und die dazu dokumentierten Antworten:

1. **Hot-Seat mit zu vielen Personen:** Sechs Personen an einem Gerät waren praktisch unspielbar → Begrenzung auf 2–3 Spieler, sechs Charaktere bleiben im Pool (CHANGELOG 2026-11-20).
2. **Ziel wirkte wie abstrakte Prozentzahl:** Playtest und KI-Protokoll Wahlversprechen → eine Punktmetrik pro Rolle / politisches Versprechen (DESIGN Sieg; CHANGELOG Abgabe-Politur).
3. **Cloud vs. lokal ohne lesbare Folge:** Playtest „immer das Günstigere“ → Leitstand-Pfade mit Upkeep bzw. höheren Kosten (CHANGELOG 2026-11-28, DESIGN Geräte).
4. **Brett und Einstieg unklar:** flache SVG-Hexes, fehlende Erklärung → WebGL-Board, Anleitung-Overlay, später Übungswoche mit Coach und einfache UI-Sprache.
5. **Performance / Rebuild der Stadt:** Board wurde zu oft neu aufgebaut → inkrementeller Neuaufbau / Structure-Key-Fixes (CHANGELOG Visual Fix / Freeze-Fix; To-do Tom 10.11.).
6. **Partien ohne klares Ende:** Tages- bzw. Wochenlimits und Probezeit im Vertrag (Übung + Wertungswochen).
7. **Soll Online-Mehrspieler vs. Ist Hot-Seat:** bewusst auf lokales Spiel und Würfelserver fokussiert; Online bleibt „fehlt“.
8. **Videoeinspieler:** erstes erstelltes Video entsprach laut To-do 10.11. nicht den Erwartungen → [TODO: finaler Status Trailer/Intro dokumentieren].

---

## 11. Reflexion, Fazit und Ausblick

### 11.1 Was erreicht wurde

Die Gruppe hat aus einer Brettspiel-/Smart-City-Idee einen **spielbaren Browser-Prototypen** gemacht: Hot-Seat 2–3, drei Ressourcen, rollenbezogene Siegpunkte, öffentlicher Leitstand mit Cloud/lokal-Trade-off, Hex-Distrikt in WebGL und eine geführte Übungswoche. Inhaltlich liegen Anleitung und Konzeptpapier vor; technisch gibt es einen nachvollziehbaren Vertrag (`DESIGN.md`) und eine Wellen-Geschichte (`CHANGELOG.md`). Das Projektziel „Trade-offs erfahrbar machen und diskutieren“ ist am Tisch über Gerätepfade, Karma/Events und konkurrierende Metriken angelegt — nicht als Belehrungstext.

### 11.2 Was gelernt wurde (sachlich, belegnah)

1. Weniger parallele Systeme und ein erklärter roter Faden sind wichtiger als Feature-Stapel (Playtest-Interview).
2. Trennung von Regeln und Darstellung (`state.js` vs. `render.js` / `board3d.js`) hält das Projekt wartbar.
3. Dokumentation und Playtest müssen die Programmierung steuern (Interview → Konzeptausbau → Wellen), nicht nur nachliefern.
4. KI-Hilfsmittel beschleunigen Ideen und Copy, ersetzen aber keine Belege und keine Regelentscheidungen (siehe Abschnitt 12).

### 11.3 Ausblick

Mögliche nächste Schritte nur als offene Optionen, nicht als fertige Zusage: Online-Mehrspieler (DESIGN „fehlt“), weitere Balancing-Partien mit protokollierten Ergebnissen, Nachzug fehlender Schulformulare und Urheberrecht-Details. [TODO: gemeinsames Fazit der drei Mitglieder in eigener Stimme, falls verlangt]

---

## 12. Hilfsmittel und KI

Ausführliche Belege und Protokollbögen gehören in den Ordner **`../ki-belege/`** (Abgabe-Spiegel) bzw. liegen exemplarisch im Repo unter `docs/ki-nutzungsprotokolle/` (README: Absprache mit der Lehrkraft, typische Situationen, nicht der gesamte Verlauf 1:1).

### 12.1 Belegte Tools (Kurz)

1. **Cursor (Composer / Agent):** Idee Wahlversprechen, HexaUrbs-Look, Risiko-Anzeige, UI-Copy, Spieldauer, Theme-CSS, Doku-Gliederung, Hinterzimmer-Konzept (`01`–`08` in `docs/ki-nutzungsprotokolle/`).
2. **Edumaps Hilfsmittel-Spalte:** Gemini Notebook (Videointro-Test); Icon-Erstellung (u. a. Mira Sommer, Jürgen Weiß, Maria Hinterberger, 10.11.); Trailer-Protokoll; Eventkarten-Hilfsmittel (`protokollbogen-hilfsmittelnutzung*.pdf`, `ki-nutzung dokumentation.pdf` — Dateien auf Edumaps, nicht im Git).

[TODO: genaue Modellversionen und weitere Tools nur mit Beleg ergänzen; ausgefüllte PDF-Bögen nach `abgabe/ki-belege/` kopieren]

### 12.2 Haltung

KI diente als Struktur- und Formulierungshilfe sowie für visuelle Entwürfe. Spielregeln, Playtest-Auswertung und die Entscheidung Hot-Seat statt Online-Multiplayer bleiben Gruppenleistung und Vertragstext.

---

## Anhang A — Edumaps-Spalten (roter Faden)

Zuordnung dieser Dokumentation zu den Edumaps-Pfaden:

1. Projektprofil → Abschnitt 1
2. Recherchearbeit → Abschnitt 4
3. Produkterstellung → Abschnitte 5 und 7
4. Projektmanagement → Abschnitt 2
5. Beratungsgespräche → Abschnitt 9
6. Dokumentation der Hilfsmittel → Abschnitt 12 und `../ki-belege/`
7. Hinweise und Material / Bewertungsbogen → [TODO: Blankos und Bogen-PDF unter `abgabe/` ablegen]

## Anhang B — Offene Nachzüge (Sammelstelle)

1. Bewertungsbogen-Text (24.08.2026) lesbar einfügen.
2. Urheberrecht-Recherche inhaltlich ausziehen.
3. Beratungsprotokolle 29.09. und 10.11. inhaltlich ausziehen.
4. Interview-Datum und ggf. Transkript-Auszüge.
5. Kursdaten, Abgabedatum, Unterschriften.
6. KI-PDF-Bögen nach `ki-belege/` spiegeln.
7. Soll-Ist WebSockets vs. Hot-Seat formal abhaken.
