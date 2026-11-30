# Offen vs. proprietär — nur Projektthemen

Keine Erfindung von ISO-, DIN- oder IoT-Standardnummern. Es werden nur Unterscheidungen beschrieben, die in Repo-Doku, Spielregeln oder Edumaps-Kontext vorkommen.

## 1. Sichtbarkeit und Vertrauen (Spielfeld)

| offen / öffentlich (laut DESIGN) | geschlossen / privat (ausgebaut oder nicht mehr Vertrag) |
| --- | --- |
| Alle gebauten Geräte (Cloud und lokal) für alle sichtbar | Rollen-Wahlversprechen in älteren Konzeptphasen geheim; Ist-Stand Hot-Seat: Fortschritt der **eigenen Metrik öffentlich** (DESIGN Setting) |
| Stall-Handel: drei öffentliche Angebots-Slots pro Person | Verdeckte Mitspieler-Hände wie in vielen Kartenspielen gibt es für den Kernmarkt nicht |
| Offener Würfel mit angezeigter Quelle (`server` / `local` / `seed`) | — |

Lerneffekt: Öffentliche IoT-Geräte im Quartier vs. verdeckte Absichten anderer Akteure — im aktuellen DESIGN liegt der Schwerpunkt auf **öffentlicher Gerätelandschaft**.

## 2. Cloud vs. lokal (Betriebsmodell, nicht Dateiformat)

| „Cloud“ im Spiel | „Lokal“ im Spiel |
| --- | --- |
| Fremdanbieter-Logik: günstiger Start, Datenmiete, höheres Ereignisrisiko | Eigenbetrieb: höhere Investition, weniger laufende Datenkosten, mehr Verlässlichkeits-Feeling |

Das ist **kein** Vergleich Open Source vs. Closed Source von Protokollen, sondern eine **didaktische Vereinfachung** von Smart-Home- und Stadt-IoT-Abhängigkeiten (vgl. `docs/KONZEPTPAPIER.md` Flavor, `docs/CHANGELOG.md` Begründung Geräte-Pfade).

## 3. Historische Spielmechanik „proprietärer Standard“ (nicht mehr Ist)

In `docs/DESIGN_DECISIONS.md` und `docs/CHANGELOG.md` (ältere Wellen) taucht ein **proprietärer Standard** als Risikofaktor und Spieloption auf. Im aktuellen DESIGN (Geräte, Handel, Felder) ist **Offen/Proprietär als Bau-Entscheidung entfernt**; Handel ohne Aufpreis, kein Standards-Umschalten mehr im Zug.

| Früher im Redesign-Diskurs | Stand `main` laut DESIGN |
| --- | --- |
| Abhängigkeit von proprietärem Standard als Risiko | Karma-Events und Gerätepfade ersetzen diesen Hebel |
| Rechenzentrum offen/geschlossen (älteres GAME) | Kein Datenzentrum-Limit / Offen-Zu in aktuellem DESIGN-Feldkatalog |

Für die Abgabe: In Vergleichstexten klar **Ist vs. Archiv** trennen, wenn Playtest-Slides noch „proprietär“ erwähnen.

## 4. Software, Assets, Rechtliches (Projektbezug)

| eher offen / nachvollziehbar | eingeschränkt / fremd |
| --- | --- |
| Quelltext im Git, Regeln in lesbarem JS | Kenney-GLB und vendored Three.js unter `nexus/vendor/` (Lizenzen je Asset zu prüfen in Begleitdoku) |
| Kein npm-Zwang; einfacher Python-Server | Kein öffentlicher Produktions-Host; Spiel lokal oder Schulnetz |
| KI-Protokolle als Markdown unter `docs/ki-nutzungsprotokolle/` | Edumaps: Recherche Urheberrecht (Astrid, 30.08.2026 laut Kontext); Details nur mit Original-DOCX/PDF |

## Kurzauswertung

Im **fertigen NEXUS** ist „offen vs. proprietär“ vor allem: **Transparenz von Geräten und Würfelquelle** sowie **Cloud- vs. Lokal-Betrieb** — nicht die Lehre über TCP/IP-Standardisierung. Die frühere Mechanik „proprietärer Standard“ ist ein Beispiel für Scope-Reduktion nach Playtest: komplexe Realitätsnähe wurde zugunsten lesbarer Leitstand-Pfade gekürzt.

Offen: Zitate aus `Urheberrecht SF.docx` und konkrete Lizenzzeilen der Kenney-Assets in eine spätere Quellen-Phase.