# Änderungsdokument NEXUS

**Projekt:** NEXUS – Smart City zwischen Komfort und Kontrolle  
**Schule:** Herbartgymnasium Oldenburg  
**Team:** Tom (Programmierung, Projektmanagement), Astrid (Dokumentation, Rechtliches, Anleitung, Regeln), Jona / Jonathan (Spiel- und Inhaltsentwicklung, Tests, Systemkohärenz)  
**Zweck:** Langes, zusammenhängendes Dokument, das festhält, **warum** und **wie** sich das Spiel vom ersten Prototyp bis zum Abgabe-Stand verändert hat.  
**Quellen:** Edumaps-Portfolio, `docs/PLAYTEST_AENDERUNGSLISTE.md`, `docs/CHANGELOG.md`, `docs/DESIGN.md`, `docs/GAME.md`, `docs/KONZEPTPAPIER.md`, Element-Skizzen in diesem Ordner. Unbelegtes bleibt `[TODO]`.

Kürzere Begleitdateien (Timeline, Einzel-Elemente) bleiben als Nachschlagehilfe; **dieses Dokument** ist die abgabetaugliche Langfassung.

---

## 1. Wozu dieses Dokument

Edumaps verlangt unter Produkterstellung und Projektmanagement, dass Entwicklung nachvollziehbar dokumentiert wird (Versionen, Anpassungen, Begründung von Planabweichungen). Der Playtest hat gezeigt: Ohne klaren roten Faden wirkt NEXUS wie „jedes Mal dasselbe System“. Deshalb halten wir Änderungen nicht nur als Git-Diff fest, sondern erklären sie in einfacher Sprache.

1. Was war der Ausgangspunkt (Prototyp / Freeze 2.1)?
2. Was hat der Playtest kritisiert?
3. Welche großen Umbauten folgten (Soll → Ist)?
4. Welche wichtigen Spielelemente wurden konkret umgebaut (Vorher / Nachher / Warum)?
5. Was haben wir bewusst weggelassen?
6. Wo steht der Abgabe-Stand (Vertrag und Produkt)?

Technische Wellen-Details bleiben in `docs/CHANGELOG.md`. Regeln gelten laut `docs/DESIGN.md`.

---

## 2. Ausgangspunkt: Prototyp und Playtest

### 2.1 Freeze 2.1 (`prototype`)

Früher spielbarer Stand mit fünf Ressourcen, älteren Zonen und flachem bzw. frühem Board. Dieser Stand bleibt als Vergleichszweig erhalten. Beleg: CHANGELOG „2.1 — Freeze Prototyp“, Branch `prototype`.

### 2.2 Was die Partie gezeigt hat (Interview / Playtest-Liste)

Sinngemäß aus `docs/PLAYTEST_AENDERUNGSLISTE.md`:

1. Das Ziel wirkte wie eine abstrakte Prozentzahl, nicht wie ein politisches Versprechen.
2. Es gab zu wenig Erklärung; alle Optionen lagen gleichzeitig da.
3. Ab etwa der dritten Runde wurde es langweilig; alle bauten Ähnliches.
4. Cloud vs. lokal fühlte sich an wie „immer das Günstigere“.
5. Ereignisse wirkten zu häufig / ohne klaren Auslöser.
6. Handel wirkte unvollständig.
7. Wunsch: drei Ressourcen statt fünf; mehr Erklärung; ein roter Faden statt vieler Systeme.

Danach entstand der Konzeptausbau (Edumaps / `docs/concepts/projektkonzept.pdf`): Stadtteilmanager, Testgebiet, Bürgermeisterin über Wahlversprechen, Feldtypen mit Dilemma, Datenzentrum als Zugang zu Daten. [TODO: genaues Playtest-/Interview-Datum]

### 2.3 Reaktion der Gruppe

1. Tom: technischer Umbau und Wellen auf `main`.
2. Astrid / Jonathan: Anleitung, Eventkarten, Konzeptpapier, Charaktere.
3. Gemeinsam: Beratungstermine (u. a. 29.09., 10.11. mit Frau Klockgether), To-do-Listen, Planabweichungen (Hot-Seat statt Online-Mehrspieler).

---

## 3. Große Phasen der Änderung (Erzählung)

### 3.1 August / September 2026 — Rahmen und erster Prototyp

Bewertungsbogen und Urheberrecht-Recherche (Edumaps). Spielplanung, Projektmanagement, Charakterentwürfe. Erster lauffähiger Kern (später 2.1). Beratungsgespräch geplant und durchgeführt, sobald der Prototyp stand. Charakter-Stand 22.9 und Diskussion „Sieg als Wahlversprechen“.

### 3.2 September / Oktober 2026 — Redesign nach dem Playtest

1. **3.0:** WebGL-Stadt (`board3d.js`), Cast/Anleitung-Overlay, Geräte öffentlich.
2. **3.1:** Visuals/UI lesbarer (Biom, Tag/Nacht, Besitzfarben, Overlay-HUD).
3. **Overhaul 2:** Risiko mit Ursache, Projektmarkt, Mobilität, vollere Stadt (`DESIGN_DECISIONS.md`).
4. Look-Check HexaUrbs (lernen ja, Gameplay nicht kopieren).

In einfachen Worten: Aus dem flachen Prototyp wird eine Stadt auf dem Bildschirm, und die Regeln werden neu geschnitten.

### 3.3 November 2026 — Inhalt, Anleitung, Abgabe-Politur

Parallel:

1. Astrid: Eventkarten in mehreren Entwürfen; Anleitung mit Bildern.
2. Jonathan: Konzept-/Spielerklärung, Features und Inspirationen.
3. Tom: Board-Performance, Kenney-Modelle, Hot-Seat 2–3, Punkte lesbar, Hinterzimmer, Stadtakte, Leitstand-Pfade, UI für Laptop.

Probezeit landet am Vertrag auf **12 oder 16 Wochen** (Wertung ab Runde 1). Eine Übungswoche (zwischenzeitlich 13/17) wurde laut CHANGELOG wieder entfernt. Ende November: Ordner `abgabe/` für die Seminar-Dokumentation.

### 3.4 Abgabe-Freeze

Tag `abgabe-final` / Smoke-Pass Laptop-UI: spielbarer Stand für die Abgabe; danach vor allem Doku und kleine Fixes, keine stillen Regelumbauten ohne DESIGN.

---

## 4. Elementweise: Vorher → Nachher → Warum

Jedes Unterkapitel folgt dem Muster der Element-Dateien: Worum geht es, Vorher, Änderung, Begründung, wo man es sieht.

### 4.1 Sieg und Wahlversprechen

**Worum:** Gewinnen soll, wer das **eigene** politische Versprechen erfüllt, nicht wer beliebige Punkte summiert.

**Vorher:** Ziel wie System-Prozent; unklar, was man tun muss; Rollen der anderen wurden ausgeblendet.

**Nachher:** 10 Siegpunkte der eigenen Metrik (Öko, Verlässlichkeit, Finanz, Innovation, Image/Sozial, Komfort); Tiebreak Karma; Ziele und Fortschritt am Hot-Seat sichtbar; Steckbriefe und einfache Sätze.

**Warum:** Playtest und Konzept wollten „auf ein Ziel hinarbeiten“.

**Wo:** Charakter-Cover, Zielanzeige, `docs/DESIGN.md` Sieg, Konzeptpapier.

### 4.2 Ressourcen (fünf → drei)

**Worum:** Energie, Geld, Daten sind das Baumaterial der Stadt.

**Vorher:** Fünf Ressourcen; manche Chips wirkten egal; Fokus nur „kann ich das nächste Feld kaufen?“.

**Nachher:** Genau drei Ressourcen; Start typisch 3/3/3; Bau-Tabs Strom/Geld/Daten/Sonstiges; Wohn-Daten ohne eigenes Datenzentrum = 0.

**Warum:** Playtest wollte Vereinfachung und klarere Rollen.

**Wo:** HUD-Wallet, Baumenü, `build-tiles.js`, DESIGN Ressourcen.

### 4.3 Cloud vs. lokal und Leitstand-Geräte

**Worum:** Kernkonflikt Komfort vs. Kontrolle am Kontrollbüro.

**Vorher:** Immer das Günstigere; Folgen kaum spürbar; Sichtbarkeit von Geräten problematisch.

**Nachher:** Alle Geräte öffentlich; drei Pfade (Wohnklima / Sicherheit / Mobilität·Stadt), Stufe braucht Vorstufe; Cloud = Daten-Upkeep + Karma-Risiko; Lokal = teurer, kein Upkeep; Leitstand-UI mit Pfaden und Prognose.

**Warum:** Trade-offs müssen am Tisch lesbar sein.

**Wo:** Geräte-Menü, öffentliche Geräteliste, DESIGN Geräte/Leitstand, CHANGELOG 28.11.

### 4.4 Brett und Stadt-Grafik

**Worum:** Man soll eine Stadt sehen, nicht nur ein Tabellenraster.

**Vorher:** Flaches Board / Icons; dann SVG mit Kantenstraßen, aber schwer und unlesbar; Besitz und leere Felder unklar.

**Nachher:** WebGL-Distrikt; Biom/Tag/Nacht; Kenney-Modelle; Graustufen unbebaut; Spielerfarbe bebaut; Performance-Fixes; drei Grafik-Presets; HexaUrbs nur als Look-Lernquelle.

**Warum:** Entscheidungen müssen sichtbar sein (To-do Tom 10.11.).

**Wo:** `nexus/index.html`, Screenshots `docs/screenshots/abgabe-board/`, Einstellungen Qualität/Biom.

**Grenze:** Regeln bleiben in `state.js` (kein Three in der Logik).

### 4.5 Spielerzahl, Erklärung, Probezeit

**Worum:** Hot-Seat an einem Gerät; Anfänger brauchen Einstieg ohne eigene Tutorial-Phase.

**Vorher:** Bis 6 Personen möglich (praktisch unspielbar); „nie eine richtige Erklärung“.

**Nachher:** Setup nur 2 oder 3; sechs Charaktere im Pool; Anleitung als Overlay; Probezeit **12 oder 16 Wochen**, Wertung ab Runde 1; einfache UI-Sprache; Konzeptpapier/Anleitung von Astrid/Jonathan.

**Warum:** Weniger Wartezeit, mehr Klarheit; Playtest wollte Erklärung statt mehr Systeme.

**Wo:** Setup-Schalter, Anleitung-Button, DESIGN Setting/Sprache.

### 4.6 Ereignisse, Risiko, Karma, Würfel

**Worum:** Zufall mit Bezug zur Bauweise, nicht blind jede Runde.

**Vorher:** Events zu oft; Risiko oft nur Zahl ohne Ursache.

**Nachher:** Risiko/Ursachen und offener Wurf (Zwischenstände); später Vertrag **Karma** (−5…+5) für Chancen und Tiebreak; Eventkarten inhaltlich mehrfach überarbeitet (Astrid); Würfel optional über Server (`secrets`) oder lokal markiert (`server` / `local` / `seed`).

**Warum:** Spannung ja, aber Smart-City-Lehre braucht Zusammenhang zu Cloud/Daten/Bau.

**Wo:** Event-Overlay, Karma-Anzeige, `server/app.py`, DESIGN Karma; Eventkarten auf Edumaps.

**Hinweis:** Ältere GAME-Texte können hinter DESIGN zurückliegen; bei Konflikt gewinnt DESIGN.

### 4.7 Karten, Stall, Stadtakte (kurz)

Innovationskarten als flache Boosts wurden durch Stadtakte / Handkarten-Logik ersetzt (Hinweis, Auftrag, Druck; Katalog und DESIGN Handkarten). Stall-Handel und Punkte-Hinweise wurden UI-seitig lesbarer gemacht (CHANGELOG Ende November). Ziel: Politik-/Stadt-Feeling statt zweitem Geldbeutel.

### 4.8 Verkehr (kurz)

Zwischenstände mit Buslinien/Haltestellen wichen Garagen und E-Taxi (CHANGELOG 21.11.): Ertrag und sichtbare Stand-Taxis klarer; Bus-UI raus. Verkehr bleibt Gebäude auf dem Feld, Straßen auf Kanten.

---

## 5. Planabweichungen (Soll vs. Ist)

| Geplant / früh formuliert | Umgesetzt | Begründung |
| --- | --- | --- |
| WebSockets / Mehrspieler-Backend (Edumaps Projektformat) | Hot-Seat ein Gerät + optionaler Würfel-/Dateiserver | Ein Gerät, Testbarkeit, Fokus auf Regeln und UI; Online in DESIGN „fehlt“ |
| Viele Extra-Systeme (Koalition, volle Mobilitätsschicht, …) | Weggelassen oder stark gekürzt | Playtest: weniger Systeme, mehr Erklärung |
| Übungswoche als unscored Runde 1 (kurz 13/17) | Entfernt; Probezeit 12/16 ab Runde 1 | Vertrag DESIGN Setting; Doku angeglichen |
| Sechs Personen am Tisch | Max. 3 Hot-Seat | Praxis am einen Gerät |

Ausführlicher: `abgabe/vergleiche/soll_vs_ist.md`.

---

## 6. Wer hat welche Änderungsarbeit getragen?

Laut Edumaps-Rollen und To-dos:

1. **Tom:** Code-Wellen, Board/WebGL, Performance, Setup/Probezeit, UI-Politur, CHANGELOG-Technik, Würfelserver, Repo `abgabe/`.
2. **Astrid:** Anleitung, Eventkarten, Dokumentation, Rechtliches, KI-/Hilfsmittel-Doku auf Edumaps.
3. **Jonathan:** Spielerklärung/Konzept, Inhalt, Tests, Kohärenz, Icons/Trailer-Erstellung (mit Astrid Design).

Gemeinsam: Playtest-Auswertung, Beratung, Meilensteine, was „fertig“ heißt.

---

## 7. Abgabe-Stand (Ist-Kurz)

1. Hot-Seat 2–3, ein Gerät, kein Internet nötig (Fonts optional online).
2. Probezeit 12 oder 16 Wochen, Wertung ab Woche 1.
3. Drei Ressourcen; Sieg über eigene Metrik (10 Punkte).
4. Leitstand mit Cloud/lokal-Pfaden; Geräte öffentlich.
5. Hex-Distrikt WebGL; Overlay-Anleitung; einfache Sprache.
6. Vertrag: `docs/DESIGN.md`. Geschichte der Wellen: `docs/CHANGELOG.md`.

---

## 8. Wie man weiter liest

1. Kurze Timeline: `timeline.md` in diesem Ordner.
2. Einzel-Elemente: `element_*.md`.
3. Alle technischen Wellen: `docs/CHANGELOG.md`.
4. Aktuelle Regeln: `docs/DESIGN.md`.
5. Playtest-Stimme: `docs/PLAYTEST_AENDERUNGSLISTE.md`.
6. Nutzung von KI bei Änderungen: `abgabe/ki-belege/nutzungserklaerung.md`.

---

## 9. Offene Punkte für dieses Dokument

1. [TODO: genaues Playtest-/Interview-Datum]
2. [TODO: individuelle Stundenanteile, falls der Bewertungsbogen das verlangt]
3. [TODO: Abgleich Formulierungen mit Bewertungsbogen-PDF 24.08.26]

Ende des Änderungsdokuments.
