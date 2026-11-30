# Timeline nur aus GitHub / Git

Nur Commits aus der Repository-Historie (alle Branches via `git log --all`). Edumaps, Playtest und inhaltliche Element-Erklärungen stehen woanders (`projektdokumentation/`, `aenderungen/element_*.md`).

Erzeugt aus 133 Commits. Autor-Zuordnung: Tom = Commits mit TomKl / Tom-Kloppi; Cursor Agent = Cloud-/Cursor-Agent-Commits unter Toms Repo; NEXUS Agent = lokaler Agent.

Hinweis: Ein Push ist in Git kein eigener Eintrag. Jeder Commit unten gehörte zu einem Push auf GitHub (oder wurde lokal committed und später gepusht). Merge-Commits mit `(#Nummer)` sind gemergte Pull Requests.

## Pull-Request-Merges und Merge-Commits

| Wann (ISO) | Hash | Wer | Nachricht |
| --- | --- | --- | --- |
| 2026-09-18T08:35:35+02:00 | `808a860` | Tom | Merge pull request #5 from Tom-Kloppi/cursor/design-fold-accepted-concept-fbd2 |
| 2026-11-30T17:16:49+01:00 | `bebb353` | Tom | Abgabe-Dokumentation Seminarfach (Ordner abgabe/) (#11) |
| 2026-11-30T17:56:38Z | `3d46b78` | Cursor Agent (über Tom) | Merge origin/main into abgabe timeline branch |
| 2026-11-30T18:58:10+01:00 | `51ac02d` | Tom | Abgabe: Änderungs-Timeline und Beispiel-Elemente (#12) |

## Alle Commits nach Tag

### 2026-09-06 (1 Commit)

| Uhrzeit | Hash | Wer | Commit-Nachricht |
| --- | --- | --- | --- |
| 23:11:05 | `96eba5a` | Tom | Add NEXUS v1 single-player core loop scaffold. |

### 2026-09-07 (11 Commits)

| Uhrzeit | Hash | Wer | Commit-Nachricht |
| --- | --- | --- | --- |
| 18:29:10 | `6a6a5b9` | Tom | Replace Catan dice with gacha tile production and a tabletop UI. |
| 18:59:32 | `c101f35` | Tom | NEXUS 2.1 Phase 1: Hot-Seat-Mehrspieler + Zonen-Fabrik-Mechanik |
| 19:13:13 | `9821f0a` | Tom | NEXUS 2.1 Phase 2: Rollensystem mit climate, privacy, investor |
| 19:26:20 | `7e418cd` | Tom | NEXUS 2.1 Phase 3: Siegbedingungen + Auto-Produktion + Kartensteuerung |
| 19:34:44 | `412decc` | Tom | NEXUS 2.1 Phase 4: 4x4-Board, Home-Tile, Standards, Handel und restliche Rollen |
| 20:27:03 | `0635dcf` | Tom | NEXUS 2.1 Phase 5-6: Kartenstapel, Hex-Board und Hot-Seat-Übergabe |
| 21:34:26 | `f8a341c` | Tom | NEXUS 2.1: Overlay-UI, Dark/Light-Theme und öffentliche Cloud-Geräte |
| 21:35:07 | `a29214f` | Tom | Add transitions.dev agent skills for both machines |
| 21:59:57 | `4688b3d` | Tom | Fold player chips into a hover stack and dock settings in the HUD. |
| 22:05:57 | `d2da9c3` | Tom | Wire leftover metrics into live role play and document the client. |
| 22:47:37 | `b29aed8` | Tom | Slim always-on agent rules to cut duplicate context tokens. |

### 2026-09-15 (2 Commits)

| Uhrzeit | Hash | Wer | Commit-Nachricht |
| --- | --- | --- | --- |
| 14:41:04 | `985f35f` | Tom | Document post-playtest redesign contract for parallel agents. |
| 15:02:35 | `8f74c77` | Tom | Implement post-playtest core: 3 resources, score tracks, zone variants. |

### 2026-09-16 (11 Commits)

| Uhrzeit | Hash | Wer | Commit-Nachricht |
| --- | --- | --- | --- |
| 09:24:09 | `f9be249` | Cursor Agent (über Tom) | Add UPDATE_CONCEPT proposal for post-playtest review. |
| 09:27:09 | `01451e0` | Cursor Agent (über Tom) | Add HexaUrbs as visual reference in the update concept. |
| 12:34:51 | `e1d0815` | Cursor Agent (über Tom) | Clarify Tom's review job and add a same-WLAN multiplayer fork. |
| 19:49:37 | `d8ef2d8` | Cursor Agent (über Tom) | Optimize repo for coding agents: ignore files, lean AGENTS.md, workflow doc |
| 19:52:45 | `571fe00` | Cursor Agent (über Tom) | feat: playable overhaul — day city board, night theme, motion, hygiene |
| 20:48:58 | `9d7cedc` | Cursor Agent (über Tom) | feat(nexus): isometric city board, grid app shell, day/night palettes |
| 21:05:25 | `b90af9f` | Cursor Agent (über Tom) | fix(nexus): fill the dock with one card rhythm, kill the dead space |
| 21:20:11 | `1e9a7f5` | Cursor Agent (über Tom) | fix(nexus): stop the tray clipping hand cards and the coach colliding with toasts |
| 21:28:09 | `5239b5c` | Cursor Agent (über Tom) | feat(nexus): blocked controls explain themselves, tile picker previews the tile |
| 21:35:44 | `c956934` | Cursor Agent (über Tom) | fix(nexus): retire the dead efficiency/privacy effect keys (gate 1 hygiene) |
| 22:20:02 | `123ae84` | Cursor Agent (über Tom) | docs: record isometric city presentation and Gate 1–3 status |

### 2026-09-17 (9 Commits)

| Uhrzeit | Hash | Wer | Commit-Nachricht |
| --- | --- | --- | --- |
| 09:05:28 | `7e42e3d` | Cursor Agent (über Tom) | Merge repo optimisation into visual-quality oneshot. |
| 09:16:24 | `64b5de1` | Cursor Agent (über Tom) | feat(nexus): edge streets, metro tiles, build impact, card clamp |
| 09:16:59 | `194abef` | Cursor Agent (über Tom) | docs: streets on edges, traffic as parcel infrastructure |
| 09:27:46 | `67ca1ff` | Cursor Agent (über Tom) | fix(nexus): keep expand pick labels in sentence case |
| 09:29:40 | `2059540` | Cursor Agent (über Tom) | fix(nexus): win expand-label casing against compact picker rule |
| 11:15:39 | `fa51699` | Cursor Agent (über Tom) | docs(nexus): farmland rim, zone upgrades, demolish, trade offers |
| 11:15:44 | `ded33fa` | Cursor Agent (über Tom) | feat(nexus): zone upgrades, demolish connectivity, trade proposals |
| 11:15:44 | `dce3d17` | Cursor Agent (über Tom) | feat(nexus): extruded buildings, farmland rim, moving cars, 2x2 expand |
| 11:24:26 | `ac1bfe5` | Cursor Agent (über Tom) | fix(nexus): park ponds no longer use removed water colors |

### 2026-09-18 (5 Commits)

| Uhrzeit | Hash | Wer | Commit-Nachricht |
| --- | --- | --- | --- |
| 06:26:53 | `6844071` | Cursor Agent (über Tom) | docs: fold accepted update-concept review into DESIGN |
| 08:35:35 | `808a860` | Tom | Merge pull request #5 from Tom-Kloppi/cursor/design-fold-accepted-concept-fbd2 |
| 07:18:44 | `35247a6` | Cursor Agent (über Tom) | docs: Playtest-Änderungsliste in Interview-Stimme |
| 07:23:23 | `17a5e1f` | Cursor Agent (über Tom) | docs: Konzeptausbau als Basis der neuen Versionen einbinden |
| 07:25:04 | `0fa76c8` | Cursor Agent (über Tom) | docs: Playtest-Änderungsliste nach Interview und Konzeptausbau |

### 2026-09-22 (12 Commits)

| Uhrzeit | Hash | Wer | Commit-Nachricht |
| --- | --- | --- | --- |
| 08:46:01 | `17f5b82` | Cursor Agent (über Tom) | Add a German setup-screen tutorial that spotlights the real UI. |
| 08:58:42 | `27c716f` | Cursor Agent (über Tom) | feat: city masses, upgrade props, and a per-turn board camera |
| 09:01:29 | `30c28f7` | Cursor Agent (über Tom) | fix: label the camera pitch slider from steep to low |
| 09:02:35 | `5498b61` | Cursor Agent (über Tom) | Keep tutorial practice from showing private promises. |
| 12:33:40 | `3bba512` | Cursor Agent (über Tom) | Add tutorial table of contents and in-game help. |
| 12:38:14 | `c1591d7` | Cursor Agent (über Tom) | Fix in-game tippen: keep help card clear of the HUD. |
| 12:55:40 | `7a36f43` | Cursor Agent (über Tom) | feat(city): WebGL district with real volumes, edge traffic, and orbit camera |
| 12:55:52 | `78b2603` | Cursor Agent (über Tom) | fix(city): guard missing WebGL and keep car instances from frustum-culling |
| 12:57:21 | `7f18a08` | Cursor Agent (über Tom) | chore(city): expose a board snapshot helper for visual QA |
| 12:59:24 | `994baef` | Cursor Agent (über Tom) | fix(city): owner curb rings, taller towers, and more visible cars |
| 13:01:23 | `b4e2b19` | Cursor Agent (über Tom) | fix(city): block native context menu and middle-click on the canvas |
| 13:06:02 | `5556669` | Cursor Agent (über Tom) | chore: bump script cache tokens after canvas event guards |

### 2026-09-23 (8 Commits)

| Uhrzeit | Hash | Wer | Commit-Nachricht |
| --- | --- | --- | --- |
| 06:10:38 | `1da3000` | Cursor Agent (über Tom) | fix(city): align car long axis to edge tangent and scatter street dressing |
| 06:19:54 | `831c4f2` | Cursor Agent (über Tom) | feat(city): dynamic board quality presets for laptop WebGL |
| 06:24:06 | `147ac22` | Cursor Agent (über Tom) | fix(city): lay out Grafik quality buttons in a two-column grid |
| 20:10:40 | `e349a18` | Cursor Agent (über Tom) | feat(cast): 2–6 players, public gadgets, Charakter-Stand 22.9 |
| 20:13:01 | `790a4a5` | Cursor Agent (über Tom) | fix(city): align hex ground, pastel owners, and board fog |
| 20:19:11 | `dd4aa48` | Cursor Agent (über Tom) | Merge branch 'cursor/six-player-cast-5bc5' into integrate-webgl-cast-tutorial |
| 20:22:44 | `7a8f9ad` | Cursor Agent (über Tom) | Merge branch 'cursor/tutorial-mode-c265' into integrate-webgl-cast-tutorial |
| 20:28:36 | `1427ea0` | Cursor Agent (über Tom) | fix(tutorial): match public gadget rules after 6p cast merge |

### 2026-09-29 (7 Commits)

| Uhrzeit | Hash | Wer | Commit-Nachricht |
| --- | --- | --- | --- |
| 11:15:37 | `af71e2a` | Cursor Agent (über Tom) | docs: add changelog and one reading path for agents |
| 13:26:11 | `6b794ec` | Cursor Agent (über Tom) | feat(board): Block A — biome plate, brighter look, night lamps |
| 13:28:21 | `72dd28c` | Cursor Agent (über Tom) | feat(board): Block B — city density, green scatter, car facing |
| 13:31:32 | `e87d6ac` | Cursor Agent (über Tom) | feat(board): Block C+D — owner clarity, flat picking, camera clamps |
| 13:35:06 | `a3ce2f5` | Cursor Agent (über Tom) | feat(ui): Block E — full-bleed board overlays and compact dock |
| 13:51:03 | `35b8790` | Cursor Agent (über Tom) | feat(ui): Block F+G — role dossiers, goal glossary, resource FX |
| 14:05:02 | `402abb3` | Cursor Agent (über Tom) | fix(board): Block H — stop WebGL init spam when context fails |

### 2026-10-01 (2 Commits)

| Uhrzeit | Hash | Wer | Commit-Nachricht |
| --- | --- | --- | --- |
| 06:13:41 | `99ebf05` | Cursor Agent (über Tom) | docs: CHANGELOG 3.1, archive pre-visuals main, sync DESIGN |
| 06:13:51 | `a9049da` | Cursor Agent (über Tom) | Merge branch 'cursor/visuals-ui-overhaul-d004' — Visuals/UI 3.1 |

### 2026-11-03 (23 Commits)

| Uhrzeit | Hash | Wer | Commit-Nachricht |
| --- | --- | --- | --- |
| 14:04:44 | `a4ba064` | Cursor Agent (über Tom) | docs: audit the 3.1 board before overhaul 2 |
| 14:04:44 | `90881e4` | Cursor Agent (über Tom) | feat(rules): derive risk, open a project market, and run mobility |
| 14:19:14 | `fcbf284` | Cursor Agent (über Tom) | feat(rules): cap harvest environment and reward linked stops |
| 14:19:22 | `88c51e3` | Cursor Agent (über Tom) | feat(ui): open a field menu, project fan, and hover help |
| 14:19:26 | `c540415` | Cursor Agent (über Tom) | feat(board): fill the city, close the road ring, and drive the lines |
| 14:19:31 | `455e9eb` | Cursor Agent (über Tom) | feat(server): roll dice in FastAPI and serve the board |
| 14:19:31 | `793e491` | Cursor Agent (über Tom) | docs: align the contract and write the overhaul 2 report |
| 14:19:42 | `743567e` | Cursor Agent (über Tom) | chore: ignore Python bytecode from the dice server |
| 14:44:55 | `75b46f9` | Cursor Agent (über Tom) | feat(quality): add tier table, calibration, and a frame governor |
| 14:44:55 | `1208c20` | Cursor Agent (über Tom) | fix(board): keep role reveal light and dispose rebuilt cities |
| 14:44:56 | `52521af` | Cursor Agent (über Tom) | feat(ui): add the graphics menu and drop the unused hand fan |
| 14:44:56 | `fb6776b` | Cursor Agent (über Tom) | docs: record the role-reveal hitch and how to measure it locally |
| 14:04:44 | `1d7c862` | Cursor Agent (über Tom) | feat(rules): derive risk, open a project market, and run mobility |
| 14:19:14 | `440a838` | Cursor Agent (über Tom) | feat(rules): cap harvest environment and reward linked stops |
| 14:19:22 | `4ab88d8` | Cursor Agent (über Tom) | feat(ui): open a field menu, project fan, and hover help |
| 14:19:26 | `7a3e145` | Cursor Agent (über Tom) | feat(board): fill the city, close the road ring, and drive the lines |
| 14:19:31 | `425eca7` | Cursor Agent (über Tom) | feat(server): roll dice in FastAPI and serve the board |
| 14:19:31 | `cdf402d` | Cursor Agent (über Tom) | docs: align the contract and write the overhaul 2 report |
| 14:19:42 | `441d1c2` | Cursor Agent (über Tom) | chore: ignore Python bytecode from the dice server |
| 14:44:55 | `4d5c713` | Cursor Agent (über Tom) | feat(quality): add tier table, calibration, and a frame governor |
| 14:44:55 | `023fd83` | Cursor Agent (über Tom) | fix(board): keep role reveal light and dispose rebuilt cities |
| 14:44:56 | `8a6b757` | Cursor Agent (über Tom) | feat(ui): add the graphics menu and drop the unused hand fan |
| 14:44:56 | `1665907` | Cursor Agent (über Tom) | docs: record the role-reveal hitch and how to measure it locally |

### 2026-11-05 (5 Commits)

| Uhrzeit | Hash | Wer | Commit-Nachricht |
| --- | --- | --- | --- |
| 18:01:00 | `4ce02de` | Cursor Agent (über Tom) | fix(board): yield the city build so the progress bar can move |
| 20:33:04 | `aa83dad` | Tom | Cursor: Apply local changes for cloud agent |
| 20:22:30 | `6d9a778` | Cursor Agent (über Tom) | revert: restore the 3.1 board from before overhaul 2 |
| 18:01:00 | `809d2bc` | Cursor Agent (über Tom) | fix(board): yield the city build so the progress bar can move |
| 20:32:04 | `8afcf84` | Cursor Agent (über Tom) | fix(board): keep hex-edge roads and drop the extra UI column |

### 2026-11-10 (1 Commit)

| Uhrzeit | Hash | Wer | Commit-Nachricht |
| --- | --- | --- | --- |
| 15:14:56 | `e3b5259` | Tom | fix(board): rebuild only the tile that changed |

### 2026-11-16 (3 Commits)

| Uhrzeit | Hash | Wer | Commit-Nachricht |
| --- | --- | --- | --- |
| 12:43:35 | `f115965` | Tom | fix(board): fit junctions and build rings inside the roads |
| 13:20:21 | `75f01a8` | Tom | feat(ui): make a turn readable at the table |
| 20:57:45 | `5ac4f33` | Tom | feat(ui): make the table readable and the city drive itself |

### 2026-11-20 (7 Commits)

| Uhrzeit | Hash | Wer | Commit-Nachricht |
| --- | --- | --- | --- |
| 00:05:49 | `e30198e` | Tom | feat(board): add pedestrians, vivid player colors, and denser start traffic |
| 01:28:56 | `6246b56` | Tom | Abgabe-Polish: Tage-Limit, Rollenpunkte 1A, Konter-Events, SAE raus. |
| 02:05:34 | `048f1fe` | Tom | HexaUrbs-Lesbarkeit, Grafik-Stufen fix, Verkehr/Deals/Risiko-Politur. |
| 02:25:44 | `0011501` | Tom | Lehre, Energie-Dilemma und weichere Kamera für den Abgabe-Stand. |
| 14:05:22 | `449f87c` | Tom | feat(board): Kenney City Kit für Zonen, Props und Straßen. |
| 14:07:12 | `646b040` | Tom | fix(board): Baum-Cluster an Hex-Ecken, nicht in Gebäude/Parkplatz. |
| 14:26:20 | `e9e54f2` | Tom | fix(board): Kenney-Mapping, Scale und Parkplatz/Parkhaus. |

### 2026-11-21 (1 Commit)

| Uhrzeit | Hash | Wer | Commit-Nachricht |
| --- | --- | --- | --- |
| 14:47:25 | `276535e` | Tom | Ship Stadtakte, traffic garages/taxi, and board/UI polish for the abgabe push. |

### 2026-11-24 (6 Commits)

| Uhrzeit | Hash | Wer | Commit-Nachricht |
| --- | --- | --- | --- |
| 02:53:16 | `ab63ea7` | Tom | Ship Abgabe economy: 15 tiles, karma, goals, stall, and win-at-10. |
| 02:58:26 | `5a5451a` | Tom | Add abgabe board screenshots and Dev fillCity for 15 tiles. |
| 03:06:40 | `5062e05` | Tom | Add close-up tile screenshots via Board3D.focusHex. |
| 12:22:02 | `22b934b` | Tom | Add screenshot helper scripts and abgabe-board zip archive. |
| 12:46:25 | `f7557a0` | Tom | Ship Visual Fix: 9 Leitstand devices, windmill GLBs, tray/switches, karma hand cards. |
| 13:03:10 | `ccf55fe` | Tom | Simplify board graphics to three fixed presets (low/medium/high). |

### 2026-11-29 (12 Commits)

| Uhrzeit | Hash | Wer | Commit-Nachricht |
| --- | --- | --- | --- |
| 17:51:54 | `9405a1c` | Tom | Align Markt with Stall-Handel, Speeshain copy, and a tighter start UI. |
| 18:16:26 | `5397a17` | Tom | Document practice week, plain UI language, and agent wave commits. |
| 18:17:55 | `d020e37` | Tom | Add non-scoring practice week as round 1 of 13/17. |
| 18:20:23 | `c400092` | Tom | Guide practice week with stepwise coach beats. |
| 18:21:12 | `53cc99f` | Tom | Align setup choices, footer, and settings rows. |
| 18:21:49 | `25b3d2a` | Tom | Stack character intros vertically without truncating pitches. |
| 18:24:26 | `c595870` | Tom | Rewrite player-facing copy into plain beginner German. |
| 18:25:12 | `083c075` | Tom | Scale HUD and modals so longer beginner text stays readable. |
| 18:26:01 | `04090a7` | Tom | Update Anleitung for practice week and plain language. |
| 20:28:03 | `855f5f8` | Tom | Fix device/build clicks, uniform Leitstand cards, and scrollable repeatable goals. |
| 20:39:31 | `fe6f072` | Tom | Fix role portrait images on the start reveal cards. |
| 21:34:14 | `64fc5d3` | NEXUS Agent (lokal) | WIP: UI waves before smoke pass (cards, goals, topbar, pressure queue, no mountains) |

### 2026-11-30 (7 Commits)

| Uhrzeit | Hash | Wer | Commit-Nachricht |
| --- | --- | --- | --- |
| 01:21:23 | `16c1cfe` | Tom | Mark abgabe-final: UI polish, Kenney tiles, dock/goals/devices, UI-scale. |
| 00:43:02 | `1c6325b` | Cursor Agent (über Tom) | Phase 0 Abgabe: Kontextzusammenfassung und Vorlagen-Inventar |
| 00:48:30 | `56c5a40` | Cursor Agent (über Tom) | Add seminar submission package under abgabe/ |
| 17:16:49 | `bebb353` | Tom | Abgabe-Dokumentation Seminarfach (Ordner abgabe/) (#11) |
| 17:14:53 | `7560954` | Cursor Agent (über Tom) | Add abgabe change timeline and example element docs |
| 17:56:38 | `3d46b78` | Cursor Agent (über Tom) | Merge origin/main into abgabe timeline branch |
| 18:58:10 | `51ac02d` | Tom | Abgabe: Änderungs-Timeline und Beispiel-Elemente (#12) |

## Kurzstatistik

| Monat | Anzahl Commits |
| --- | --- |
| 2026-09 | 66 |
| 2026-10 | 2 |
| 2026-11 | 65 |

| Autor (zugeordnet) | Anzahl Commits |
| --- | --- |
| Cursor Agent (über Tom) | 84 |
| Tom | 48 |
| NEXUS Agent (lokal) | 1 |

Rohdaten: `_git_log_raw.txt` (gleiche Commits, maschinenlesbar).
