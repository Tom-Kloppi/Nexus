# Beispiel-Element: Ereignisse und Risiko / Karma

## Worum geht es?

Zufällige Ereignisse sollen die Stadt treffen, aber nicht „jedes Mal blind“. Spieler sollen verstehen: Warum passiert etwas, und was hat meine Bauweise damit zu tun?

## Vorher (Playtest-Gefühl)

1. Ereigniskarten fühlten sich an wie „fast jede Runde“.
2. Software-Update als Ereignis war eine schöne Idee, aber der Takt wirkte willkürlich.
3. Risiko war zeitweise nur ein Zähler ohne klare Ursache.

Beleg: Playtest-Liste; CHANGELOG Overhaul 2 und Abgabe-Politur; DESIGN Karma.

## Was geändert wurde (über mehrere Wellen)

1. Risiko mit **Ursache** (z. B. Cyber, Netz, Abhängigkeit, Verkehr) und offenem Wurf (Overhaul 2).
2. Events nicht dauernd: Schwellen / Bedingungen (u. a. „Events nur ab Risiko 8“ in der Abgabe-Politur-Welle).
3. Späterer Vertrag: **Karma** (−5…+5) beeinflusst Event-Chancen und Tiebreak (DESIGN).
4. Eventkarten inhaltlich von Astrid in mehreren Entwürfen (03.11., 17.11., …): weniger Text, mehr Lerneffekt (To-do 10.11.).
5. Würfel: Server (`server/app.py`) oder lokal markiert; Übersichtlichkeit der Anzeige wurde nachgebessert.

## Warum

Zufall soll Spannung erzeugen, aber die Smart-City-Lehre braucht einen Zusammenhang zu Cloud, Daten und Bauentscheidungen.

## Achtung zur Dokumentation

Ältere GAME-Abschnitte können noch „Risiko“-Formulierungen enthalten. Bei Konflikt gilt `docs/DESIGN.md` (Karma/Vertrag). Das ist selbst ein Beispiel für „Dokumentation folgt dem Code in Wellen“.

## Wo man es im Produkt sieht

1. Event-Overlay / Karten zu Zugbeginn
2. Karma- oder Risikoanzeige im HUD (je nach Stand der UI-Labels)
3. Eventkarten-PDFs im Edumaps-Portfolio (Astrid)
