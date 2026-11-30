# Beispiel-Element: Ressourcen

## Worum geht es?

Ressourcen sind das, was man verdient und ausgibt, um die Stadt zu bauen (Energie, Geld, Daten).

## Vorher (Prototyp 2.1)

1. Es gab **fünf** Ressourcen.
2. Im Playtest wirkten manche Chips unwichtig; man schaute vor allem, ob man das nächste Feld kaufen kann.
3. „Rechenleistung“ (lila) hatte kein klares eigenes Feldgefühl.

Beleg: Branch `prototype` / CHANGELOG 2.1; Playtest-Liste (drei Ressourcen wären simpler).

## Was geändert wurde

1. Genau **drei** Ressourcen: Energie, Geld, Daten (technisch `bandwidth`, Label „Daten“).
2. Start typischerweise 3 / 3 / 3.
3. Bau-Tabs und Felder sind an diese drei Ressourcen gekoppelt (Strom / Geld / Daten / Sonstiges).
4. Wohn-Daten brauchen ein eigenes Datenzentrum, sonst bleibt der Ertrag 0 (Regelkern nach Playtest).

Beleg: `docs/DESIGN.md` (Ressourcen); CHANGELOG Post-Playtest / 3.0-Wellen; `nexus/js/data/build-tiles.js`.

## Warum

Weniger Sorten = klarere Rollen und weniger Kopfkino. Der Playtest hat ausdrücklich „drei statt fünf“ als Vereinfachung genannt.

## Spätere Feinschliffe (kurz)

1. Produktions-Anzeige auf dem Brett (Erträge lesbar).
2. Ressourcen-Flug / Partikel als Feedback (To-do 10.11. und CHANGELOG-Politur).
3. Zahlen pro Feldtyp wurden mehrfach balanciert; autoritative Kosten/Erträge stehen im Bau-Katalog und in DESIGN.

## Wo man es im Produkt sieht

1. Ressourcenleiste im HUD
2. Baumenü mit Kosten in den drei Sorten
3. Produktion zu Zugbeginn
