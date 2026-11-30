# Nutzungserklärung zu Hilfsmitteln und Eigenleistung

**Projekt:** NEXUS – Smart City zwischen Komfort und Kontrolle  
**Schule:** Herbartgymnasium Oldenburg  
**Team:** Tom (Programmierung, Projektmanagement), Astrid (Dokumentation, Rechtliches, Anleitung, Regeln), Jona / Jonathan (Spiel- und Inhaltsentwicklung, Tests, Systemkohärenz)  
**Bezug:** Edumaps-Spalte „Dokumentation der Hilfsmittel“ und Vorlage „Protokoll zur Nutzung von KI-Tools / Hilfsmittelnutzung“; mit der Lehrkraft abgesprochen, dass statt vieler Einzelbögen **eine zusammenhängende Erklärung** der Workflows und der Eigenleistung genügt (Mustervorlage-Charakter). Original-Blanko-PDF: [TODO: `protokollbogen-hilfsmittelnutzung.pdf` beilegen].

Diese Erklärung orientiert sich an den Feldern der Protokollbögen (Nutzungsanlass, Tool, Beschreibung, Begründung, Prompting/Ergebnis, Reflexion) und am Erwartungshorizont der Portfolio-Spalte: Einsatz dokumentieren, Ergebnisse einordnen, Eigenanteil kenntlich machen.

---

## 1. Was die Lehrkraft / der Bewertungsrahmen erwartet (unsere Lesart)

Laut Edumaps (Spalte Hilfsmittel) soll der Einsatz von Hilfsmitteln dokumentiert werden, vor allem KI: gesetzte Prompts, Antworten und eine kurze Bewertung/Einordnung. Upload typischerweise als ausgefüllter Formbogen.

Daraus leiten wir für die Abgabe ab:

1. Transparent machen, **wo** KI (und andere Hilfsmittel) im Workflow vorkommt.
2. Zeigen, dass Ergebnisse **kritisch geprüft**, verändert oder verworfen werden.
3. Klar trennen: **Eigenleistung der Gruppe** vs. Vorschläge der KI.
4. Keine Behauptung, die KI habe Regeln, Designvertrag oder Portfolio „fertig“ geschrieben.

Der Original-Bewertungsbogen (24.08.26) liegt uns im Repo nur als Vorschaubild vor. Sobald das PDF da ist, gleichen wir diese Erklärung 1:1 ab. [TODO: Bewertungsbogen-PDF]

---

## 2. Gesamterklärung (Kernsatz)

Wir haben NEXUS **selbstständig als Gruppe** entwickelt und dokumentiert. KI und andere Hilfsmittel waren **Werkzeuge** (Ideen, Formulierungen, Code-Assistent, Bild-/Video-Skizzen), keine Ersatzautoren. Entscheidungen über Regeln, Spielgefühl, Text, Grafik und was ins Portfolio kommt, treffen Tom, Astrid und Jonathan. Stellen mit fremdem Material oder KI-Entwürfen sind in dieser Erklärung und in den Quellenangaben gekennzeichnet.

---

## 3. Unsere Workflows (ohne und mit KI)

### 3.1 Inhalt und Regeln (Schwerpunkt Astrid / Jonathan, Abgleich Tom)

1. Playtest und Interview → Änderungswünsche sammeln (`docs/PLAYTEST_AENDERUNGSLISTE.md`, Edumaps).
2. Konzeptblatt / Konzeptpapier / Eventkarten / Anleitung in Word/PDF (Edumaps Produkterstellung).
3. Verdichtung zum **Vertrag** in `docs/DESIGN.md` und Ist-Beschreibung in `docs/GAME.md` (Gruppe, vor allem Tom für Code-Konsistenz).
4. KI nur punktuell: Formulierungsvarianten, Gliederungsideen, Rohtexte für Karten. Endredaktion immer menschlich.

### 3.2 Programmierung und Spielstand (Schwerpunkt Tom)

1. Architektur-Hard Constraints: Regeln nur in `state.js`, HUD in `render.js`, Board in `board3d.js` (siehe `AGENTS.md`).
2. Arbeit in kleinen Wellen: Feature → Smoke/Handtest → Eintrag `docs/CHANGELOG.md` → Commit/Push.
3. Cursor (Composer / Agent) als Coding-Assistent im Repo: Vorschläge für Diffs, Refactors, UI-Copy; Tom prüft im Browser, verwirft Halluzinationen, hält DESIGN ein.
4. Würfelserver optional (`server/app.py`); Hot-Seat bleibt das Spielprinzip (kein Online-Multiplayer trotz früherer Edumaps-Formulierung).

### 3.3 Grafik und Präsentation

1. Look-Referenzen (u. a. HexaUrbs) bewusst: lernen ja, Gameplay nicht kopieren.
2. Board: vendored Three.js + Kenney; Performance und Lesbarkeit iterativ.
3. Charakter-Icons / Trailer / Videointro: KI-Bild bzw. Gemini Notebook laut Edumaps; Auswahl und Design-Verantwortung Astrid/Jonathan, Dokumentation Astrid.

### 3.4 Dokumentation und Portfolio

1. Edumaps-Boxen mit Datum und Name (Portfolio-Pflicht).
2. Repo-Ordner `abgabe/` bündelt Abgabetexte; inhaltliche Wahrheit aus DESIGN/CHANGELOG/Edumaps, nicht aus KI-Fantasie.
3. KI half bei Gliederungsvorschlägen; Ausformulierung und Belege bleiben Gruppenarbeit.

---

## 4. Genutzte Hilfsmittel (Überblick)

| Hilfsmittel | Wofür typisch | Wer schwerpunktmäßig |
| --- | --- | --- |
| Cursor (Composer / Agent) | Ideen, Regel-/UI-Diskussion, Code-Diffs, deutsche Kurztexte, Doku-Gerüste | Tom (Code/UI); Gruppe bei Ideen |
| Gemini Notebook | Test Videointro / Eignung (Edumaps) | Jonathan / Astrid (Doku) |
| KI-Bildgenerierung | Charakter-Icons (u. a. Mira, Jürgen, Maria laut Edumaps 10.11.) | Erstellung Jonathan, Design Astrid/Jonathan, Doku Astrid |
| Trailer-Workflow | Kurzclip / Storyboard (Edumaps Trailer-Bogen) | Jonathan |
| Steam / Referenzen | HexaUrbs Look-Check | Tom / Gruppe |
| Klassische Tools | Editor, Browser, GitHub, Word/PDF, Edumaps | alle |
| Three.js / Kenney (vendored) | 3D-Board-Assets (Lizenz/Quellenverzeichnis) | Tom |

Genauere Modellversionen: [TODO: aus Edumaps-PDF-Bögen nachtragen].

---

## 5. Was Eigenleistung ist (Erwartungshorizont „selbstständig“)

### 5.1 Zählt als unsere Eigenleistung

1. Spielidee, Zielkonflikt Komfort vs. Kontrolle, Hot-Seat-Entscheidung.
2. Regelvertrag und Balancing-Entscheidungen (`DESIGN.md`, Katalogzahlen, Probezeit **12/16 Wochen ohne Übungswoche**).
3. Architektur und wartbarer Code unter den Ownership-Regeln.
4. Playtests, To-dos, Beratungsgespräche, Planabweichungen (Edumaps Projektmanagement).
5. Konzeptpapier, Anleitung, Eventkarten-Endfassungen, Charaktertexte.
6. Auswahl, was von KI-Vorschlägen **übernommen, umgeschrieben oder verworfen** wird.
7. Schriftliche Einordnung in Portfolio und Abgabeordner.

### 5.2 Zählt nicht als „KI hat das Projekt gemacht“

1. Einzelne Prompt-Antworten ohne Prüfung.
2. Generierte Texte, die gegen DESIGN oder Playtest-Befunde verstoßen (werden verworfen).
3. Code-Vorschläge, die DOM in `state.js` mischen oder Online-Multiplayer „heimlich“ einbauen.
4. Icons/Trailer ohne manuelle Auswahl und Gestaltung durch die Gruppe.

### 5.3 Rollen klar halten

1. Tom verantwortet lauffähigen Stand und technische Wahrheit gegenüber DESIGN.
2. Astrid verantwortet Dokumentation, Rechtliches, Anleitungsqualität.
3. Jonathan verantwortet Inhalt, Tests, Kohärenz der Spielsysteme und viel Produkterstellungs-Copy.
4. Gemeinsam: Beratungstermine, Meilensteine, was „fertig für Abgabe“ heißt.

---

## 6. Typische Nutzungsfälle (gebündelt statt 12 Einzelbögen)

Die folgenden Blöcke entsprechen inhaltlich den früheren Muster-Bögen und der Edumaps-Hilfsmittel-Spalte. Struktur je Block wie im Protokollbogen: Anlass → Tool → Kurzbeschreibung → Beispiel-Prompt → Ergebnis & Prüfung → Eigenleistung.

### 6.1 Idee und Regeln (Cursor)

1. **Anlässe:** Wahlversprechen statt Prozent-Leiste; Probezeit/Tage→Wochen; Hinterzimmer-Deal; Risiko am Tisch lesbar.
2. **Beispiel-Prompt (Wahlversprechen, sinngemäß):** „Hot-Seat Smart-City-Brettspiel. Playtest: Ziel wirkt wie System-Prozent. Schlage 5 kurze Erklärvarianten (1–2 Sätze) vor, ohne neue Regel-Systeme.“
3. **Ergebnis / Prüfung:** Varianten als Diskussionsstarter; Gruppe wählt und verdichtet in DESIGN (eine Metrik, Ziel 10). Probezeit iteriert bis **12/16 ohne Übungswoche**.
4. **Eigenleistung:** Entscheidung und Vertragstext Gruppe; KI liefert Kontraste, nicht den Vertrag.

### 6.2 UI-Copy und kleines CSS (Cursor)

1. **Anlässe:** deutsche Toasts/Feldmenü; Theme-Tokens Tag/Nacht.
2. **Prüfung:** Lesbarkeit für Anfänger (DESIGN „Sprache“); Browser-Sichtprüfung; Copy kürzen oder verwerfen.
3. **Eigenleistung:** Endformulierung und visuelle Feinjustierung Tom/Gruppe.

### 6.3 Look und Board (Cursor + Referenzen)

1. **Anlass:** HexaUrbs: was übernehmen, was nicht.
2. **Prüfung:** Hard Constraints (Kantenstraßen, Ownership-Farben, keine Extra-GLTF-Bibliothek).
3. **Eigenleistung:** Prioritätenliste und Umsetzung in `board3d.js` / Kenney-Wellen.

### 6.4 Dokumentation (Cursor)

1. **Anlass:** Gliederung Abgabe-Doku / Meilensteine.
2. **Prüfung:** „keine erfundenen Features“; Inhalte aus CHANGELOG/Edumaps selbst schreiben.
3. **Eigenleistung:** Wahrheitsgehalt und Formulierung der Portfolio-Texte.

### 6.5 Eventkarten, Icons, Trailer, Videointro (Edumaps-Hilfsmittel)

1. **Anlässe:** Eventkarten-Texte; Icons Mira/Jürgen/Maria (10.11.); Trailer; Gemini-Videointro-Test.
2. **Tools:** laut Edumaps u. a. Protokollbögen, Gemini Notebook, Bild-KI, Trailer-Bogen.
3. **Prüfung:** Regelkonformität, Ton, Brauchbarkeit für Konzeptpapier/Präsentation; viele Varianten verworfen.
4. **Eigenleistung:** Astrid Dokumentation; Jonathan Erstellung; Design Astrid/Jonathan. Original-Prompts/Daten: [TODO: aus Edumaps-PDFs].

---

## 7. Prompting-Prinzipien (unsere Praxis)

1. Eng begrenzen (Anzahl Varianten, Satzlänge, „keine neuen Systeme“).
2. Kontext mitgeben (Hot-Seat, DESIGN-Constraints, Playtest-Kritik).
3. Ergebnis immer gegen Spielstand und Gruppenentscheid spiegeln.
4. Bei Code: Ownership und Smoke/Handtest vor Merge.
5. Bei Unsicherheit Platzhalter `[TODO]` statt erfundener Fakten (auch in der Abgabe-Doku).

---

## 8. Reflexion (Gesamt)

1. **Qualität:** KI beschleunigt Ideen und Tipparbeit; ohne kritische Prüfung entstehen falsche Regeln oder kitschige Texte.
2. **Eignung:** hoch für Brainstorming, Copy-Skizzen, Assistenz im Editor; niedrig als alleinige Quelle für Vertrag, Balancing oder Portfolio-Aussagen.
3. **Transparenz:** Diese Erklärung ersetzt die Vielzahl kleiner Einzelbögen, deckt aber dieselben Kategorien ab (Anlass, Tool, Prompt, Ergebnis, Bewertung, Eigenanteil).
4. **Ohne KI** wären Whiteboard, Pair-Programming und manuelles Moodboard möglich gewesen; das Projekt wäre langsamer, nicht „unmöglich“ gewesen. Die Richtung kommt aus Playtest und Gruppenarbeit.

---

## 9. Bezug Selbstständigkeitserklärung

Die unterschriebene Selbstständigkeitserklärung (`abgabe/abgabe/selbststaendigkeitserklaerung.md`) verweist auf diese Nutzungserklärung. Hilfsmittel sind hier und in Edumaps angegeben; Eigenleistung ist Abschnitt 5.

---

## 10. Offene Nachzüge

1. [TODO: Original-Protokollbogen-PDF und ausgefüllte Edumaps-KI-PDFs beilegen]
2. [TODO: genaue Tool-Versionen und Original-Prompts Icons/Trailer/Gemini]
3. [TODO: Abgleich mit Bewertungsbogen-Text, sobald PDF lesbar]
4. [TODO: Unterschriften / Datum auf Selbstständigkeitserklärung]

Ende der Nutzungserklärung.
