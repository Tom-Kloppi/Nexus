# Checkliste zur Abgabe / Bewertungsableitung

**Kennzeichnung:** Kriterien **abgeleitet** aus den Edumaps-Spaltenanforderungen (Druckansicht Portfolio „DIGITALES BRETTSPIEL“), den Vorlagenhinweisen sowie README-/Portfolio-Logik.  
**Original-Bewertungsbogen (aktualisiert 24.08.26)** ist im Repo nicht lesbar (nur Vorschaubild in Edumaps) → **„abgeleitet, Original-Bogen fehlt“**.  
[TODO: Original-Bewertungsbogen-PDF einfügen und diese Tabelle damit abgleichen]

Spalten der Edumaps-Map (Anforderungen wörtlich/sinngemäß aus OCR):

1. Projektprofil  
2. Recherchearbeit  
3. Produkterstellung  
4. Projektmanagement  
5. Beratungsgespräche  
6. Dokumentation der Hilfsmittel  
7. Hinweise und Material (Vorlagen/Regeln)  
8. Bewertungsbogen  

---

## Tabelle: Kriterium | wo erfüllt | Lücken

| Nr. | Kriterium (abgeleitet) | Wo erfüllt (Pfad) | Lücken |
| --- | --- | --- | --- |
| 1 | Projektname, Mitglieder, Idee, Ziel, Format, Zielgruppe dokumentiert | `abgabe/abgabe/projektprofil.md`; Edumaps `projektprofil 1-9.pdf` | Original-Vorlage-PDF fehlt im Repo; Nachnamen [TODO] |
| 2 | Portfolio-Titel / schulischer Rahmen erkennbar | `abgabe/abgabe/deckblatt.md`; `README.md` (Herbartgymnasium) | Kurs, Abgabedatum, Unterschriften [TODO] |
| 3 | Rechercheschritte systematisch dokumentiert | Edumaps Spalte Recherche; Verweis `quellen_literaturverzeichnis.md` | `Urheberrecht SF.docx` nicht im Repo; kommentiertes LV unvollständig |
| 4 | Quellen vollständig erfasst und kommentiert / bewertet | `abgabe/abgabe/quellen_literaturverzeichnis.md` | Externe Literatur nur mit Beleg; [TODO: zu ergänzen] |
| 5 | Playtest / Interview nach Prototyp ausgewertet | Edumaps `nexus prototyp interview.pdf`; Kontext `abgabe/_kontext/kontext.md` | Interview-PDF + genaues Datum [TODO] |
| 6 | Produktentwicklung mindestens wöchentlich / in Versionen belegt | Edumaps Produkterstellung (Konzept, Charaktere, Eventkarten, Anleitung); Repo `docs/CHANGELOG.md`, `docs/concepts/` | Viele Edumaps-PDFs nicht gespiegelt |
| 7 | Spielbares Endprodukt / Prototyp vorhanden | `nexus/index.html`, `nexus/js/`, `server/app.py` | Demo-Umgebung / Abgabe-Medium [TODO: Tom] |
| 8 | Regel-/Konzeptheft bzw. Spielerklärung | `docs/KONZEPTPAPIER.md`, `docs/concepts/Nexus_Konzeptpapier_fertig.pdf` | Druckfassung für Mappe [TODO] |
| 9 | Zeitplan aufgestellt und angepasst | `abgabe/abgabe/projektplanung.md`; Edumaps To-dos 29.09. / 05.11. / 10.11. | Vorlage-PDF + `projektmanagement 1-9.pdf` nachziehen |
| 10 | Ziele und Meilensteine festgelegt | `projektplanung.md`; `docs/CHANGELOG.md`; `docs/AGENT_PLAN.md` | Zieldaten aus Original-PM-PDF [TODO] |
| 11 | Aufgabenverteilung Wer / Bis wann | `projektplanung.md` (Rollen + To-dos Tom / Astrid & Jonathan) | Fristen je To-do oft ohne „bis wann“ in Edumaps-Boxen |
| 12 | Planabweichungen begründet | `projektplanung.md` (Hot-Seat, Metrik, Soll/Ist Mehrspieler) | Weitere Abweichungen aus PM-Update [TODO] |
| 13 | Beratungen vorbereitet und Ergebnisse dokumentiert | `abgabe/abgabe/beratungsprotokoll.md`; Edumaps 15.09. / 29.09. / 10.11. | Formularfelder 29.09. und ggf. 10.11. aus PDF [TODO] |
| 14 | Vereinbarungen Was / Wer / Bis wann | Vorlage-Struktur in `beratungsprotokoll.md` | Inhalt aus PDFs [TODO] |
| 15 | KI-/Hilfsmittelnutzung dokumentiert (Prompt, Ergebnis, Bewertung, Eigenanteil) | `abgabe/ki-belege/nutzungserklaerung.md`; Edumaps Hilfsmittel-Spalte | Blanko-PDF und Edumaps-Originale ggf. noch beilegen [TODO] |
| 16 | Edumaps-Portfolio-Regeln beachtet (neue Boxen, Datum+Name, keine Pfade löschen) | Prozess auf Edumaps (nicht im Repo prüfbar) | [TODO: Tom/Astrid prüfen, ob Map vollständig signiert] |
| 17 | Vorlagen genutzt bzw. Änderungen nachgezogen | Markdown-Nachbauten unter `abgabe/abgabe/`; Inventar `_kontext/vorlagen_inventar.md` | Alle fünf Blankos + Bewertungsbogen als Datei fehlen |
| 18 | Teamrollen und Beiträge erkennbar | `projektprofil.md`; KI-/Anlagenverteilung; `AGENTS.md` (Code-Ownership) | Individuelle Beitragsreflexion ausformulieren [TODO] |
| 19 | Thema Smart City / Trade-offs im Produkt erfahrbar | Spiel (`nexus/`), DESIGN/GAME; Vergleiche `abgabe/vergleiche/` | Präsentationsnachweis mündlich [TODO] |
| 20 | Präsentation vorbereitet | `abgabe/abgabe/praesentationsgliederung.md` | Redeanteile, Minuten, Medien [TODO] |
| 21 | Selbstständigkeit / Eigenleistung erklärt | `selbststaendigkeitserklaerung.md` + `ki-belege/nutzungserklaerung.md` | Schulvorlage unklar; Unterschriften [TODO] |
| 22 | Anlagen vollständig und nachvollziehbar | `abgabe/abgabe/anlagenverzeichnis.md` | Edumaps-Originale E1–E10 spiegeln |
| 23 | Soll-Ist Technik (WebSockets vs. Hot-Seat) transparent | `projektprofil.md`, `projektplanung.md`, `kontext.md` | Formulierung für Lehrkraft finalisieren [TODO] |
| 24 | Bewertungsbogen-Kriterien 1:1 erfüllt | — | **Original-Bogen fehlt** → Abgleich nach PDF-Import zwingend |

---

## Kurzstatus (Arbeitsstand Markdown-Abgabe)

| Dokument | Status |
| --- | --- |
| `deckblatt.md` | Entwurf; Unterschrift/Kurs/Datum offen |
| `inhaltsverzeichnis.md` | Entwurf; Seitenzahlen offen |
| `projektprofil.md` | Inhalt aus Edumaps übernommen |
| `projektplanung.md` | Zeitleiste + To-dos aus Kontext/OCR |
| `beratungsprotokoll.md` | Rahmendaten; PDF-Felder offen |
| `selbststaendigkeitserklaerung.md` | Platzhalter ohne Repo-Vorlage |
| `quellen_literaturverzeichnis.md` | nur belegte Quellen |
| `anlagenverzeichnis.md` | Repo + Edumaps-Nachzugsliste |
| `praesentationsgliederung.md` | Gliederung vorhanden |
| `checkliste.md` | abgeleitet, Original-Bogen fehlt |

## Offene Punkte (nur Gruppe / Tom)

1. [TODO: Bewertungsbogen-PDF 24.08.26 einfügen und Checkliste korrigieren]  
2. [TODO: alle Edumaps-Vorlagen- und Form-PDFs unter `abgabe/` ablegen]  
3. [TODO: Unterschriften, Abgabedatum, Kurs, Nachnamen]  
4. [TODO: Selbstständigkeitserklärung – schulische Pflichtvorlage klären]  
5. [TODO: Quellen aus Urheberrechts-Recherche und Vendor-Lizenzen ergänzen]
