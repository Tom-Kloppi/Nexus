# Smoke Pass Report — Laptop-UI

**Branch:** `smoke-pass/laptop-ui`  
**Rollback-Tags:** `pre-smoke-pass-2026-11-29` (vor WIP), `smoke-pass-start` (Start dieser Welle)  
**Merge nach `main`:** erst nach manueller Inspektion.  
**Datum:** 2026-11-29  
**Server:** `http://127.0.0.1:8000/nexus/` (lokaler Static-Server)

Screenshots: [`docs/smoke-screenshots/`](smoke-screenshots/).

---

## 1. Was getestet wurde

### Auflösungen / Zoom
| Modus | Ergebnis | Screenshot |
| --- | --- | --- |
| 1366×768 Setup | Passt, kein Seiten-Scroll | `smoke-setup-1366x768.png` |
| 1366×768 Rollenwahl | Overlay + Dev-Run (vor Fix rechts über Dock) | `smoke-roles-1366x768.png` |
| 1366×768 Spiel | Ziele rechts, kein Page-Scroll; Dock ohne Clip wenn Details zu | `smoke-play-clean-1366x768.png` |
| 1440×900 Spiel | Passt | `smoke-play-1440x900.png` |
| 1920×1080 Spiel | Passt | `smoke-play-1920x1080.png` |
| Browser-Zoom 90 % (`PageScaleFactor`) | HUD+Board lesbar, kein Page-Scroll | `smoke-play-zoom90.png` |
| Browser-Zoom 110 % | dichter, lesbar | `smoke-play-zoom110.png` |
| CSS `body.style.zoom=90%` | **Board leer** (WebGL/CSS-Zoom-Konflikt) — nicht als Browser-Zoom werten | — |

### Phasen / Zustände
- Setup · Dev-Run an · Spiel starten · `role_reveal` · Übungswoche/Bau · Hand+Offene Angebote · Ziele-Dock · Einstellungen-Chrome vorhanden  
- Ereignis-UI über Dev-Run (Dropdown) sichtbar, nicht durchgespielt bis Ende  
- Partner-Trade-Modal bleibt tot (bewusst, Stall-Markt)  
- `node tools/sim.js 0` → `ok`

### Bedienelemente (Maus / Touchpad)
- Setup-Picks, Spiel starten, Weiter nach Rollen, Tray (Geräte/Markt/Überblick/Zug beenden), Dock-Details, Zoom ± / Zentrieren, Dev-Run ziehen  
- Kein Rechtsklick nötig; Board-Zoom auch per Buttons (Mausrad optional in `main.js`)  
- Hilfe-Tooltip: Long-Press ~450 ms / Hover ~280 ms auf `[data-gloss]`/`[data-help]`

---

## 2. Gefunden und behoben (nach Auftragspunkten)

### 1 — Laptop-Bedienbarkeit
- `html/body` und App-Shell: `overflow: hidden` (kein Seiten-Scroll).
- Ziele-Dock: `overflow: hidden` statt Panel-Scroll; Feld/Legende/Markt als `<details>`.
- Kompaktere Zielzeilen unter `max-height: 820px`.
- `.app.is-playing` wird in `Nexus.render` gesetzt.

### 2 — Overlaps / Overflow / Z-Order / Tooltip
- Z-Order zentral in `tokens.css` (`--nx-z-*`); DESIGN aktualisiert.
- Dev-Run-Panel: Default **links**, `z-index: var(--nx-z-dev)`, kein Scroll im Panel-Rahmen.
- Hilfe-Tooltip war global tot (`display: none !important` auf `.nx-tip`) → entfernt; `#nx-tip` gesetzt.
- `#board-hover-tip` absichtlich deaktiviert (ein Hilfe-Tooltip).
- Dock-Tabs-CSS, die Ziele bei Markt-Tab versteckte, entfernt.

### 3 — Redundante UI-Zugänge
Siehe Abschnitt „Zusammengeführt“.

### 4 — Ziele immer sichtbar
- `#dock.dock--goals.is-open` dauerhaft; Toggle nur API/Tutorial (`visually-hidden`).
- Fortschrittsring: Snap auf 25-%-Stufen in `render.js`.
- Bei zugeklappten Details: kein Dock-Clip bei 1366×768 (gemessen).

### 5 — Visuelle Korrektheit
- Legende: „Berge“ aus Stadtrand-Note entfernt (Berge im Board3D bereits abgeschaltet).
- Keine Horizont-Berge in Screenshots.
- Bau-Highlights Pastell/Spielerfarbe und graue Neutralfelder im Live-Board sichtbar; Hex-Glow ohne offensichtliche Kanten-Glitches in den Checks.
- Handkarten UNO-artig (Farbe/Kind) sichtbar.
- **Offen:** Coach-Hinweis (`#table-hint`) kann Handkarten überlagern; Startfeld-Gelb vs. Bau-Rot — genaue Pastell-Zuordnung nicht pixelgenau auditiert.
- **Performance:** Kein Freeze nach Rollenwahl in diesem Pass; FPS nicht instrumentiert. Qualitätsstufen unverändert erreichbar (Darstellung-Panel).

### 6 — Toter Code
- Entfernt: `nexus/js/phone.js` + Script-Tag (keine Caller).
- Temp-Scanner `tools/_dead-scan.js` entfernt falls vorhanden.
- Weitere Kandidaten: siehe „Unsichere Kandidaten“ (nicht gelöscht).

### 7 — Dokumentation
- `docs/DESIGN.md` HUD/Laptop/Z-Order/Tooltip/Farben/Qualität ergänzt.
- `docs/CHANGELOG.md` Eintrag Smoke Pass.
- Dieser Bericht.

---

## 3. Zusammengeführte UI-Zugänge

| Vorher | Nachher | Warum |
| --- | --- | --- |
| Dock-Tabs Ziele / Markt / Feld (injiziert in `ui-overhaul.js`) + Tray-Markt + immer offenes Zielpanel | Tabs entfernt; Ziele immer sichtbar; Stall/Feld/Legende = Details; Tray-**Markt** öffnet Stall-Details | Ein Hauptweg Ziele; Markt = Tray-Button (Shortcut) + Details im Dock |
| `#nx-tip` und `#board-hover-tip` beide als Hover-Tipps (letzterer + erster tot via CSS) | Nur `#nx-tip` aktiv | Ein Hilfe-Tooltip laut Vorgabe |
| Dev-Run standardmäßig rechts über Zielen | Links, ziehbar | Ziele nicht verdecken |

Bewusst belassen: Setup- und HUD-Zahnrad (gleiche Prefs, anderer Kontext). Geräte = Tray-Button **und** Klick Startfeld (Hauptweg Feld, Button als Shortcut).

---

## 4. Entfernter toter Code / unsichere Kandidaten

### Entfernt
- `nexus/js/phone.js` (Scaffolding `#phone-dock`, nie angebunden)

### Unsicher — nicht gelöscht
| Kandidat | Begründung |
| --- | --- |
| Partner-Trade-Modal HTML + `proposeTrade`/`respondTrade` in `state.js` | UI tot; `tools/sim.js` kann Trade-APIs noch brauchen |
| Große SVG-Board-Pipeline in `render.js` (`tileMarkup`/Art-Fns) | Nur Board3D aktiv; Löschen = großer Diff, Risiko für Fallbacks |
| Ungenutzte Kenney-GLBs (~22 Dateien) | Asset-Aufräumen separat; kein Laufzeitfehler |
| `openPressureTargetPicker`, `playHandCard`-Stub, board3d-Hilfen laut Audit | Ohne zweiten Call-Graph-Pass / visuelle Regression nicht angefasst |
| Guide Speichern/Laden | Produkt „keine Persistenz“ vs. live verdrahtet — Design-Frage |

---

## 5. Dokumentationsänderungen und Regelabgleich

### Doku
- DESIGN: Layout-Zonen, kein Scroll, Z-Order, Tooltip, Farben, Qualitätsprefs, Details statt Tabs.
- CHANGELOG: Smoke-Pass-Welle.
- Dieser Report.

### Block „[HIER DIE NEUEN REGELN AUS DEM ANDEREN CHAT EINFÜGEN]“
**Leer gelassen.** Keine zusätzlichen Chat-Regeln zum Abgleich vorhanden. Im Bericht als fehlend markiert — nichts inventiert.

Bekannte, bereits umgesetzte Vor-Regeln aus dem laufenden Redesign (nicht aus dem leeren Block): Druck-Warteschlange nach Produktion, gemischte Stadtakte, Geräte-Copy, Topbar-Reihenfolge, keine Berge — im Spiel/Doku soweit geprüft; Abweichungen siehe Offen.

---

## 6. Offene Punkte und Risiken

1. **Details offen + 8 Ziele** bei 768 px Höhe: Dock kann wieder clippen (`overflow: hidden`), wenn Markt/Feld/Legende gleichzeitig offen — kein Scroll, Inhalt unten abgeschnitten. Risiko bei `localStorage nexus-legend-open`.
2. **Coach `#table-hint`** überlagert zeitweise Hand/Board.
3. **CSS-Zoom** leert WebGL-Board; echtes Browser-Zoom (PageScale) ok.
4. **Markt doppelter Einstieg** Tray + Details-Summary — bewusst als Shortcut; ggf. Tray-Label klären.
5. **Partner-Trade-DOM** und SVG-Board-Leichen bleiben; nächste Aufräumwelle.
6. **FPS/Freeze** nach Rollenwahl: subjektiv ok, nicht gemessen.
7. **Neue Regeln-Block** aus dem Auftrag leer — bei Nachlieferung erneut abgleichen.
8. Merge nach `main` erst nach deiner Inspektion.

---

## 7a. Nachzug UI-Audit ([Explore the NEXUS repo](6ed1c13a-4bed-406d-801b-6a81561c2bde))

Der Audit-Stand war teils vor dem Smoke-Pass. Abgeglichen und nachgezogen:

| Audit-Fund | Status |
| --- | --- |
| Dock collapsible / nicht rechts | bereits behoben (immer sichtbar rechts) |
| Tooltip tot (`showTip` stub / `display:none`) | bereits behoben |
| Dock-Tabs / Doppelwege Markt | bereits behoben |
| Tutorial prüft `body.dock-open` | **nachgezogen** → `dock.is-open` |
| `.modal-shell` z=30 kollidiert mit Topbar | **nachgezogen** → `--nx-z-overlay-backdrop` |
| Topbar/Tray/FAB Hardcode-z | **nachgezogen** → `--nx-z-*` Tokens |
| `.nx-stall-board` Panel-Scroll | **nachgezogen** → `overflow: hidden` |
| Trade-Modal / SVG-Board / Kenney-GLBs | unverändert unsicher (siehe §4) |
| `btn-goal-help-open` tot | belassen (kein HTML-Trigger; harmlos) |

---

## 7. Rollback

```text
git checkout main
git branch -D smoke-pass/laptop-ui   # optional
git checkout pre-smoke-pass-2026-11-29
# oder: git checkout smoke-pass-start
```

Tags sind lightweight und lokal/remote je nach Push-Stand. Kein force-push verwendet.
