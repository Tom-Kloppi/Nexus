# Beispiel-Element: Brett und Stadt-Grafik

## Worum geht es?

Das Spielfeld ist ein Hex-Distrikt. Man soll eine **Stadt** sehen (Gebäude, Straßen, Autos), nicht nur ein Tabellenraster.

## Vorher

1. Früher: flaches Board / Icons (Freeze 2.1 und davor).
2. Dann SVG-Stadt mit Kantenstraßen (Version 2.2): schon „Stadtplan“, aber auf Laptops schwer und nach Rotation unlesbar.
3. Freie Felder wirkten oft bunt oder leer; Besitz war schwer zu erkennen.

Beleg: CHANGELOG 2.1, 2.2, 3.0; Visual Fix 3 / UI Rework Berichte.

## Was geändert wurde (große Schritte)

1. **3.0:** WebGL-Board mit vendored Three.js (`board3d.js`), Volumen, Kantenstraßen, Autos von Feld zu Feld.
2. **3.1:** Biom, Tag/Nacht, Besitzfarben, Overlay-HUD, Ressourcen-Feedback.
3. **November:** Kenney-Stadtmodelle, Graustufen für Unbebautes, Spielerfarbe an bebauten Feldern, Performance (nicht bei jedem Menüklick neu bauen), Fahrzeuge und Scheinwerfer.
4. **24.11.:** Grafik nur noch drei Presets (Niedrig / Mittel / Hoch) statt vieler Schalter.
5. Look-Orientierung HexaUrbs (10.10.): lernen ja, Gameplay nicht kopieren.

## Warum

Playtest und Konzept: Stadt muss **lesbar** sein, sonst bleiben Entscheidungen unsichtbar. To-do-Liste 10.11. listet genau Board-Farbe, Performance und Fahrzeuge als Aufgaben für Tom.

## Wichtige Grenzen

1. Regeln bleiben in `state.js` (kein Three in der Logik).
2. Keine große Online-Asset-Bibliothek jenseits des DESIGN-Vertrags (Kenney vendored).

## Wo man es im Produkt sieht

1. 3D-Distrikt in `nexus/index.html`
2. Screenshots unter `docs/screenshots/abgabe-board/`
3. Einstellungen: Qualität / Biom / Kamera-Prefs
