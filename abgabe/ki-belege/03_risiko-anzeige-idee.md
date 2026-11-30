# Protokollbogen – Nutzung von KI-Hilfsmitteln

| Feld | Eintrag |
| --- | --- |
| **Nutzungsanlass** | Idee: Risiko am Tisch lesbar machen (weniger Spuren) |
| **KI-Tool (ggf. Version)** | Cursor (Composer) |
| **Datum / Uhrzeit** | 02.11.2026, ca. 14:05 |

## Beschreibung der Nutzung

1. Problem: Intern viele Risikofaktoren; am Tisch wirkt eine Mehr-Spuren-Leiste überladen. Playtest und UI-Rework forderten Ursache und Schwelle statt reiner Zähler.
2. Ziel: Vorschlag, wie man „Stadtdruck“ mit einer Zahl plus einer Ursache (z. B. Cyber/Netz) erklärt, Schwelle 8.
3. Geplante Verwendung: Designentscheidung und spätere HUD-Copy. Die Logik bleibt in `risk.js`; die UI wird vereinfacht. Später im Redesign: Events ab Risiko 8, Ursache sichtbar.

## Begründung für die Wahl des KI-Tools

1. Schnelles Abwägen „was sieht der Spieler“ vs. „was rechnet die Engine“.
2. Gut für kurze Pro/Contra-Listen ohne neuen Mechanik-Screen.

## Prompting- / Ergebnisprotokoll

**Prompt (sinngemäß):**  
„Risiko soll Event ab 8 auslösen. Intern mehrere Faktoren. Am Tisch keine vier Leisten. Schlage 2–3 UI-Modelle vor (eine Zahl + Ursache). Keine neuen Regeln erfinden.“

**Ergebnis (kurz):**  
Varianten: (A) eine Zahl + Top-Ursache Cyber|Netz; (B) Ampel + Kurztext; (C) nur Toast bei ≥8. Empfehlung A mit Ursache auf der Eventkarte wiederholen.

## Reflexion der Nutzung und des Ergebnisses

1. Qualität: brauchbar; Gruppe und DESIGN nahmen Variante A (eine Zahl + Ursache, Schwelle 8).
2. Eignung: Klärung der Darstellung, nicht der Formel.
3. Prompting: „keine neuen Regeln“ war wichtig; sonst schlägt die KI oft Extra-Systeme vor.
4. Eigenleistung: Formel, Schwellenwert und Einbau in `risk.js` / HUD bleiben Teamarbeit. Ohne KI hätte eine Papierskizze gereicht; die KI lieferte vor allem Benennungen zum Abstimmen.
