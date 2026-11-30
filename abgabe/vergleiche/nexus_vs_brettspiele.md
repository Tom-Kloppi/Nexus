# NEXUS im Vergleich zu Catan, Ticket to Ride und Monopoly

Quellen für NEXUS: `abgabe/_kontext/kontext.md`, `docs/DESIGN.md`. Edumaps-Inspirationen laut Kontext (Original-OCR `edumaps_ocr.txt` im Repo nicht vorhanden). Klassische Brettspiele: nur verbreitete Kernmechaniken; Detailregeln ohne Beleg als „zu prüfen“.

## Übersicht

| Aspekt | NEXUS | Die Siedler von Catan | Ticket to Ride | Monopoly |
| --- | --- | --- | --- | --- |
| Setting / Thema | Fiktive Stadt Speeshain, Smart City, IoT | Inselkolonie, Siedeln & Handel | Eisenbahn-Routen in verschiedenen Regionen | Immobilien & Mietwirtschaft |
| Spielerzahl (Ist) | 2–3, ein Gerät (Hot-Seat) | zu prüfen (klassisch 3–4, Erweiterungen mehr) | zu prüfen (oft 2–5) | zu prüfen (oft 2–8) |
| Sieg | 10 Punkte der **eigenen** Metrik (Rolle); Tiebreak Karma | zu prüfen (typisch 10 Siegpunkte durch Gebäude/Entwicklung) | Meiste Punkte durch fertige Routen / längste Verbindung (Varianten) | Letzter Spieler ohne Pleite; Kapitalmaximierung |
| Ressourcen | Genau 3: Energie, Geld, Daten (Bandbreite); Start 3/3/3 | Fünf Ressourcen (Holz, Lehm, Schaf, Getreide, Erz) | Farbkarten / Lokomotiven (kein klassisches „Drei-Ressourcen“-Economy) | Geld als zentrale Ressource; keine Erntekette |
| Brett / Karte | 15 Hex-Felder + Home, WebGL-Ansicht | Hex-Insel, variabler Aufbau | Kartenrouten auf Karte (Linien zwischen Städten) | Linearer Pfad mit Grundstücken |
| Zufall | Karma-Events (d100), offener Würfel (Server oder lokal markiert) | Würfel bestimmen Rohstoffe pro angrenzendem Hex | Nachziehen aus Deck / Blindzug | Würfel für Bewegung; Ereignisfelder / Karten |
| Bau / Ausbau | Felder in Tabs Strom/Geld/Daten/Sonstiges; ein Großbau pro Kachel | Straßen, Siedlungen, Städte, Entwicklungskarten | Netzwerk aus Waggon-Karten legen | Häuser/Hotels auf Grundstücken |
| Handel | Stall-Handel (öffentliche Slots), Tile-Übertragung, Handkarten | Spielerhandel, Hafen 3:1 / 2:1 | Kein freier Tauschhandel zwischen Spielern im Kern | Verkauf/Auktion nur mit Bank; kein Pflicht-Spielerhandel |
| Direkte Konkurrenz | Offene Ziele, öffentliche Geräte; Konflikt über Felder, Karma, Events | Konkurrenz um Felder und längste Straße etc. | Blockade fremder Routen möglich | Mieten, Zwangshandel (zu prüfen: Regeln je Edition) |
| Besonderheit NEXUS | Cloud vs. lokal am Leitstand; Karma statt separatem Risikometer | Räuber blockiert Produktion | Zielkarten geheim bis Ende (klassisch) | Monopol auf Farbgruppen |

## Mechaniken im Detail (bezogen auf NEXUS)

### Ressourcenwirtschaft

NEXUS reduziert die Ökonomie bewusst auf drei Begriffe, die zum Smart-City-Thema passen. Felder erzeugen Ertrag pro Runde (automatische Ernte zu Zugbeginn). Catan verknüpft Ressourcen stark mit Würfelwürfen und Handel. Ticket to Ride bindet Fortschritt an Kartenlimits und Routenplatzierung. Monopoly trennt Einkommen vor allem über Besitz und Zufall auf dem Pfad.

### Interaktion

NEXUS kombiniert sichtbaren Wettbewerb (öffentliche Rollen-Fortschritte, Geräte auf dem Brett) mit begrenztem direkten Tausch (Stall, Übertragung angrenzender Tiles). Catan lebt vom Verhandeln. Ticket to Ride hat eher indirekte Blockade. Monopoly konzentriert Konflikt auf Zahlungsflüsse bei Feldbegehung.

### Lerneffekt (Seminarfach-Bezug)

| Spiel | Typischer Lerneffekt (allgemein) | Parallele zu NEXUS |
| --- | --- | --- |
| Catan | Verhandeln, Knappheit, Wahrscheinlichkeit (Würfel/Hex) | Knappheit der drei Ressourcen; Karma als sichtbare „Stimmung“ |
| Ticket to Ride | Planen unter Unsicherheit, opportunistische Routen | Projekte und langfristige Metrik-Ziele statt einer Route |
| Monopoly | Zins/Miete-Logik (vereinfacht), Risiko von Engpässen | Geld als Ressource; Events und Karma als unplanbare Schläge |
| **NEXUS** | Trade-offs Cloud vs. lokal, Datenkosten, öffentliche IoT-Geräte | explizit im Leitstand; weniger Abstraktion als reine Immobilienwelt |

## Kurzauswertung

NEXUS nutzt vertraute Brettspiel-Muster (Ressourcen, Bau, Handel, Zufall, punktebasierter Sieg), verankert sie aber im Digital-/Stadt-Thema und im Hot-Seat am einem Bildschirm. Gegenüber Catan fehlt der freie Mehrspieler-Handel am Tisch zugunsten strukturierter Stall-Slots und einer Tutorial-Woche. Gegenüber Ticket to Ride steht kein verdecktes Routenpuzzle, sondern offene Metrik-Ziele pro Rolle im Vordergrund. Gegenüber Monopoly vermeidet NEXUS den reinen Eliminationskreislauf und bindet Ethik/Ereignisse über Karma und Gerätepfade ein.

Offen für die Abgabe: exakte Edumaps-Zitate, warum welche Inspiration gewählt wurde (`features und inspo` nur auf Edumaps, nicht im Repo).