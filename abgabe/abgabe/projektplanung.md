# Projektmanagement / Projektplanung

**[TODO: Original-Vorlage-PDF einfügen]**  
Edumaps-Vorlage: „Vorlage: Projektmanagement“.  
Ausgefüllte Stände laut Edumaps: `projektmanagement 1-9.pdf` (Tom), `Projektmanagement update.pdf` (Astrid).  
Feldstruktur der Vorlage (aus Vorschaubild Spalte Hinweise und Material, lesbar soweit möglich):

| Feld / Spalte | Bedeutung |
| --- | --- |
| Projektgruppe | Mitglieder |
| Meilenstein | Zielpunkt |
| Einzelschritte | Teilaufgaben |
| Verantwortlich | Wer |
| Zieldatum | Bis wann |
| To-dos (weitere Tabelle) | Aufgabe, Verantwortlich, Frist, Status |

Spaltenanforderung Edumaps (Projektmanagement): Zeitplan; Projektziele und Meilensteine; Aufgabenverteilung (Wer / Bis wann); Dokumentation und Begründung von Planabweichungen und -anpassungen.

---

## Projektgruppe

| Mitglied | Schwerpunkt |
| --- | --- |
| Tom | Programmierung, Projektmanagement |
| Astrid | Dokumentation, Rechtliches, Anleitung, Regeln |
| Jona / Jonathan | Inhalt, Spieltests, Systemkohärenz |

## Projektziele (Kurz)

1. Spielbarer Prototyp (browserbasiertes Brettspiel)  
2. Trade-offs Smart City erfahrbar machen und Diskussion anregen  
3. Dokumentation / Portfolio gemäß Edumaps-Spalten  

## Zeitleiste (belegte Daten)

| Datum | Meilenstein / Ereignis | Beleg |
| --- | --- | --- |
| 24.08.2026 | Bewertungsbogen aktualisiert | Edumaps Bewertungsbogen |
| 30.08.2026 | Recherche Urheberrecht | Edumaps Recherche (`Urheberrecht SF.docx`) |
| 01.09.2026 | Spielgestaltung / Projektmanagement-Stand | `spielplanung stand 1.9.26.pdf`, `projektmanagement 1-9.pdf`, `technisches konzeptblatt 1-9.pdf` |
| 05.09.2026 | Erster Entwurf Charaktere | `Charaktere SF Spiel.docx` |
| 15.09.2026 | Planung Beratungsgespräch (Termin 29.09.) | Edumaps Beratungsgespräche |
| 20.09.2026 | Anfang Ausarbeitung Spielerklärung | Jonathan; `nexus projekt.pdf` |
| 22.09.2026 | Charaktere Stand; Wahlversprechen-Idee (KI) | `charaktere stand 22.9.pdf`; KI-Protokoll |
| 29.09.2026 | To-do-Liste; Beratungsgespräch | Edumaps; `Beratungsgespräch 29.9.pdf` |
| 10.10.2026 | HexaUrbs Look-Referenz (KI) | `docs/ki-nutzungsprotokolle/02_hexaurbs-look-referenz.md` |
| 03.11.2026 | Eventkarten zweiter Entwurf | Edumaps Produkterstellung |
| 05.11.2026 | Update To-do-Liste | Edumaps Projektmanagement |
| 10.11.2026 | To-do; Beratung; Icon-Erstellung (KI-Doku) | Edumaps |
| 17.11.2026 | Eventkarten 3. Entwurf; Fortsetzung Anleitung | Edumaps |
| 22.–28.11.2026 | Anleitung / Konzeptpapier mit Bildern | Edumaps; `docs/concepts/Nexus_Konzeptpapier_fertig.pdf` |
| 20.–29.11.2026 | Viele spielbare Wellen auf `main` | `docs/CHANGELOG.md` |

[TODO: exakte Zieldaten aus `projektmanagement 1-9.pdf` / Update-PDF übertragen]

## Meilensteine (Repo / CHANGELOG, verkürzt)

| Meilenstein | Einzelschritte (kurz) | Verantwortlich (Schwerpunkt) | Status |
| --- | --- | --- | --- |
| Freeze `prototype` 2.1 | Spielbarer Stand einfrieren | Tom (Code) | erreicht |
| Post-Playtest Redesign 3.0 | 3 Ressourcen, Cast, WebGL-Board | Team | erreicht |
| Visuals / UI 3.1 | HUD/Board lesbar | Tom + Team | erreicht |
| Abgabe-Politur | Hot-Seat 2–3, Kenney, Hinterzimmer u. a. | Team | weitgehend erreicht |
| Leitstand-Geräte / Stadtakte | Cloud vs. lokal, Pfade | Tom | weitgehend erreicht |
| Probezeit 12/16 + einfache Sprache | Übungswoche entfernt; Wertung ab Runde 1 | Team | Stand DESIGN / CHANGELOG |

## To-dos aus Edumaps (Stand-Dokumentation)

### To-do-Liste 29.09.

1. Anleitung weiterschreiben  
2. Eventkarten designen bzw. weiter festlegen, welche es geben soll  
3. Visuelles Design der Charaktere (Icons Spielrand / Rollenverteilung)  
4. Begründung der Designideen und Inspirationen/Übernahmen  
5. Kompakte Hintergrundgeschichte (ggf. kurzer Videoeinspieler)  

### Update To-do (05.11.)

1. Anleitung weiterschreiben (in Arbeit)  
2. Eventkarten weiter ausgearbeitet (Astrid)  
3. Charakter-Icons weiterhin offen  
4. Begründung Designideen: Entwurf bis 05.11. erledigt; bei Anpassungen ggf. weiterführen  
5. Hintergrundgeschichte / Videoeinspieler weiterhin offen  

### To-do Stand 10.11.

**Tom (Technik / UI):**

1. Bau-Highlight in Pastellton der Spielerfarbe; unbebaute Felder Graustufen  
2. Performance: Board nicht bei jeder Menü-Interaktion neu bauen  
3. Fahrzeuge: mehr Autos, bessere Modelle, Spawnen/Parken, Scheinwerfer  
4. Mehr 3D-Modelle auf den Feldern  
5. Ressourcenfluss: Pausen und Partikel nach Dialogen  
6. Würfel übersichtlicher; Karten wie Handkarten; obere Leiste / Zielanzeige / Charakter-Icons  
7. Ereigniskarten mit weniger Text und mehr Lerneffekt  

**Astrid & Jonathan:**

1. Anleitung weiterschreiben (in Arbeit)  
2. Eventkarten positiv designen (Zufallsglück/-pech)  
3. Visuelles Design Charaktere / Icons  
4. Hintergrundgeschichte / Video (erstes Video entsprach nicht den Erwartungen)  
5. Begründung Designideen: Entwurf erledigt, Feinschliff bei Bedarf  

[TODO: aktuellen Erledigt-Status je Punkt von Tom/Astrid/Jonathan nachtragen]

## Planabweichungen / Anpassungen (belegt)

1. **Hot-Seat 2–3 statt 5–6:** laut CHANGELOG praktisch unspielbar am einen Gerät.  
2. **Eine Punktmetrik pro Rolle / Wahlversprechen** statt Spurensumme: Playtest und DESIGN.  
3. **Format-Soll Edumaps (WebSockets-Mehrspieler) vs. Ist (Hot-Seat + Würfelserver):** klar abgrenzen.  
4. Playtest-Interview nach erstem Prototyp → weiteres Spieldesign. [TODO: genaues Interview-Datum]

[TODO: weitere Abweichungen aus Projektmanagement-PDFs ergänzen]
