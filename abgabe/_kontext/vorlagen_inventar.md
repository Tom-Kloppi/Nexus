# Vorlagen-Inventar (Phase 0)

Suche im Git-Repo `/agent/repos/nexus` nach Vorlagen, Blankos, Bewertungsbögen, Formularen, `*vorlage*`, `*Bewertung*`, `*Beleg*`, `*Abgabe*`, `*Planung*`, `*.docx`, `*.odt`, `*.pdf` sowie verwandten Protokoll-/Hilfsmittel-Dateien. Zusätzlich: Dateinamen und Vorlagenkarten aus der Edumaps-Druckansicht `edumaps_e21e.pdf` (nicht im Repo gespeichert).

## Ergebnis kurz

Im Git-Repo liegen **keine** leeren Schul-Blankos (kein Bewertungsbogen-PDF, keine Selbstständigkeitserklärung, kein Deckblatt, keine Projektprofil-/Beratungs-/Projektmanagement-Vorlage als Datei). Vorhanden sind Konzept-PDFs, ausgefüllte KI-Protokoll-*Texte*, Abgabe-Screenshots und Abgabe-Hilfsskripte. Die eigentlichen Edumaps-Vorlagen und viele ausgefüllte Form-PDFs sind nur über Edumaps referenziert.

## A. Dateien im Git-Repo (vorlagen- oder abgabenah)

| Nr | Pfad | Typ / Zweck |
| --- | --- | --- |
| 1 | `docs/ki-nutzungsprotokolle/00_README.md` | Hinweis: ausgefüllte Protokolle nach Vorlage `protokollbogen-hilfsmittelnutzung.pdf` (Vorlage selbst fehlt im Repo). |
| 2 | `docs/ki-nutzungsprotokolle/01_wahlversprechen-idee.md` bis `08_hinterzimmer-deal-konzept.md` | Ausgefüllte KI-Nutzungsprotokolle (Markdown-Nachbau der Formularstruktur); Belege für Cursor-Nutzung, nicht Blanko. |
| 3 | `docs/concepts/nexuskonzeptblatt.pdf` | Produkt-/Konzeptblatt (UI-Proof, Playtest-Vorbereitung); kein Blanko. |
| 4 | `docs/concepts/projektkonzept.pdf` | Konzeptausbau nach Playtest; kein Blanko. |
| 5 | `docs/concepts/Nexus_Konzeptpapier_fertig.pdf` | Fertige Spielerklärung / Konzeptpapier (Flavor/Copy); kein Blanko. |
| 6 | `docs/screenshots/abgabe-board/` (+ `abgabe-board.zip`, `README.md`) | Screenshot-Satz für Abgabe-Visuals des Boards; kein Formular. |
| 7 | `tools/abgabe-smoke.js` | Smoke-/QA-Skript mit Abgabe-Bezug; keine Vorlage. |
| 8 | `tools/_patch_index_abgabe.py` | Hilfsskript Index/Abgabe; keine Vorlage. |

## B. Edumaps-Vorlagen (Blankos, nur in der Druckansicht, nicht im Git)

Laut Edumaps-Spalte „Hinweise und Material“ (Seite 13) und „Bewertungsbogen“ (Seite 14):

| Nr | Bezeichnung in Edumaps | Zweck | Status im Repo |
| --- | --- | --- | --- |
| 1 | Vorlage Projektprofil | Stammdaten Projekt / Team / Idee | Nicht vorhanden |
| 2 | Vorlage Beratungsprotokoll | Dokumentation von Beratungsgesprächen | Nicht vorhanden |
| 3 | Vorlage Protokoll zur Hilfsmittelnutzung (KI) | Pflichtprotokoll KI/Hilfsmittel | Nicht vorhanden (`protokollbogen-hilfsmittelnutzung.pdf` nur namentlich in README/Edumaps) |
| 4 | Vorlage Projektmanagement | Zeitplan / Ziele / Aufgaben | Nicht vorhanden |
| 5 | Bewertungsbogen (aktualisiert 24.08.26) | Bewertung der Projektarbeit | Nicht vorhanden |

## C. Edumaps: ausgefüllte Formulare und produktdokumente (nicht im Git)

Nur zur Spurensuche für spätere Phasen; Dateien liegen laut Portfolio auf Edumaps, nicht unter `nexus/`:

1. `projektprofil 1-9.pdf` (Tom)
2. `Urheberrecht SF.docx` (Astrid)
3. `nexus prototyp interview.pdf` (Tom)
4. `spielplanung stand 1.9.26.pdf` (Jonathan)
5. `Charaktere SF Spiel.docx` (Astrid, mehrere Stände)
6. `technisches konzeptblatt 1-9.pdf` (Tom)
7. `charaktere stand 22.9.pdf` (Astrid und Jonathan)
8. `Eventkarten SF Spiel.docx` / `Eventkarten sf Spiel 2.pdf` / `eventkarten_sf_spiel.pdf` (Astrid)
9. `features und inspo 01.pdf` / `02.pdf` (Jonathan)
10. Diverse Anleitungs-/Konzept-PDFs und DOCX (Astrid/Jonathan), u. a. Vorstufen zu `Nexus_Konzeptpapier_fertig.pdf`
11. `projektmanagement 1-9.pdf` (Tom), `Projektmanagement update.pdf` (Astrid)
12. `Beratungsgespräch 29.9.pdf` (Astrid)
13. Ausgefüllte Hilfsmittelbögen: `protokollbogen-hilfsmittelnutzung.pdf`, `protokollbogen-hilfsmittelnutzungjonathan01.pdf`, `protokollbogen-hilfsmittelnutzung_Trailer.pdf`, `ki-nutzung dokumentation.pdf`, Anhänge Screenshot/Video

## D. Explizit nicht gefunden (Repo-Suche)

1. Selbstständigkeitserklärung (Blanko oder ausgefüllt)
2. Deckblatt
3. Bewertungsbogen als Datei
4. Beliebige `*.docx` / `*.odt` im Git-Tree
5. Dateien mit Namen `*vorlage*`, `*blanko*`, `*Bewertungsbogen*`, `*Deckblatt*`, `*Selbstständig*`

## E. Empfohlene Nachzüge für Folgephasen

1. Die fünf Edumaps-Blankos (Abschnitt B) und den aktuellen Bewertungsbogen als Dateien unter `abgabe/` ablegen.
2. Ausgefüllte KI-PDF-Bögen und Beratungsprotokolle aus Edumaps spiegeln oder mit den Markdown-Exemplaren in `docs/ki-nutzungsprotokolle/` abgleichen.
3. [TODO: klären, ob Schule zusätzliche Formulare (Selbstständigkeit, Deckblatt) außerhalb Edumaps verlangt.]
