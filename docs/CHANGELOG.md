# Changelog

Neueste Welle zuerst. Das ist die **Geschichte** des spielbaren Stands — nicht der Vertrag. Aktuelle Regeln: [`DESIGN.md`](DESIGN.md). Labels der Figuren: [`CAST_22_9.md`](CAST_22_9.md). Grafik-Schnitte: [`CITY_3D_CUTS.md`](CITY_3D_CUTS.md).

Neue spielbare Welle: hier einen Block anlegen (Datum, Branch, Warum, Regeln, Grafik). DESIGN nur ändern, wenn sich der Vertrag ändert.

## Grafik · Bahnhof + Recycling Hof (2026-11-30)

**Grafik.** Recycling: einheitlicher Brick-Mauer-Ring mit Tor und Schrott (L1 dichter + Müllwagen), kein Haus. Bahnhof: `railroad-straight` (kein `railroad-rail`), drei Spuren — Locomotive A-B-C, Carriage-Zug, Electric-Bullet A-B-C; L1 breitere Spur, extra B/Carriage; keine Mauern. Nur Präsentation.

## Fix · 10-Schritt-Tour nach Rollen-Reveal (2026-11-30)

**Warum.** Die kurze Spotlight-Tour (10 Schritte) war am Partiebeginn oft unsichtbar: State markierte sie als `done`, die Tour-Funktionen waren No-Ops, und `render`/`main` riefen `PracticeTour` nicht auf.

**Fix.** Tour nach Rollen-Reveal anbieten; Start/Ablehnen/Weiter/Zurück/Überspringen verdrahtet; Overlay fängt Klicks; Ernte wartet, bis die Tour fertig oder abgelehnt ist.

## Doku · Probezeit 12/16 überall (2026-11-30)

**Warum.** Abgabe-Texte und Tour-Labels nannten noch Übungswoche / 13·17; Vertrag und Code sind schon 12 bzw. 16 Wochen ohne Übung.

**Doku / UI.** `abgabe/**` und Resttexte auf 12/16 ohne Übungswoche; Tour-Kicker „Kurze Tour“; Placeholder Wochenanzeige 16. DESIGN unverändert (Setting bereits 12/16).

## Final · Abgabe-Stand (2026-11-30)

**Stand.** Spielbarer Abgabe-Freeze: Tag `abgabe-final`. Branch-Welle `smoke-pass/laptop-ui` (UI, Kenney-Tiles, Dock/Ziele/Geräte, UI-Scale, Boden-Presets). Ab hier nur noch kleine Fixes und Modell-/Optik-Nachzüge — keine Regel-Umbauten ohne explizite DESIGN-Änderung.

**Enthalten (Kurz).** Übungswoche weg; Aufträge in der Zielliste; Kenney-Katalog tileId|level (Train/Container/Commercial M…); Geräte-Pfade kompakt; Ziele ohne 2-Zeilen-Cap; UI-Slider über `html` font-size; Boden-Swatches wieder klickbar.

## Kenney Tile-Meshes (2026-11-30)

**Grafik.** Katalog nach `tileId|level`: Kohle N/M, Atom R+Chimney(+Water-Tower), Wind −90°, Home-L1 Bäume, Commerce C/E + Industrial F/M/K/G, Park 3/6, Recycle-Hof, Yard Container-Stack, Bahnhof Train-Kit. E-Taxis fahren und parken nur auf Taxi-Slots; Filler-Bäume auf Tiles weg. Packs: Commercial C/E, Containers, Train Kit. Nur Präsentation.

## Park · Karma+1 (2026-11-29)

**Regeln.** Park gibt beim Bau einmalig Karma +1 (`karmaOnBuild`). DESIGN Katalog.

## Aufträge in der Zielliste (2026-11-29)

**UI.** Aktive Aufträge als Zielzeilen (amber) unter den Dauerzielen, mit Belohnungs-Ressourcen daneben. Zielliste ca. zwei Zeilen hoch, scrollbar.

## Übungswoche entfernt (2026-11-29)

**Regeln.** Keine Übungswoche mehr: 12 bzw. 16 Wertungswochen ab Runde 1. Spotlight-Tour/Coach entfallen. DESIGN Setting + Sieg.

## Innovation-Weiß lesbarer (2026-11-29)

**UI.** Jürgen Weiß / Innovations-Farbe dunkler (`#B8B2A4`); Metrik-Punkte mit Rand; Metrik-Text in normaler Schriftfarbe statt Beige auf Hell.

## Bau-Menü Copy · Tip-Fix (2026-11-29)

**UI / Copy.** Bau-Beschreibungen kürzer (Framing, keine Ertrags-Doppelung). `#nx-tip` verschwindet wieder zuverlässig nach Bau/Menü-Schließen.

## Tour-Anfrage · Role-Cover Fullscreen · Dock-Aktionen (2026-11-29)

**UI / Regeln.** Nach dem Reveal fragt das Spiel, ob die Spotlight-Tour gewünscht ist. Role-Cover ist echte Fullscreen-Fläche. Brett-Ansicht sitzt mit den Aktionsknöpfen im Dock; Ziele-Tabs reichen bis zum äußeren Knopf-Rand.

## Spotlight-Tour Übungswoche (2026-11-29)

**Regeln / UI.** Einmalige gemeinsame UI-Tour nach dem Rollen-Reveal in der Übungswoche (Rahmen + Ausgrau + Canvas). Coach-Banner weg. DESIGN Übungswoche.

## Dock-Tabs · Leitzentrale (2026-11-29)

**UI.** Ziele/Geräte/Markt als Tabs unten rechts (gleiche Button-Größe); Panel einklappbar. Geräte im Dock statt Fullscreen. Startfeld-Modal = nur Basis-Ausbau.

## Punkte-Schenkung · Stall-Mengen (2026-11-29)

**Regeln.** Hinweis-Karte „Punkte-Schenkung“: Ziel wählen, Empfänger +1 SP der eigenen Metrik — neu vergeben, nicht vom Geber-Konto. DESIGN Handkarten / `KARTEN_LISTE.md`.

**UI.** Stall-Angebot: Ressourcen-Stepper feste Spaltenbreite (kein Layoutsprung/Overlap).

## Zug-Tipp (?) (2026-11-29)

**UI.** `?` in der Topbar öffnet keinen Hilfe-Tour mehr, sondern einen Zug-Tipp (`nexus/js/tip.js`): bewertet Bau, Ausbau, offene Karten, Hand und Geräte nach Ziel-Metrik und Ressourcen. Feld-Highlight über `ui.tipFocus`. Spielerklärung bleibt im Setup.

## Smoke Pass Laptop-UI (2026-11-29)

**Warum.** Laptop-Spielbarkeit (kein Scroll, Touchpad), klare Z-Order, Ziele immer rechts, Doppelwege und toter Einstiegscode.

**UI.** Ziele-Dock dauerhaft offen; Markt/Feld/Landnutzung als Details; Dock-Tabs entfernt; `#nx-tip` wieder aktiv; Dev-Run links; Fortschrittsring 25-%-Stufen. Bericht: [`SMOKE_PASS_REPORT.md`](SMOKE_PASS_REPORT.md). Branch `smoke-pass/laptop-ui`, Tag `pre-smoke-pass-2026-11-29`.

## Druck-Warteschlange · Topbar-Höhe (2026-11-29)

**Regeln.** Druckstücke wählen beim Ausspielen nur das Ziel; die Antwort kommt erst nach der Produktion des Ziel-Zugs, mehrere nacheinander. DESIGN Handkarten.

**UI.** Ressourcen-/Karma-/Punkte-Pills gleiche Höhe wie Charakter-Chips.

## Geräte-Beschreibungen (2026-11-29)

**UI / Copy.** Alle 9 Leitstand-Geräte mit Speeshain-Fließtext (`text`) und klarerem Effekttext; Beschreibung auf den Gerätekarten sichtbar.

## Stadtakte gemischt · FX einheitlich (2026-11-29)

**Warum.** Offene Angebote zeigten nur Hinweise; Ressourcen-/Punkte-Zeilen waren uneinheitlich; Kartentypen schwer unterscheidbar.

**Regeln.** Auslage mischt Hinweis / Auftrag / Druck. Hinweis sofort; Auftrag/Druck gegen Kosten auf die Hand. Katalog: `docs/KARTEN_LISTE.md`. DESIGN Handkarten aktualisiert.

**UI.** Einheitliche FX-Chips (+/− Ressourcen, SP, Karma); Kartenfarben je Typ (grün/blau/rot).

## Übungswoche · einfache Sprache · UI-Symmetrie (2026-11-29)

**Warum.** Anfänger brauchten eine geführte erste Woche und lesbare UI ohne Jargon; Setup/HUD-Ausrichtung war uneinheitlich.

**Regeln.** Probezeit 13 / 17 Wochen (1 Übung + 12 bzw. 16 Wertung). Übungswoche: echte Züge, Coach-Beats, kein Siegcheck/keine Fristen. Vertrag: DESIGN Setting, Übungswoche, Sprache, Visuals/Dependencies. Agent: Wellen-Commit/Push und UI-Libraries in AGENTS / cursor rules.

**UI / Copy.** Setup- und HUD-Gruppen symmetrisch und skalierend; Charakterkarten vertikal; spielerseitige Texte in einfachen Sätzen/Stichpunkten.

## Leitstand-Geräte-Pfade (2026-11-28)

**Warum.** Cloud vs. lokal wirkte wie „immer das Günstigere“; Konzept und Playtest wollten lesbare Folgen und einen roten Faden am Kontrollbüro.

**Regeln.** Drei Pfade aus den bestehenden 9 Geräten (Wohnklima / Sicherheit / Mobilität·Stadt): Stufe n braucht Stufe n−1. Cloud = Daten-Upkeep + Karma-Risiko; Lokal = teurer, kein Upkeep. Alle Geräte bleiben öffentlich. Vertrag: DESIGN „Geräte / Leitstand“.

**UI.** Geräte-Modal als Vollflächen-Leitstand mit Pfad-Spalten, Cloud/Lokal-Buttons und Prognose-Zeile. Speeshain-Copy. Anleitung angepasst.

## Grafik-Presets Niedrig / Mittel / Hoch (2026-11-24)

**Warum.** Das Grafik-Menü mit Auto/Minimal…Ultra plus Toggles war zu breit; Schatten brachten kaum Nutzen.

**Grafik.** Drei feste Presets in den Einstellungen. Balance (FPS, Verkehr, Props, Kenney ab Mittel, Weichzeichnen nur Hoch) steckt in `quality.js`. Schatten entfernt. Governor drosselt nur noch die Render-Scale, nicht die Stufe.

## Stadtakte (2026-11-21)

**Warum.** Innovationskarten waren flache Boosts; Hand und Markt brauchten Setting (Politik/Stadt) statt zweitem Geldbeutel.

**Regeln.** Stadtakte: Briefing (sofort), Mandat (Bau-Progression), Druckstück (Ziel wählt zahlen oder Risiko). Ausschreibungen = 3 Briefings. 1× ziehen/Bauphase, Handlimit 5. Leitstand-Geräte-Pfad nur als Pitch (`docs/PITCH_LEITSTAND_PFAD.md`).

**UI.** Dossier-Karten (Kind-Badge), Akte ziehen, Druck-Overlay, Mandate im Dock.

## Garagen · E-Taxi · Bus raus (2026-11-21)

**Warum.** Verkehr soll Garagen und E-Taxi statt Buslinien/Haltestellen sein; Ertrag und Stand-Taxis klar.

**Regeln.** `traffic`: `garage` (Garagen) / `taxi` (E-Taxi-Station, +2 Geld +1 Komfort, −1 Energie −1 Daten). Keine Linien, Haltestellen, Depots. Erstes Verkehrsfeld +1 Komfort.

**Grafik.** Garagen-Ausbau = zweites gleiches Modell 180° (wie Solar). E-Taxi = Depot-Modell + 4 Stand-Taxis an der Bucht (nicht im Fließverkehr). Bus-Sync/Linien-UI raus.

## RZ-Layer · Charakter-Cover · Produktions-View (2026-11-21)

**Warum.** RZ-Bau braucht einen klaren Offen/Zu-Schritt; Hot-Seat-Rollen nicht als Popup; Erträge auf dem Brett lesbar ohne Kamera-Reset.

**UI.** Daten-Menü: Wohnen → RZ-Hub → Layer 3 Offen/Geschlossen. `role_reveal` = fullscreen Charakter-Cover (Los). HUD-Toggle Brett/Produktion; Produktion hält Kamera, blendet Straßen/Autos/Kenney aus, flache Pads + `#prod-labels` aus `zoneProdSummary`.

## Zwei-Layer-Baumenü (2026-11-20)

**UI.** Leeres Feld → Layer 1 (Energie / Geld / Daten / …), Layer 2 = Felder darunter, Zurück-Pfeil. Empfohlener Tab/Typ markiert.

## Atom, Fabrik/Unternehmen, Daten, Park/Werkstatt (2026-11-20)

**Warum.** Ressourcen-Tabs brauchen echte Geld-Felder; Atom als riskante Energie; Bandbreite heißt Daten; DC skaliert mit Stadtgröße; Parkplatz raus zugunsten Park/Werkstatt.

**Regeln.** Energie +`nuclear` (5, hohes Risiko). `commerce`: Fabrik (+1 Geld/Wohn-Nachbar), Unternehmen (Aufbau 1→3→5, Reife 5→3→1). DC-Limit 1 je 7 Felder (Anzeige). Ressource `bandwidth` Label **Daten**. Traffic ohne Parkplatz. Neu: `park`, `workshop` (Geräte −1 Geld).

**Grafik.** Atom = Kühltürme/Tank/Halle (Industrial); Fabrik/Unternehmen; Park = Bäume; Werkstatt = Halle + Pylonen/Kisten/Mauer-Props.

## Board-Politur — Facing, Filler, Dev-Events (2026-11-20)

**Warum.** Sitzwechsel soll wieder die Spieler-Kamera setzen; Besitz-Gebäude zur Startkante; leere/graue Filler und Randkacheln stören; Scalings und Bus-Haltestellen; Dev-Run braucht Event-/Special-Tile-Tests.

**Grafik.** Kamera-Snap mit aktuellem State; Kenney-Facing nach Home-Kante; Filler ohne Baum-only/Graubox; kein Deco-Ring; keine Kugel-/Gras-Erhöhungen; Solar-Ausbau mittig nebeneinander; Scale-Feintuning Wohnen/Trafo/Solar/Parken/DC; Haltestellen 90° zur Straße.

**UI.** Dev-Run-Panel: alle Ereignisse + Halt/Parkplatz/Parkhaus/Busbahnhof + Stadt füllen.

## Kenney City Kit + eine Ausbaustufe (2026-11-20)

**Warum.** Lesbarere Landnutzung; zwei Kenney-Modelle pro Typ reichen; Launch nur per HTTP (`docs/STARTEN.md`).

**Regeln.** Feld-Ausbau `ZONE_UPGRADE_MAX = 1` (eine Stufe).

**Grafik.** Commercial/Industrial/Suburban/Roads (wenige `.glb`). Wohnen 3×4→5×4, Solar 4→8 Panels, Trafo+Tank, Bus zwei Tore, DC = Skyscraper, Filler = kleine Häuser/Industrie, Bäume/Laternen/Schilder. Cache+Clone; ab Medium; Pad/Rim = Besitzfarbe.

## Hot-Seat auf 2–3 Spieler (2026-11-20)

**Warum.** Sechs Personen am einen Gerät ist praktisch unspielbar.

**Regeln.** `MAX_PLAYERS = 3`. Sechs Charaktere bleiben im Rollenpool (Zufallsziehung). Setup-UI nur noch 2/3.

## Lehre · Nachbarschaft · Energie · Kamera (2026-11-20)

**Warum.** Einstieg in 10 Min, Konflikt ohne neuen Screen, Solar/Trafo als echte Wahl ohne Würfel; Kamera weniger ruckelig.

**Regeln.** Solar 2 Energie + Umwelt; Trafo 3 Energie, Geld/Einheit, Umwelt− nur Bau. Nachbarschaftsdruck: einmal/Zug neben fremdem Feld → +1 Image, Nachbar +1 Risiko.

**UI.** Dock-Agenda Tag 1–2; Idle folgt Lernpfad; Expand-Vergleich Solar/Trafo; Handoff zeigt Druck-Hinweise. Kamera: weicheres Damping, sanftere Pan/Orbit/Zoom.

**Brett.** Straßen dunkelgrau vs. schwarze Felder; dunkle Besitzfarben mit sichtbaren Gebäude-Shades.

## Freeze-Fix nach Stadtaufbau (2026-11-20)

**Warum.** Nach dem Quality-Umbau hing `structureKey` am Live-Governor-Tier → Rebuild-Schleife, sobald die Stadt fertig war.

**Fix.** Structure-Key nur noch Theme + Menü-Qualität + Biom. HexaUrbs-Zusatzoptik (gelbe Linien, Hex-Rand, Küstenband, Wohn-Cluster) wieder entfernt. Quality-Menü-Fixes bleiben.

## HexaUrbs-Lesbarkeit + Grafik-Stufen (2026-11-20)

**Warum.** Tile-Rotation bugte; Grafik-Menü speicherte Stufen falsch und war vom alten Auto/Qualität/Balance-Pfad entkoppelt.

**Grafik.** (Teilweise zurückgenommen — siehe Freeze-Fix.) Quality-UI (Minimal–Ultra, FPS, Akku, Toggles) schreibt durch auf `quality.js`.

## Hinterzimmer + Politur (2026-11-20)

**Warum.** Lobby-Druck ohne neuen Screen; Ernte/Theme/Licht/Ausbau für Abgabe.

**Regeln.** Hinterzimmer-Deals (max. 1, geheim, Frist): Solar/Handel/Ausbau/Wohnen/Elektro-Linie. Deal-Punkte dürfen siegen; Random-Events Contest-cap 9, kein Eigen-Rollenpunktverlust aus Event-Choices. Handel ohne Siegpunkt. Ausbau wieder im Feldmenü.

**Brett/UI.** Partikel: Ressourcen nacheinander nach Launch, Tiles parallel; Theme-Tokens in Overhaul; Lichtkegel auf Straße; Expand-Nadeln weg.

## Abgabe-Politur — Rollenpunkte, Feedback (2026-11-20)

**Warum.** Anfänger brauchen sichtbares Feedback; Sieg darf nicht an Würfel oder toten Zielen hängen.

**Regeln.** Eine Punktart pro Rolle (10 Ziel). Punkte aus Bau/Linie/Handel/Projekt/Ereignis, Flug zum Chip. Assistenz/SAE, Undo, Risk-d100, Spur-UI, Standards-Bar, Draw-Deck raus. Max. 1 Rechenzentrum (offen/geschlossen). Abriss im Feldmenü. Probezeit in Tagen (10/14/18). Events nur ab Risiko 8. Feedback-Regel in DESIGN. Anleitung: Graulstedde-Lore.

**Brett/UI.** Keine Fußgänger/Zebra; nur rechts parken; Scheinwerfer mit Bodenlicht; Parkplatz mit Zufahrt; Produktionspartikel mit Kontrastkreis, Skip neben Handeln.

## UI Rework — Flächen weg, kein Würfel (2026-11-16)

Straßen sind etwas breiter, die Fläche um die Gebäude schrumpft, die Gebäude selbst bleiben. Schilder stehen dichter und nur auf dem Brett. Kurven beginnen vor der Kreuzung und folgen dem Bogen. Ausparken lenkt im S auf die Spur, statt seitlich zu rutschen. Am Rand parkt nur die Spur ins Feld. Parkzeiten und Fahrstrecken sind länger, mehr Autos stehen. Kanten können als Haltestelle oder Parkplatz reserviert werden.

Karten stehen hochkant in drei Blöcken: Titel, Kosten, Effekt. Spieler tragen die gezeichneten Porträts, rund beschnitten. Ziele sind Anweisungen mit Punkten. Darstellung nutzt Flächen für Licht und Untergrund und eine Stufenleiste für die Grafik.

Die Leisten oben, rechts und unten sind keine Flächen mehr. Karten und der Zugknopf schweben. Die obere Reihe skaliert, bis sie in die Breite passt. Sprites auf der Straße sind Mini-Modelle (Busch, Tonne, Bank, je drei Varianten), die Straße hat eine Textur, es fahren mehr Autos und Busse. Der Würfelwurf ist raus: Ertrag ist der feste Basiswert, ein Ereignis kommt bei Risiko ab 8 und heißt beim Namen.

## UI Rework (2026-11-16)

**Branch:** `ui-rework`, von `visual-fix-3` (`f115965`). Nicht nach `main` gemergt.

**Warum.** Ein Zug war eine Notiz. Rollen waren versteckt, Ziele eine Prozentleiter, das Feldmenü ein schwarzer Textkasten, Linien ohne Bild auf der Straße.

**Regeln.** Geheimhaltung aus. Zwei Rechnungen pro Rolle, zusammen 10 Punkte, angezeigt als haben/brauchen. Ausbau, Abriss und offen/proprietär aus dem Zug. Handel ohne Aufpreis, beide Kassen vorher sichtbar. Elektro-Linie +1 Image. Assistenz bleibt die SAE-Leiter und steht an der Linie. Risiko zeigt eine Ursache und die Schwelle. Punkte fliegen von der Ursache zur Rolle. Bericht: [`UI_REWORK_REPORT.md`](UI_REWORK_REPORT.md).

**Präsentation.** Kacheln statt Fließtext. Gesichter im Kreis, auch bei der Übergabe. Graue Props auf unbebauten Feldern. Mehr Straßen-Props über die bestehenden Stufen.

## Visual Fix 3 (2026-11-10)

**Branch:** `visual-fix-3`. Nicht nach `main` gemergt.

**Warum.** Die Stadt wurde bei jedem Klick neu aufgebaut, freie Felder blieben bunt, die Leiste zeigte Ziele doppelt.

**Regeln.** Unverändert. Hot-Seat-Schild bleibt. Oben steht die öffentliche Ausrichtung, nicht das geheime Versprechen. Der genaue Fortschritt bleibt im eigenen Zielpanel; die Ringe an den Chips gehen in 25-Prozent-Schritten.

**Präsentation.** Inkrementeller Neuaufbau, graue freie Felder, Spielerfarbe an eigenen Gebäuden, mehr instanzierte Fahrzeuge, Ressourcenflug, klarerer Würfel, Handfächer, schlankere Ereignisse. Bericht: [`VISUAL_FIX3_REPORT.md`](VISUAL_FIX3_REPORT.md).

## Overhaul 2 — Risiko, Markt, Mobilität, Stadt (2026-11)

**Branch / Stand:** `main`. Rückkehrpunkt: Tag `pre-overhaul-2`.

**Warum.** Risiko war ein Zähler ohne Ursache, Karten eine Leiste, Mobilität ein Stub, die Stadt wirkte leer.

**Regeln.** Abgeleitetes Risiko mit offenem d100, Projektmarkt mit drei Karten, Straßengraph mit Randring, Haltestellen, Busbahnhof, Linien, SAE-Tore, Kapitel und Schlussauswertung. Umwelt aus der Ernte höchstens ±1 pro Zug. Fremde Halte geben Image bis 8. Zahlen und Begründung: [`DESIGN_DECISIONS.md`](DESIGN_DECISIONS.md).

**Präsentation.** Baukasten pro Zone, entsättigte freie Felder, Fahrzeuge mit Spur, Tempo und Elektro-Anteil, Kulisse je Biom, Feldmenü und Projektfächer, Tooltips mit Glossar. Debug hinter `?debug`. Würfelserver `server/app.py`.

**Smoke:** `node tools/sim.js 0`. Bot-Partien: `node tools/sim.js 36`.

## 3.1 — Visuals/UI-Overhaul (2026-10)

**Branch / Stand:** `main` (Merge von `cursor/visuals-ui-overhaul-d004`). Vorheriger `main`: `archive/main-pre-visuals-ui-d004` (`af71e2a`). Freeze 2.1 bleibt `prototype`.

**Warum.** Die WebGL-Stadt wirkte grau/dunkel, die Nacht war kaum spielbar, Laternen und Hitboxen stimmten nicht, die UI fraß Platz vom Brett, Rollen/Ziele und Ressourcen waren schwer lesbar.

**Regeln.** Unverändert gegenüber 3.0 (3 Ressourcen, 4 Spuren, Expand/Ausbau, Hot-Seat, öffentliche Geräte). Kein Balancing.

**Präsentation**
- Biom-Untergrund (Gras/Wüste/Wasser, Pref `nexus-biome`), große Platte, Nebel, Horizontkulisse.
- Tag heller/wärmer; Nacht dunkelblau mit genug Ambient/Mondlicht; Laternen = emissive + Glow + Boden-Lichtpools (keine PointLights).
- Stadtdichte: zonenabhängige Billboard-Props; unkontrollierte Felder schon bebaut; seedbasierte Grünflächen inkl. Teilflächen; Autos in Fahrtrichtung.
- Besitz: klar getrennte Spielerfarben auf der Pad-Fläche, leuchtender Rand, Dach-Akzent; Bebaubarkeit pulsierend; Picking auf flacher Boden-Hitbox.
- Kamera: Polar-/Zoom-/Pan-Clamps, Dämpfung, nicht unter den Boden.
- Layout: 3D-Canvas full-bleed; Topbar/Dock/Tray als halbtransparente Overlays; Dock standardmäßig Schiene, ausklappbar.
- Rollen-Steckbriefe mit SVG-Avataren; Glossar Spur/Stufe/Prozent; Bandwidth-Icon ↑↓; Ressourcen-Flugpartikel zur Wallet.

**Smoke:** `Nexus.runSmokeCheck()`. Cache-Bust `?v=` in `nexus/index.html`.

## 3.0 — WebGL-Stadt, 6 Spieler, Anleitung (2026-09)

**Branch / Stand:** damals `main` (`1427ea0`); jetzt Archiv-Vergleich über `archive/main-pre-visuals-ui-d004` bzw. History. Zusammengeführt aus `cursor/city-3d-board-5bc5`, `cursor/six-player-cast-5bc5`, `cursor/tutorial-mode-c265`. Vorheriger `main`: `archive/main-pre-webgl-cast-5bc5`.

**Warum.** Das SVG-Brett las sich nach Rotation falsch (Malreihenfolge), war auf Laptops zu schwer und fühlte sich wie ein Dorf an. Cast 22.9 braucht sechs Figuren am Tisch. Playtest wollte Erklärung, ohne eine neue `turnPhase`.

**Regeln**
- 2–6 Spieler; ab 4 Personen Hex-Radius 4, Homes fair auf den Ecken.
- Alle gebauten Geräte sind öffentlich (Cloud und lokal). Cloud/lokal bleibt Mechanik (Risiko, Upkeep, lokal %). Rolle, Wallet, Versprechen bleiben privat.
- Wahlversprechen-IDs unverändert, Labels/Unterziele = Charakter-Stand 22.9.

**Präsentation**
- Distrikt = vendored Three.js in `board3d.js` (Volumen, Z-Buffer, Kantenstraßen, Autos Feld→Feld).
- Besitz = Pastell der Spielerfarbe, keine Owner-Ringe. Leitstand zu Zugbeginn unten, Stadt voraus.
- Grafik-Preset Auto/Qualität/Balance/Leistung (`nexus-board-quality`). Orbit: rechts/mittel ziehen; Pan links; Zoom Rad.
- Chrome/Himmel teal statt reinblau. Toasts über dem Tray, nicht über „Zug beenden“.

**Anleitung.** Overlay + Spotlight (`data/tutorial.js`), keine Coach-`turnPhase`. Setup-Button „Anleitung“, Inhaltsverzeichnis, In-Game-Hilfe.

**Smoke:** `Nexus.runSmokeCheck()`.

## 2.2 — SVG-Stadt, Kantenstraßen, Ausbau (2026-09, vor WebGL)

**Branch:** in `archive/main-pre-webgl-cast-5bc5` / älteres `main`. Oneshot + Folgestand nach Playtest.

**Warum.** Flache Hexes mit Icons waren kein Stadtplan. Konzept: Straßen auf Kanten, Verkehr = Gebäude, ein Großbau pro Kachel.

**Was.** Extrudierte SVG-Blöcke, Acker- dann Gewerbe-Rand, Autos auf Hex-Ringen (später durch Kantennetz ersetzt), Feld-Ausbau 0–2, Abriss nur wenn verbunden, Handel = Angebot statt Sofort-Tausch. App-Shell CSS-Grid, Tag/Nacht. Noch 2–3 Spieler, lokale Geräte visuell privat.

## 2.1 — Freeze Prototyp

**Branch:** `prototype` (nicht löschen).

Fünf Ressourcen, alte Zonen, flaches Board. Vergleichsstand vor dem Redesign. Playtest-Stimme: [`PLAYTEST_AENDERUNGSLISTE.md`](PLAYTEST_AENDERUNGSLISTE.md).

## Ältere Archive

| Ref | Inhalt |
| --- | --- |
| `archive/main-pre-visuals-ui-d004` | `main` vor Visuals/UI 3.1 (`af71e2a`) |
| `archive/main-pre-webgl-cast-5bc5` | `main` vor WebGL/Cast/Anleitung 3.0 |
| `archive/playable-pre-graphic` | Spielbar, vor der Stadt-Grafik |
| `archive/v1-gacha` | Frühe Gacha-/Würfel-Lesart |
| `backup/main-pre-overhaul` | `main` vor dem großen Post-Playtest-Overhaul |
| `prototype` | Freeze NEXUS 2.1 — nicht löschen |

Feature-Branches unter `cursor/*` sind Arbeitsstände, keine Releases. Nach Merge gilt `main`.
