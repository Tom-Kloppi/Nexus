# Cloud vs. lokal — Spielmechanik und technische Auslieferung

Zwei Bedeutungen im NEXUS-Projekt: (A) **in-game** Cloud- vs. Lokal-Geräte am Leitstand; (B) **technisch** Spielauslieferung und Würfelquelle (FastAPI-Server vs. reiner Datei-Server). Quellen: `docs/DESIGN.md` (Geräte / Leitstand), `server/app.py`, `README.md`, `abgabe/_kontext/kontext.md`.

## A. Cloud vs. lokal im Spiel (Geräte-Regel)

| Kriterium | Cloud-Gerät | Lokal-Gerät |
| --- | --- | --- |
| Einstiegskosten | Günstiger | Höher |
| Laufende Kosten | Daten-Upkeep (Bandbreite) | Kein Daten-Upkeep |
| Karma / Ereignisse | Höheres Risiko negative Events; Innovation-Flavor | Karma+ / Verlässlichkeit beim Bau |
| Ausfallverhalten | Cloud-Effekte können entfallen (Kontext: Strom-/Cloud-Ausfall in älteren Entscheidungen; Ist laut DESIGN: Lokal „läuft bei Cloud-Ausfall weiter“) | Unabhängiger vom Cloud-Dienst |
| Upgrade | Cloud → Lokal = Differenzkosten | — |
| Sichtbarkeit | Alle 9 Geräte-IDs öffentlich (unabhängig vom Modus) | Gleich |

**Pfade (Stufe n braucht n−1, Modus egal):**

| Pfad | Stufen-Beispiele (IDs) |
| --- | --- |
| Wohnklima | thermo → hems → facade |
| Sicherheit | camera → lock → edge |
| Mobilität / Stadt | charger → ledger → lab |

Daten: `nexus/js/data/devices.js`. Die Wahl ist kein reines Optimierungsrätsel: laut CHANGELOG soll Cloud nicht dauerhaft „immer günstiger“ wirken, sondern Trade-offs lesbar machen.

## B. Technisch: Server vs. lokal im Browser

| Aspekt | Mit Würfelserver (`uvicorn server.app:app`) | Nur lokaler HTTP-Server (`python3 -m http.server` in `nexus/`) |
| --- | --- | --- |
| Auslieferung | FastAPI mountet `nexus/` als Static Files | Statische Dateien direkt |
| Würfel | `/api/roll` oder WebSocket `/ws`; Quelle `server` | Fallback im Client nach Timeout; Quelle `local` |
| Transparenz | Spiel UI markiert Würfelherkunft (laut DESIGN_DECISIONS / GAME: offener Würfel) | Gleiche Anzeige, andere Quelle |
| Mehrspieler | **Kein** paralleler Online-Modus; ein Hot-Seat-Bildschirm | Gleich |
| WebSocket im Code | Ja, aber nur für `type: roll` (kein Spielstands-Sync) | Nicht genutzt |

## Zusammenhang A und B

Die **Namensgleichheit** Cloud/lokal im Spiel und „Server vs. lokal“ in der Entwicklung ist beabsichtigt thematisch, aber **nicht 1:1 gekoppelt**: Ein Spieler kann Lokal-Geräte bauen und trotzdem lokal (Browser) würfeln. Umgekehrt kann der FastAPI-Server laufen, während alle Geräte im Spiel auf Cloud stehen.

Seminarfach-Lesen: Die Geräteregel illustriert Abhängigkeiten vernetzter Infrastruktur (Datenmiete, Ausfall, Vertrauen). Die Würfel-Architektur illustriert **Vertrauen in Zufallsgeneratoren** (serverseitig `secrets` vs. lokaler Fallback), ohne Cloud-Computing im Sinne von Speicherung personenbezogener Daten in einem Fremdrechenzentrum für das Brettspiel selbst.

## Kurzauswertung

NEXUS trennt **strategische** Cloud/lokal-Entscheidungen (Leitstand) von der **infrastrukturellen** Frage, ob Zufall und Dateien von einem kleinen lokalen Python-Dienst kommen. Beides unterstützt das Thema Smart City; nur Letzteres betrifft den tatsächlichen Technik-Stack der Abgabe.

Offen: Ob in der mündlichen Abgabe „Cloud“ zusätzlich als Hosting außerhalb des Schul-Laptops gemeint wird (Projekt nutzt das nicht produktiv).