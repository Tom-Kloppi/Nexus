# Auswertung — vier Vergleiche im Gesamtbild

Die Dateien in diesem Ordner betrachten NEXUS aus vier Blickwinkeln: klassische Brettspiele, Cloud/lokal (Spiel und Technik), Offenheit/Proprietät im Projektumfang sowie Soll-Ist zur Projektarbeit.

## 1. Positionierung gegenüber Brettspiel-Vorbildern

NEXUS steht in der Traditionslinie von Wirtschafts- und Aufbauspielen (Ressourcen, Bau, Handel, Punktesieg), ersetzt aber das generische Fantasy- oder Immobilien-Setting durch **Smart-City-Trade-offs**. Die Reduktion auf drei Ressourcen und eine öffentliche Metrik pro Rolle macht das Spiel kürzer erklärbar als Catan-Handel oder Monopoly-Laufzeiten, zugunsten des Seminar-Themas IoT und Verantwortung.

## 2. Doppelte Cloud/lokal-Ebene

Didaktisch trägt die **Geräte-Regel** den Hauptteil der Cloud-Diskussion (Kosten, Daten, Ausfall, Karma). Technisch zeigt der **optionale FastAPI-Dienst** nur, wie man Zufall transparent machen kann, ohne das Spiel in eine echte Public Cloud zu legen. Beide Ebenen sollten in der Abgabe sprachlich getrennt werden, um Missverständnisse zu vermeiden.

## 3. Offenheit ohne Technik-Normkatalog

Das Projekt nutzt „offen“ primär als **Sichtbarkeit und faire Zufallsquelle**, nicht als Unterricht über Standardisierungsgremien. Die Streichung der „proprietärer Standard“-Mechanik zeigt iterative Verengung auf das Wesentliche — ein Argument für gelungenes Projektmanagement, das Spielbarkeit vor maximaler Realismus-Tiefe priorisiert.

## 4. Soll-Ist als Lernziel, nicht als Defekt

Die Diskrepanz Edumaps-WebSockets-Mehrspieler vs. Hot-Seat ist **dokumentierbar und begründbar** (Gerät, Testbarkeit, Fokus). Das Ist entspricht dem aktuellen DESIGN-Vertrag und einer Reihe messbarer CHANGELOG-Wellen bis Probezeit 12/16 und UI-Politur. Für die Bewertung sollten die noch fehlenden Primär-PDFs (Bewertungsbogen, technisches Konzept) die Soll-Seite belegen.

## Empfehlung für den Abgabetext (eine Passage)

NEXUS verbindet vertraute Brettspielmuster mit einer zeitgemäßen Fragestellung (vernetzte Stadt, Cloud-Abhängigkeit, öffentliche Geräte). Technisch bleibt die Architektur bewusst schlank: statisches Frontend, Regeln in `state.js`, kleiner Python-Dienst für Auslieferung und Würfel. Die bewussten Abweichungen vom ersten Projektentwurf sind keine Rückschritte, sondern Fokussierung nach Test und Teamkapazität.

## Quellen in diesem Ordner

1. `nexus_vs_brettspiele.md`
2. `cloud_vs_lokal.md`
3. `offen_vs_proprietaer.md`
4. `soll_vs_ist.md`

Basiskontext: `abgabe/_kontext/kontext.md`. Vertrag Spielregeln: `docs/DESIGN.md`.