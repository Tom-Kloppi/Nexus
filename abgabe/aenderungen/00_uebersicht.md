# Änderungen festhalten — Übersicht

Dieser Ordner zeigt **wann** sich NEXUS geändert hat und **was** sich an wichtigen Spielelementen konkret verändert hat. Sprache: möglichst einfach. Belege: Edumaps-Portfolio, `docs/CHANGELOG.md`, `docs/PLAYTEST_AENDERUNGSLISTE.md`, `docs/DESIGN.md`.

## Dateien

| Datei | Inhalt |
| --- | --- |
| `timeline.md` | Nur GitHub/Git: alle Commits nach Tag + PR-Merges (aus `git log --all`) |
| `_git_log_raw.txt` | Rohdaten der Commits (Hash, Zeit, Autor, Message) |
| `_build_git_timeline.py` | Skript zum Neuaufbauen von `timeline.md` |
| `element_sieg_wahlversprechen.md` | Beispiel: Sieg und Wahlversprechen |
| `element_ressourcen.md` | Beispiel: Ressourcen (fünf → drei) |
| `element_cloud_lokal_geraete.md` | Beispiel: Cloud vs. lokal / Leitstand-Geräte |
| `element_brett_grafik.md` | Beispiel: Brett und Stadt-Grafik |
| `element_spielerzahl_erklaerung.md` | Beispiel: Spielerzahl und Erklärung am Tisch |
| `element_ereignisse_risiko.md` | Beispiel: Ereignisse und Risiko/Karma |

## Wie man das in der Abgabe nutzt

1. Zuerst `timeline.md` lesen (Überblick über den Verlauf).
2. Dann die Element-Dateien als Nachweis: Problem → Änderung → warum → wo nachlesen.
3. Technische Details und alle Wellen weiter in `docs/CHANGELOG.md`.

## Wer hat was schwerpunktmäßig gemacht?

Laut Edumaps-Projektprofil:

1. Tom: Programmierung und Projektmanagement (viele CHANGELOG-Wellen am Code)
2. Astrid: Dokumentation, Rechtliches, Anleitung, Regeln, Eventkarten
3. Jona / Jonathan: Spielinhalt, Tests, Systemkohärenz, Konzept-/Spielerklärung

Einzelne To-dos sind in Edumaps und in `abgabe/abgabe/projektplanung.md` festgehalten. [TODO: falls die Lehrkraft pro Person stundenweise Beiträge will, hier ergänzen]
