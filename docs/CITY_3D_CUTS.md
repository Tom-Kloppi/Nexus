# Stadt-3D — Schnitte (umkehrbar)

Präsentation. Vertrag: [`DESIGN.md`](DESIGN.md). Geschichte: [`CHANGELOG.md`](CHANGELOG.md) 3.0 → 3.1. Gemergt nach `main`. Vor-3.1: `archive/main-pre-visuals-ui-d004`.

## Stack

Three.js r158 vendored (`nexus/vendor/three.min.js`). Szene `nexus/js/board3d.js`. HUD `render.js`. Klicks: Raycast. Ein RAF-Loop — keine CSS-`offset-path`-Flotte.

Sichtbarkeit: **alle** gebauten Gadgets (`Nexus.boardGadgetsFor`).

## Kenney-Packs (vendor)

Unter `nexus/vendor/kenney/`: Commercial, Industrial (inkl. shipping-container-a/b/c), Suburban, Car Kit, Graveyard (Mauer/Props), **Train Kit** (Tracks, Loks, Waggons + Textures). LICENSE je Pack mitziehen.

Katalog-Keys: `tileId|0` / `tileId|1` in `kenney-buildings.js` (nicht nur grober `type`).

## Ausbau / Geräte-Meshes

| Feld (`tileId`) | Stufe 0 | Stufe 1 (eine Ausbaustufe) |
| --- | --- | --- |
| Wohnen `data-residential` | Commercial L | Commercial J |
| Leitstand `home` | Skyscraper E | gleiches Gebäude + Bäume drum herum |
| Solar `energy-solar` | Portrait-Gruppe | zwei Gruppen |
| Wind `energy-wind` | windmill-low (Yaw −90°) | windmill ×2 (Yaw −90°) |
| Kohle `energy-coal` | Industrial N | Industrial M |
| Atom `energy-nuclear` | Industrial R + 1× chimney-large | R + 2× chimney-large + water-tower |
| E-Taxi `data-taxi` | Industrial O | Industrial Q |
| Server `data-server` | Skyscraper A | Skyscraper B |
| Verwaltung `data-admin` | Skyscraper C | Skyscraper D |
| Kleinunt. `commerce-small` | Commercial C | Commercial E (größer) |
| Großunt. `commerce-large` | Commercial F | Commercial M |
| E-Taxi `data-taxi` | Industrial O (~70 %) | Industrial Q (~70 %) |
| Fabrik `commerce-factory` | Industrial K | Industrial G (größer) |
| Park `misc-park` | 3 Katalog-Bäume | 6 Katalog-Bäume |
| Recycling `commerce-recycle` | Brick-Mauer-Ring + Tor + Schrott (kein Haus) | dichter Ring + mehr Schrott + Müllwagen |
| Bahnhof `misc-station` | 3× `railroad-straight`; Loco A-B-C, Carriage-Zug, Bullet A-B-C (ohne Mauern) | breitere Spur, extra B/Carriage |
| Lager `misc-yard` | Industrial S | S mittig + Container-Stack davor |
| Filler | Suburban-Häuser (**keine** Filler-Bäume auf Tiles) | — |
| Straßen | Kenney Laterne + Schilder (unverändert) | — |

| Gerät | Modell | Wo |
| --- | --- | --- |
| `camera` | Mast mit Linse | Wohnen, Leitstand, DC |
| `lock` | Türplatte | Wohnen, Leitstand, DC |
| `shutters` | Fassadenlamellen | Wohnen |
| `hems` | Dachknoten | Wohnen |
| `hub` | Funkmast | Leitstand |
| `storage_battery` | Schrank | Solar, Umspannwerk |
| `v2x` | Schüssel | Verkehr |
| `charger`, `charging_network` | extra Ladesäule | Verkehr |

## Cuts

1. Keine neuen Geräte-IDs, keine 4. Ausbaustufe, keine Voll-GLTF-Bibliothek — nur wenige vendored Kenney-`.glb` (Commercial/Industrial) laut DESIGN.
2. Thermostat / Peak-Load keine Extra-Meshes.
3. Hub nicht auf jedem Wohnfeld.
4. Gadgets bleiben Spieler-Inventar; Modelle nur Lesehilfe.
5. Keine CSS-Autos, keine Per-Hex-Straßenringe.
6. Kein zweites Hochhausquartier pro Hex.
7. Ampeln keine Spielregel.
8. Keine PointLights pro Laterne.
9. Kein Acker im Spielfeld.

Rückbau: `archive/main-pre-webgl-cast-5bc5` (SVG-Stadt) bzw. Commit vor der Cut-Notiz.
