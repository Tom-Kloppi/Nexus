# Protokollbogen – Nutzung von KI-Hilfsmitteln

| Feld | Eintrag |
| --- | --- |
| **Nutzungsanlass** | Look-Referenz HexaUrbs: was übernehmen wir fürs Board? |
| **KI-Tool (ggf. Version)** | Cursor (Composer) + Steam-Store-Recherche |
| **Datum / Uhrzeit** | 10.10.2026, ca. 19:15 |

## Beschreibung der Nutzung

1. Problem: Das Board soll „Stadt“ lesen, nicht Spreadsheet. Look-Nordstern HexaUrbs, ohne das Genre zu kopieren.
2. Ziel: Stichpunkte aus Screenshots und Store-Beschreibung strukturieren (Tile-Rand, Straße, Silhouette, Farbe sparsam) und gegen unser Hex-Kanten-Straßen-Modell spiegeln.
3. Geplante Verwendung: Checkliste für spätere Grafik-Wellen; Abgrenzung „Look ja / Gameplay nein“ in DESIGN. Die CHANGELOG-Welle „HexaUrbs-Lesbarkeit“ (20.11.) und spätere Korrekturen (Zusatzoptik wieder entfernt) zeigen den realen Verlauf.

## Begründung für die Wahl des KI-Tools

1. Die KI kann Store-Texte und sichtbare Muster strukturieren und mit Hard Constraints abgleichen (keine GLTF-Bibliothek, Regeln nur in `state.js`).
2. Schneller und klarer als nur mündlich „sieht irgendwie cool aus“.

## Prompting- / Ergebnisprotokoll

**Prompt (sinngemäß):**  
„Schau HexaUrbs auf Steam an. Was lernen wir für unser Hex-Board (Kantenstraßen, Besitzfarben, Hot-Seat)? Liste Learnings und was wir bewusst nicht kopieren.“

**Ergebnis (kurz):**  
Learnings u. a.: dunkler Hex-Rand, gelbe Straßenlinie, Silhouette als Dichte/Ausbau, Farbe sparsam, Landmark pro Spezialfeld. Nicht kopieren: Per-Tile-Straßenring als Regel, Sandbox-Builder, fehlende Ownership-Farben.

## Reflexion der Nutzung und des Ergebnisses

1. Qualität: hilfreich als strukturierte Beobachtung; Screenshots wurden selbst angeschaut, nicht blind übernommen.
2. Eignung: gut für Prioritätenliste vor Umbau von Parkplatz, Bahnhof und Rändern.
3. Prompting: Fokus auf „lernen vs. nicht kopieren“ verhindert Feature-Creep.
4. Eigenleistung: Moodboard und finale Look-Entscheidung sind Gruppenarbeit. Später wurde überschüssige HexaUrbs-Zusatzoptik laut CHANGELOG wieder entfernt; die KI hat das nicht „entschieden“.
