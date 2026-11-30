# Protokollbogen – Nutzung von KI-Hilfsmitteln

| Feld | Eintrag |
| --- | --- |
| **Nutzungsanlass** | Kleiner Fix: Theme-Tokens Tag/Nacht in CSS angleichen |
| **KI-Tool (ggf. Version)** | Cursor (Composer / Agent) |
| **Datum / Uhrzeit** | 18.11.2026, ca. 23:10 |

## Beschreibung der Nutzung

1. Problem: Overhaul-UI und Board wirkten bei Theme-Wechsel uneinheitlich (teilweise alte Farbwerte). Prefs nutzen u. a. `nexus-theme`.
2. Ziel: CSS-Variablen / Tokens so vorschlagen und anpassen, dass Light/Dark konsistent wirken.
3. Geplante Verwendung: direkte Bearbeitung von `overhaul.css` / Style-Tokens; anschließend Sichtprüfung im Browser. Cache-Bust `?v=` in `nexus/index.html` erhöhen. CHANGELOG „Hinterzimmer + Politur“ (20.11.) nennt Theme-Tokens in Overhaul.

## Begründung für die Wahl des KI-Tools

1. Die KI im Editor kennt Dateikontext und findet verstreute Farbstellen schneller.
2. Kleiner, klar begrenzter Auftrag; geeignet für Agent-Hilfe.

## Prompting- / Ergebnisprotokoll

**Prompt (sinngemäß):**  
„Tag/Nacht-Theme: gleiche fehlende Tokens in overhaul.css an style.css / data-theme an. Keine neuen Libraries. Nach JS/CSS ?v= erhöhen. Nur Theme, keine Regeln.“

**Ergebnis (kurz):**  
Token-Nachzüge und angepasste Stellen; Cache-Bust `?v=` in `index.html`. Manuell im Browser Tag/Nacht geprüft.

## Reflexion der Nutzung und des Ergebnisses

1. Qualität: technisch brauchbar; Feinschliff (Kontrast einzelner Buttons) noch von Hand.
2. Eignung: sinnvoll für begrenzten CSS-Abgleich.
3. Prompting: Ownership-Grenzen („keine Regeln“, „kein npm“) verhindert Scope-Creep.
4. Eigenleistung: Verständnis und Abnahme der Farben bleiben bei uns. KI-Output wurde nicht ungeprüft übernommen. Ohne KI wäre Suchen/Ersetzen möglich, aber langsamer.
