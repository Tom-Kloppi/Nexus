# Pitch — Leitstand-Pfad (Progression + Geräte)

**Status:** übernommen in DESIGN „Geräte / Leitstand“ und spielbar (Welle 2026-11-28).  
Vertrag: [`DESIGN.md`](DESIGN.md). Ist: [`GAME.md`](GAME.md). Daten: `nexus/js/data/devices.js`, UI: `nexus/js/ui/devices.js`.

## Idee (umgesetzt)

Progression gehört nicht in die Hand, sondern in das **Gerätssystem am Leitstand**. Drei Pfade aus den bestehenden 9 IDs; Cloud/Lokal bleibt die Kernentscheidung.

## Pfade

| Pfad | Stufe 0 | Stufe 1 | Stufe 2 |
| --- | --- | --- | --- |
| Wohnklima | `thermo` | `hems` | `facade` |
| Sicherheit | `camera` | `lock` | `edge` |
| Mobilität / Stadt | `charger` | `ledger` | `lab` |

## Abgrenzung Stadtakte

| | Stadtakte | Leitstand-Pfad |
| --- | --- | --- |
| Ort | Hand / Ausschreibungen | Geräte-Modal |
| Thema | Mandate, Briefings, Druck | Tech-Unlocks |
| Tempo | Zug/Akte | Gebäude-Lebenszyklus |

## Offen (Phase 2)

Event-Gewicht nach Anzahl Cloud-Geräte; Mini-Prognose „bei Stromausfall: X Cloud tot“.
