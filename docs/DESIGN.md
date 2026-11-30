# NEXUS — Ziel-Design (Abgabe)

**Diese Datei ist Vertrag.** Code und `docs/GAME.md` folgen ihr. Abweichungen = Bug. Wellen: [`CHANGELOG.md`](CHANGELOG.md).  
**Freeze:** Branch `prototype` = 2.1. Charaktere: [`CAST_22_9.md`](CAST_22_9.md).  
**Abgabe-Stand:** Tag `abgabe-final` (2026-11-30) — danach nur kleine Fixes / Modell-Politur, keine stillen Regeländerungen.

**Grafik:** Straßen auf Kanten; WebGL Three.js vendored; Kenney-`.glb` unter `nexus/vendor/kenney/`.

---

## Setting

Hot-Seat **2–3** Personen, ein Gerät. Sechs Charaktere im Pool (Zufall). Rollen, Kassen, Ziele, Fortschritt **öffentlich**.  
Probephase: **12 Wochen** (3 Monate) oder **16 Wochen** (4 Monate). Setup-Labels: „3 Monate · 12 Wochen“ / „4 Monate · 16 Wochen“.  
Nur wer sein **Ziel** (eigene Metrik) erfüllt, kommt als Bürgermeisterin in Betracht — deshalb zählen nur Punkte der eigenen Metrik.

Flavor (Stadt Speeshain, #GGW, Günter Grottgrüber): [`KONZEPTPAPIER.md`](KONZEPTPAPIER.md) — **kein Regelvertrag**.

---

## Sprache (UI)

Spielertexte in **einfachen Sätzen** oder kurzen Stichpunkten. Kein Fachjargon ohne Erklärung. Texte setzen kein volles Spielverständnis voraus — Anfänger am Tisch sind der Normalfall.

---

## Sieg

- **10 Siegpunkte** der **eigenen** Metrik (`eco` / `trust` / `finance` / `innovation` / `image` / `comfort`).
- Check nach voller **Woche**; am Limit: höchste eigene Punktzahl; **Tiebreak = höheres Karma**. Fallback wenn `newRound > maxRounds`.
- Contest/Skandal: der **10.** eigene Punkt kommt nicht aus Kontern (Cap bei 9).
- Overlay-Anleitung (`data/tutorial.js`) bleibt (keine eigene `turnPhase`).

### Metrik-Farben

| Key | Label | Farbe |
| --- | --- | --- |
| eco | Öko | Grün |
| trust | Verlässlichkeit | Rot |
| finance | Finanz | Gelb |
| innovation | Innovation | Weiß |
| image | Sozial | Blau |
| comfort | Komfort | Braun |

Spielerfarben (Rollenreihenfolge): Grün, Rot, Gelb, Weiß, Blau, **Dunkelbraun** (Heinz Kohle).

---

## Ressourcen

Genau 3: `energy`, `money`, `bandwidth` (Label **Daten**). Start 3/3/3.

---

## Karma (−5…+5)

Ersetzt Risiko. Start 0. Beeinflusst Event-Chancen zu Zugbeginn und Tiebreak.

| Karma | Event |
| --- | --- |
| −1…+1 | keines |
| ±2 | 25 % gut/schlecht |
| ±3 | 50 % |
| ±4 | 100 % |
| +5 | extremes Gut (große Ressourcenspende) |
| −5 | extremes Schlecht (Leak/Blackmail bei Siegversuch → 9 SP; solange −5 effektiver Malus) |

Ablehnen von Übertragung/Auftrags-/Event-Angeboten: **Karma −1** oder Ressourcenstrafe.

---

## Felder (15 + Home)

Bau-Tabs: **Strom / Geld / Daten / Sonstiges**. Katalog: `nexus/js/data/build-tiles.js` (autoritative Zahlen).

**WE-Annahmen (Balance):** `w_E = w_G = w_D = 1`; Karma ±1 ≈ 2 WE Oneshot. Synergie nur erwartet/gedeckelt (Fabrik-Nachbar, Großunt.-Kurve). Rollen A–D und Lanes nahe bei H≈8–12; Portfolios innerhalb ε_p (Park-Pakete früher/günstiger, Bulk-Pakete teurer — kein Best-in-Slot).

| ID | Kosten | Ertrag / Hinweis |
| --- | --- | --- |
| `energy-wind` | 2E 2G | +2E |
| `energy-nuclear` | 3E 5G 2D | +3E, Karma−1 |
| `energy-coal` | 2E 4G 1D | +3E, Karma−1 |
| `energy-solar` | 2E 2G 1D | +2E |
| `commerce-small` | 2E 2G | +2G |
| `commerce-large` | 3E 5G 2D | +3G (Reife-Kurve) |
| `commerce-factory` | 2E 3G 1D | +2G (+Wohn-Nachbar, Cap) |
| `commerce-recycle` | 2E 2G 1D | +1G +1E |
| `data-residential` | 2E 2G | +2D |
| `data-server` | 3E 5G 3D | +3D |
| `data-taxi` | 2E 2G 1D | +4G, Upkeep −1E −1D |
| `data-admin` | 2E 2G 1D | +2D, Karma+1 |
| `misc-park` | 2E 3G | — (kein Primary), Karma+1 |
| `misc-yard` | 2E 3G | +1G |
| `misc-station` | 3E 4G 2D | +1G +1D |

- Strom: Wind (eco), Atom (innovation), Kohle (trust), Solar (comfort)
- Geld: Fabrik (innovation), Kleinunternehmen (image), Großunternehmen (finance), Recycling (eco)
- Daten: Wohnen (image), Serverfarm (finance), E-Taxistand (comfort), Verwaltung (trust)
- Sonstiges: Lager (comfort+finance), Bahnhof (innovation+trust), Park (eco+image)

Kein Buslinien-System. Kein Datenzentrum-Limit / Offen-Zu / „Wohnen ohne DC = 0“.  
Ausbau eine Stufe. Abriss wenn Netz verbunden. Metrik-eigene Tiles im Menü **grün**. Aktionen mit SP zeigen Badge (Farbe + Anzahl).

**Nachbarschaft:** einmal/Zug neben Fremdem → Sozial-Flavor / Karma-Hooks laut State (kein altes Risiko-Shock).

---

## Dauerziele & Aufträge

Dauerziele (eigene Metrik): same3, build5, upgrade3, neighbor3, karma4/5 halten, trades3, gift1 — siehe `STANDING_GOALS`.  
Alle Dauerziele sind **wiederholbar** (Zähler resetten nach Erreichen; Karma-Halten vergibt/entfernt bei Schwellenwechsel).  
Sonderaufträge: max 1 aktiv, Restwochen, Ablehnen kostet. Spenden unwiderruflich per Button.

---

## Tile-Übertragung

Angrenzend anfragbar. Eigentümer: **Schenken** (Geber +1 SP wenn Metrik passt) oder **Verkauf** zum Originalpreis. Ablehnen kostet.

---

## Stall-Handel (Hay Day)

- 3 öffentliche Slots pro Person („ich gebe / ich will“: Ressourcen und/oder 1 own-SP).
- Eigenen Zug: Slots beliebig setzen.
- Fremde Annahmen: max **2/Zug**, **sofort**, ohne Bieter-Bestätigung.
- Ersetzt den alten Partner-Bestätigungs-Handel.

---

## Handkarten / Offene Karten

Limit 7. Katalog: [`KARTEN_LISTE.md`](KARTEN_LISTE.md).  
**Offene Karten (3):** gemischt Erlass / Auftrag / Skandal aus **demselben** Innovations-/Akten-Stapel wie die Hand. Pro Zug höchstens **eine** offene Karte nehmen. Erlass → sofort ausspielen (Kosten + Effekt) mit Ausspiel-Animation. Auftrag/Skandal → gegen Kosten auf die Hand (ebenfalls mit Animation). Nachziehen in die Auslage kommt vom gleichen Stapel.  
**Hand:** beliebig viele Karten ausspielen (in der Bauphase). Über den Mülleimer am Nachziehstapel kannst du eine Handkarte **ablegen** (ohne Effekt, zurück auf den Ablagestapel).  
**Ziehen:** automatisch zu Zugbeginn (nach Ernte) vom Stapel auf die Hand, mit kurzer Zieh-Animation — kein manueller „Akte ziehen“-Button.  
Typen: **Erlass**, **Auftrag**, **Skandal** (keine Themen-Badges). Interne Keys bleiben `briefing` / `mandate` / `pressure`.  
**Skandal:** Beim Ausspielen Ziel wählen; die Antwort kommt erst zu Beginn des Ziel-Zugs **nach der Produktion**, mehrere Skandale nacheinander.  
**Punkte-Schenkung (Erlass):** Beim Ausspielen Ziel wählen; die Person erhält **+1 SP** der eigenen Metrik. Der Punkt wird **neu vergeben**, nicht vom Konto der spielenden Person abgezogen.  

**Ereignisse (Events)** bleiben **getrennt**: eigener Event-Stapel, Karma-Wurf zu Zugbeginn → Modal mit Wahl. Sie werden **nicht** in Erlass/Auftrag/Skandal einsortiert und nicht mit dem Hand-/Offene-Karten-Stapel gemerged.

---

## Zug (Woche)

1. Karma-Event-Wurf  
2. Ernte automatisch  
3. Bau / Ausbau / Abriss / Karten / Stall / Übertragung  
4. Auftrags-Buttons  
5. Zugende → nächste Person; nach allen: Woche+1, Fristen (nur Wertungswoche), Siegcheck (nur Wertungswoche)

---

## Geräte / Leitstand

Am **Kontrollbüro** (UI: Geräte am Startfeld). 9 Geräte-IDs, öffentlich (Cloud und lokal).  
**Cloud:** günstiger Einstieg, laufende **Datenkosten**, höheres Karma-/Event-Risiko, Innovation-Flavor.  
**Lokal:** höhere Kosten, keine laufenden Datenkosten, Karma+/Verlässlichkeit beim Bau, läuft bei Cloud-Ausfall weiter.  
Upgrade Cloud→Lokal = Differenzkosten.

**Pfade** (Stufe n braucht Stufe n−1 gebaut, Modus egal):

| Pfad | Stufe 0 | Stufe 1 | Stufe 2 |
| --- | --- | --- | --- |
| Wohnklima | `thermo` | `hems` | `facade` |
| Sicherheit | `camera` | `lock` | `edge` |
| Mobilität / Stadt | `charger` | `ledger` | `lab` |

Daten: `nexus/js/data/devices.js`. Flavor: [`KONZEPTPAPIER.md`](KONZEPTPAPIER.md).

---

## HUD / Laptop-Bedienung

Kein Seiten-Scroll und kein Panel-Scroll im Spiel (`html/body` und Dock `overflow: hidden`). Inhalte, die nicht passen, werden kompakter oder als `<details>` eingeklappt — nicht scrollbar. Touchpad-tauglich: keine Rechtsklick-Pflicht, kein Mausrad zwingend, keine Hover-only-Aktionen ohne Klick-/Long-Press-Ersatz.

Viewport-Zonen:

| Zone | Inhalt |
| --- | --- |
| Oben | Eine Topbar: Brand/Wochen · Ressourcen · Karma/Punkte · Charakter-Chips · Hilfe/Einstellungen |
| Links unten | Offene Karten + Handkarten + Ziehstapel (`#nx-card-dock`, UNO-ähnliche Karten) |
| Rechts | Ziele-Panel unten angedockt an die Aktionsbuttons, nur so hoch wie nötig; Markt / Landnutzung als `<details>` |
| Unten rechts | Geräte · Markt (öffnet Stall-Details) · Überblick · Zug beenden · Brett/Produktion |

Ziele: Fortschrittsring in 25-%-Stufen (`#goal-total-ring`). Feld-Inspektion-Tab entfernt. Markt aufgeklappt bekommt dynamisch mehr Höhe.

Z-Order (Tokens `--nx-z-*` in `tokens.css`): Board 1 → Tray 20 → Dock 25 → Topbar 30 → Guide 35 → Overlay 50/51 → Event 55 → Card-Play 60 → FX 70 → Tooltip 72 → Tutorial 80 → Dev 85.

Tooltip: genau ein Hilfe-Tooltip `#nx-tip` (Klasse `.nx-tip`), Verzögerung ~280 ms Hover / ~450 ms Long-Press (Touchpad), verschwindet bei Leave. `#board-hover-tip` bleibt im DOM, ist aber deaktiviert (`display: none`).

Tastatur: `?` / `Shift+/` = Spielerklärung; Escape schließt Overlays/Tutorial; Pfeile/Enter in Anleitung. Häufige Aktionen sonst über Tray-Buttons (ein Hauptweg + optional Shortcut).

Farben: Spielerfarben siehe oben. Unbebaute Felder grau (inkl. Props/Gras); Besitz = Pad/Rim in Spielerfarbe; Bau-Auswahl = Pastell-Highlight der Spielerfarbe. Ressourcenfluss: Gewinn grün, Verlust rot (FX-Chips). Board zeichnet nur betroffene Felder neu (kein Full-Redraw außer Sync-Pfad).

Grafik-Qualität: Pref `nexus-board-quality` = `low` / `medium` / `high` (Darstellung-Panel); steuert Board3D-Budget. Weitere Prefs: `nexus-theme`, `nexus-ui-scale`, `nexus-cam-pitch`, `nexus-biome`.

## Visuals / Dependencies

- Board: vendored Three.js + Kenney-`.glb` unter `nexus/vendor/`. Keine Umgebungsobjekte (Berge/Horizont-Dressing).
- **HUD / Setup:** UI-Hilfsbibliotheken erlaubt (vendored unter `nexus/vendor/` und/oder dokumentierter schlanker Build), solange Spielregeln DOM-frei in `state.js` bleiben. Neue Abhängigkeit kurz in CHANGELOG/DESIGN nennen; nach JS/CSS `?v=` erhöhen.

---

## Was bewusst fehlt

Koalition, Material-Transport, Online-Multiplayer, Catch-up.

## Agent-Ownership

Siehe `AGENTS.md`. Regeln nur `state.js` (+ risk/mobility/projects/arc ohne DOM). Nach JS/CSS `?v=` in `index.html`. Nach abgeschlossener Arbeitwelle committen und pushen.
