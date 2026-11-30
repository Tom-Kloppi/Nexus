# Kartenliste — NEXUS

Katalog aus den Daten (`stadtakten.js`, `events.js`, `karma-events.js`). Vertrag: [`DESIGN.md`](DESIGN.md).

## Stadtakten (Hand + offene Angebote)

Drei Typen: **Hinweis** (grün, sofortiger Effekt), **Auftrag** (blau, Bauziel + Belohnung), **Druck** (rot, Ziel zahlt oder Karma−).

### Hinweise (Briefing) — 18

| Name | Kategorie | Effekt |
| --- | --- | --- |
| Wärmepumpen-Förderung | Grün | +2 Energie, +1 Karma |
| Fassaden-Solar | Grün | +2 Energie |
| Grünstrom-Deal | Grün | +2 Energie, +1 Geld |
| Speicher-Dispatch | Grün | +1 Energie, +1 Daten |
| Nachtverbrauch | Grün | +1 Energie, +1 Karma |
| Zero-Trust-Zaun | Datenschutz | +1 Karma, +1 Daten |
| Hirn im Gerät | Datenschutz | +1 Karma, +1 Energie |
| Datensparsamkeit | Datenschutz | +2 Karma |
| Auto als Batterie | Mobilität | +1 Energie, +1 Geld |
| Taxi-Leitsoftware | Mobilität | +1 Geld, +1 Daten |
| Alles-Ticket | Mobilität | +1 Geld |
| Mitmach-App | Allgemein | +1 Daten, +1 Karma |
| Campus-Funk | Allgemein | +2 Daten |
| Stadt-Doppelgänger | Allgemein | +1 Daten, +1 Energie |
| Skandal-Notiz | Allgemein | −1 SP, −1 Karma |
| Sozialpflege | Allgemein | +2 Karma |
| Freifeld-Gutschein | Allgemein | +1 Freifeld-Bau |
| Punkte-Schenkung | Allgemein | Anderer Person +1 SP (neu, nicht vom eigenen Konto) |

### Aufträge (Mandat) — 5

| Name | Ziel | Belohnung |
| --- | --- | --- |
| Solar-Auftrag | 2× Solarfarm | +2 Energie, +1 Karma |
| Mobilitäts-Auftrag | 1× E-Taxistand | +2 Geld |
| Daten-Auftrag | 1× Serverfarm | +2 Daten, +1 Karma |
| Ausbau-Auftrag | 2× Feld ausbauen | +2 Geld |
| Grün-Auftrag | 1× Park | +1 Karma, +1 Geld |

### Druckstücke — 4

| Name | Forderung | Alternative |
| --- | --- | --- |
| Datenleck-Vorwurf | 2 Daten | Karma −2 (Zahler: Angreifer +1 Karma) |
| Bürgerhearing | 2 Geld | Karma −2 (Angreifer +1 Karma) |
| Netzengpass-Klage | 2 Energie | Karma −2 |
| Presse-Anfrage | 1 Geld + 1 Daten | Karma −2 (Angreifer +1 Karma) |

**Offene Angebote:** 3 Karten, gemischt nach Typ. Hinweis → sofort ausspielen. Auftrag/Druck → gegen Kosten auf die Hand.

---

## Wochen-Events (Event-Deck)

Normale und Rollen-Events sowie geheime Lobby-Deals. Großereignisse (Blackout / Datenabfluss / Verkehrskollaps) liegen im Pool, werden situativ gezogen.

| Titel | Art |
| --- | --- |
| Kritisches Software-Update | Wahl |
| Stromausfall | Auto (Cloud aus) |
| Datenleck bei ungesicherter Kamera | Wahl (Cloud-Kamera) |
| Daten-Engpass | Wahl |
| Förderprogramm für lokale Hubs | Wahl |
| Grüne Innovationsförderung | Wahl |
| Ausweichmanöver-Update | Wahl |
| Investoren-Anfrage | Wahl |
| Wartungsintervall | Wahl |
| Überproduktion | Wahl |
| Bürgeranhörung | Wahl |
| Protokoll-Zoff | Wahl |
| Regen-Dilemma (Öko) | Rollen-Wahl |
| Hacker-Alarm | Rollen-Wahl |
| Handelstag | Rollen-Wahl |
| Technik-Demo | Rollen-Wahl |
| Bürgerversammlung | Rollen-Wahl |
| Spurstreit | Rollen-Wahl |
| Skandal-Schlagzeile | Wahl |
| Presse-Deal | Wahl |
| Baustellen-Blockade | Wahl |
| Bürgerprotest | Auto |
| Solar-Lobby | Geheimer Deal |
| Makler-Tipp | Geheimer Deal |
| Bauausschuss | Geheimer Deal |
| Wohnungsinitiative | Geheimer Deal |
| Elektro-Sponsor | Geheimer Deal |
| Großereignis: Netzblackout | Major |
| Großereignis: Datenabfluss | Major |
| Großereignis: Verkehrskollaps | Major |

---

## Karma-Events (Zugbeginn)

### Generisch

| Titel | Polarität |
| --- | --- |
| Sonniges Bürgerwetter | gut |
| Bürgerversammlung | gut |
| Lieferengpass | schlecht |
| Gerüchteküche | schlecht |

### Charakter-Pools

| Figur | Events |
| --- | --- |
| Mira (Klima) | Fördergeld Wind, Protest gegen Kohle, Park-Initiative |
| Isa (Privacy) | Sicherheitsaudit, Leak-Abwehr, Verwaltungs-Reform |
| Maria (Finance) | Investorenpitch, Steuerdeal, Großauftrag |
| Jürgen (Innovation) | Tech-Demo, Atom-Moratorium, Fabrik-Automatisierung |
| Thomas (Image) | Presse-Tour, Nachbarschaftsfest, Wohnkampagne unter Druck |
| Heinz (Comfort) | Pendler-Petition, Solar auf Dächern, Taxi-Konzession |

### Extreme

| Titel | Wann |
| --- | --- |
| Stadtweite Anerkennung | sehr gutes Karma |
| Leak / Erpressung | sehr schlechtes Karma |
