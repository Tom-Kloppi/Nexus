# Timeline — Was ist wann passiert? (einfache Sprache)

Quellen: Edumaps-Druckansicht (OCR), Repo-`CHANGELOG.md`, KI-Protokolle, Playtest-Liste. Unklare Daten sind als `[TODO]` markiert.

---

## August 2026 — Start und Rahmen

| Wann | Was (einfach) | Wer / Beleg |
| --- | --- | --- |
| 24.08.2026 | Der Bewertungsbogen für das Seminarfach wird aktualisiert. | Edumaps |
| 30.08.2026 | Recherche zum Urheberrecht beginnt (Dokument). | Astrid/Team; Edumaps |

## September 2026 — Idee, Planung, erster Prototyp-Pfad

| Wann | Was (einfach) | Wer / Beleg |
| --- | --- | --- |
| 01.09.2026 | Spielplanung und Projektmanagement-Stand; technisches Konzeptblatt. | Tom; Edumaps PDFs |
| 05.09.2026 | Erster Entwurf der Charaktere. | Team; Edumaps |
| Mitte Sept. | Erster spielbarer Prototyp-Pfad (später Freeze 2.1 auf Branch `prototype`). | Tom (Code); CHANGELOG 2.1 |
| 15.09.2026 | Beratungsgespräch für den 29.09. geplant (Prototyp soll dann stehen). | Edumaps |
| 20.09.2026 | Jonathan beginnt die Spielerklärung auszuarbeiten. | Jonathan; Edumaps |
| 22.09.2026 | Charakter-Stand 22.9; Idee „Sieg als Wahlversprechen“ (auch mit KI diskutiert). | Astrid/Jonathan/Tom; CAST / KI-Protokoll |
| ca. Sept. | Playtest des Prototyps; danach Interview mit Astrid und Jonathan. | Edumaps `nexus prototyp interview.pdf`; [TODO: genaues Datum] |
| 29.09.2026 | To-do-Liste; Beratungsgespräch; Rückmeldung vor der großen Erweiterung. | Team + Frau Klockgether |

**In einfachen Worten:** Zuerst Konzept und Charaktere, dann ein lauffähiger Prototyp, dann spielen und ehrlich aufschreiben, was nervt.

## Oktober 2026 — Umbau nach dem Playtest (große Welle)

| Wann | Was (einfach) | Wer / Beleg |
| --- | --- | --- |
| Sept./Okt. | Version 3.0: Stadt als 3D-Brett (WebGL), mehr Charaktere am Tisch, Anleitung als Overlay. | Tom (Board/Code); CHANGELOG 3.0 |
| Okt. | Version 3.1: Stadt und Oberfläche lesbarer (Tag/Nacht, Besitzfarben, HUD). | Tom; CHANGELOG 3.1 |
| 10.10.2026 | Look-Check gegen HexaUrbs (was übernehmen wir, was nicht). | KI-Protokoll + Team |
| Okt./Nov. | Overhaul 2: Risiko mit Ursache, Projektmarkt, Mobilität, vollere Stadt. | Tom; CHANGELOG / DESIGN_DECISIONS |

**In einfachen Worten:** Aus dem flachen Prototyp wird eine echte Stadt auf dem Bildschirm, und die Regeln werden nach dem Playtest neu geschnitten.

## November 2026 — Inhalt, Anleitung, Feinschliff für die Abgabe

| Wann | Was (einfach) | Wer / Beleg |
| --- | --- | --- |
| 03.11.2026 | Eventkarten zweiter Entwurf. | Astrid; Edumaps |
| 05.11.2026 | To-do-Liste aktualisiert (Anleitung, Icons, Geschichte …). | Edumaps |
| 10.11.2026 | Weiteres Beratungsgespräch; Charakter-Icons mit KI dokumentiert; lange To-do-Liste für Board/UI. | Team + Frau Klockgether; Edumaps |
| 16.–20.11.2026 | UI- und Abgabe-Politur: Punkte lesbar, Feedback, Hinterzimmer-Deals, Board-Performance. | Tom; CHANGELOG |
| 17.–28.11.2026 | Eventkarten fertigstellen; Anleitung und Konzeptpapier mit Bildern. | Astrid, Jonathan; Edumaps |
| 20.11.2026 | Hot-Seat fest auf 2–3 Personen (6 Charaktere bleiben im Pool). | CHANGELOG |
| 21.11.2026 | Stadtakte statt flacher Karten-Boosts; Verkehr Richtung Garage/E-Taxi. | CHANGELOG |
| 24.11.2026 | Grafik nur noch drei Presets (Niedrig / Mittel / Hoch). | CHANGELOG |
| 28.11.2026 | Leitstand: Geräte in klaren Pfaden; Cloud und lokal mit spürbaren Folgen. | CHANGELOG / DESIGN |
| 29.11.2026 | Einfache Sprache; Übungswoche kurz da und wieder weg → Probezeit **12/16** Wochen. | CHANGELOG / DESIGN |
| Ende Nov. | Seminar-Abgabeordner `abgabe/` im Repo angelegt (Dokumentation). | Tom; PR #11 |

**In einfachen Worten:** Parallel schreiben Astrid und Jonathan Anleitung und Karten, während Tom das Spiel am Gerät stabil und verständlich macht.

## Kurzfassung in fünf Sätzen

1. August/September: Rahmen, Planung, Charaktere, erster Prototyp.
2. Nach dem Playtest: ehrliche Liste „was fehlt“ und neues Konzept.
3. September/Oktober: Redesign 3.0/3.1 und größeres Regel-Update.
4. November: Eventkarten, Anleitung, Board-Politur, Cloud/lokal, Probezeit 12/16.
5. Ende November: Abgabedokumentation gebündelt unter `abgabe/`.

## Was absichtlich nicht (oder anders) gebaut wurde

1. Online-Mehrspieler mit parallelen Clients: in DESIGN unter „Was bewusst fehlt“; Ist-Zustand ist Hot-Seat an einem Gerät plus optionaler Würfelserver.
2. Viele Extra-Systeme aus frühen Ideen (z. B. Koalition): bewusst weggelassen, weil der Playtest weniger Systeme und mehr Erklärung wollte.

Siehe auch: `vergleiche/soll_vs_ist.md`.
