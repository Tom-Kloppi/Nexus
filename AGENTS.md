# AGENTS.md — NEXUS

Anleitung für Coding-Agents. Workflow: [`docs/AGENT_WORKFLOW.md`](docs/AGENT_WORKFLOW.md). Geschichte: [`docs/CHANGELOG.md`](docs/CHANGELOG.md).

## Zuerst lesen

1. **Hard constraints:** `.cursor/rules/nexus.mdc` (immer geladen).
2. **Vertrag:** [`docs/DESIGN.md`](docs/DESIGN.md) — bei Konflikt gewinnt DESIGN.
3. **Ist-Regeln:** [`docs/GAME.md`](docs/GAME.md) — nur wenn Verhalten unklar.
4. **Geschichte / Wellen:** [`docs/CHANGELOG.md`](docs/CHANGELOG.md).
5. **Ownership-Phasen:** [`docs/AGENT_PLAN.md`](docs/AGENT_PLAN.md).
6. **Figuren-Labels:** [`docs/CAST_22_9.md`](docs/CAST_22_9.md) — kein zweiter Vertrag.
7. **Flavor / Spielerklärung:** [`docs/KONZEPTPAPIER.md`](docs/KONZEPTPAPIER.md) — Speeshain, Setup-/Event-/Sieg-Copy; PDF unter `docs/concepts/` nur bei Bedarf. **Nicht über DESIGN.**
8. **Playtest-Briefing:** [`docs/PLAYTEST_AENDERUNGSLISTE.md`](docs/PLAYTEST_AENDERUNGSLISTE.md) — Teaser/Todo, nicht über DESIGN.
9. **Concept-Review:** [`docs/UPDATE_CONCEPT.md`](docs/UPDATE_CONCEPT.md) — Begründung; Grafik-Nachzüge (Kanten-Straßen, Verkehr = Gebäude, später WebGL) nicht ausspielen.
10. Motion-Skills (`.agents/skills/`) nur bei Animations-Aufgaben.

Nicht laden: PDFs unter `docs/concepts/` außer Copy/Layout aus dem Konzeptpapier verlangt — dann zuerst `docs/KONZEPTPAPIER.md`.

## Was das ist

Hot-Seat Smart-City (2–3 Spieler, ein Gerät; 6 Charaktere im Pool). Einstieg `nexus/index.html`. **`prototype`** = Freeze 2.1. **`main`** = Redesign ab 3.0, Visuals/UI ab 3.1 (CHANGELOG). Vor-3.1: `archive/main-pre-visuals-ui-d004`.

## Ownership

| Datei | Darf | Darf nicht |
| --- | --- | --- |
| `nexus/js/state.js` | Spiellogik | DOM, Three |
| `nexus/js/render.js` | DOM/HUD, Anleitung-Chrome | Regeln |
| `nexus/js/board3d.js` | Distrikt-WebGL | Regeln, App-Shell-Layout |
| `nexus/js/main.js` | Events, `commit()` | Lange Regelblöcke |
| `nexus/js/roles.js` | Versprechen, `computeRoleProgress` | Geräte bauen |
| `nexus/js/data/*.js` | Konstanten, Daten, Tutorial-Copy | Ablauf steuern |
| `docs/DESIGN.md` | Nur explizite Design-Änderung | Nebenbei umschreiben |
| `docs/CHANGELOG.md` | Neue spielbare Welle dokumentieren | Regeln erfinden |
| `AGENTS.md`, `.cursor/rules/**` | Agent-Doku / Constraints | Spielregeln erfinden |

`window.Nexus`. Script-Reihenfolge in `nexus/index.html` nicht brechen (`vendor/three.min.js` vor `board3d.js`).

## Architektur

`main.js` → Regel in `state.js` (plus `risk.js`, `mobility.js`, `projects.js`, `arc.js`, ohne DOM/Three) → `Nexus.render` in `render.js` (Distrikt: `Nexus.Board3D.sync`). Würfel: `server/app.py` oder lokal markiert. Smoke: `node tools/sim.js 0`.

## Konventionen

- UI: Deutsch, einfache Sätze/Stichpunkte für Anfänger (siehe DESIGN „Sprache“).
- Prefs: `nexus-theme`, `nexus-ui-scale`, `nexus-cam-pitch`, `nexus-board-quality`, `nexus-biome`.
- Nach JS/CSS: `?v=` in `nexus/index.html` erhöhen.
- Gewinner / Ressourcen / Zonen / Sichtbarkeit: nur DESIGN, nicht hier.

## Git-Wellen

Nach **jeder abgeschlossenen Arbeitwelle** (sinnvoller Meilenstein: Verträge, Feature, UI-Pass, Copy): lokal **committen und pushen**. Viele kleine Wellen statt einem Monster-Commit. Kein force-push; keine Secrets; keine leeren Commits. Explizite Nutzer-Anweisung zum Commit ist **nicht** nötig, wenn die Welle fertig ist.

## UI-Libraries

HUD-/Setup-Hilfsbibliotheken sind **erlaubt** laut DESIGN „Visuals / Dependencies“ (vendored unter `nexus/vendor/` und/oder dokumentierter schlanker Build). Spielregeln bleiben DOM-frei in `state.js`. Board: weiter vendored Three.js + Kenney. Online-Multiplayer, Accounts, Persistenz, Test-Frameworks nur nach expliziter Anfrage.

## Nicht bauen ohne explizite Anfrage

Online-Multiplayer, Accounts, Persistenz, Voll-GLTF-Bibliothek jenseits DESIGN. Lücken in DESIGN unter „fehlt“.

## Fallen (Hot-Seat)

- `isHotSeatShield`: kein Leak von Rolle, Wallet, Versprechen.
- Alle gebauten Geräte öffentlich; `Nexus.boardGadgetsFor`.
- Produktion zu Zugbeginn; 2p- und 5–6p-Skalierung in `roles.js`.
- Daten aus Wohnen ohne eigenes Datenzentrum = 0; DC-Limit je 7 eigene Felder.
- Anleitung = Overlay, keine neue `turnPhase`. Übungswoche = `round === 1` + Coach, keine eigene Phase.
