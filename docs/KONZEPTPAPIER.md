# Konzeptpapier — Flavor & Copy-Quelle

**Quelle:** [`docs/concepts/Nexus_Konzeptpapier_fertig.pdf`](concepts/Nexus_Konzeptpapier_fertig.pdf) (Spielerklärung / Anleitung).  
**Status:** Flavor, Framing und Kartentexte. **Kein Vertrag.** Bei Konflikt gewinnt [`DESIGN.md`](DESIGN.md). Charaktere: [`CAST_22_9.md`](CAST_22_9.md).

Agents: diese Datei für Setup-/Event-/Sieg-Copy und Speeshain-Kontext lesen. Das PDF nur bei Bedarf (Layout/Abbildungen).

---

## Setting (Flavor)

- **Stadt:** Speeshain.
- **Vorgeschichte:** Lange Amtszeit von Bürgermeister Günter Grottgrüber → Bürgerinitiative **#GünterGehWeg / #GGW** → Rücktritt nach Shitstorm.
- **Pilotprojekt:** Kandidat\*innen beweisen in einer Probezeit (12 bzw. 16 Wochen), dass sie ihre **Ziele** umsetzen. UI-Ton: einfache Sätze für Anfänger.
- **Zugelosene Stadtteile** als Testgebiete. Am Tisch kennt man Parteizugehörigkeit / grobe Ausrichtung; die genaue Siegstrategie bleibt zunächst undeutlich.
- **Kernziel:** Wohl und Verbesserung der Stadt; Kooperation trotz unterschiedlicher Werte.
- **Auswertung:** Umsetzungen vs. Versprechen und Zufriedenheit. Bei sehr ähnlichen Erfolgen: genauere Analyse bis hin zu **Koalition** (Flavor; Code-Koalition nur wenn DESIGN sie vorsieht).

---

## Was UI / Karten daraus ziehen sollen

| Ort | Ton |
| --- | --- |
| Setup-Framing | Erzählton: ihr-Ansprache, Günter/#GGW-Story, dann eigene Punkte/Karma — einfache Sätze, kein UI-Jargon |
| Rollen-Reveal | Kandidatur / Ziel, öffentlich am Tisch; Karten untereinander |
| Events | Stadtpolitik Speeshain: Wetter, Netz, Presse, Protest, Lobby, Cyber — nicht generisches Tech-Demo |
| Sieg-Copy | Ziel erreicht / Karma-Tiebreak / (Flavor) Koalition |
| Anleitung | Wochen = Runden; Overlay-Anleitung; Geräte am Startfeld; Felder; Karma |

---

## Regel-Mapping PDF → DESIGN (nicht blind übernehmen)

| PDF | DESIGN / Ist |
| --- | --- |
| 10 eigene Parteipunkte | 10 eigene Metrik-SP (`eco`/`trust`/`finance`/`innovation`/`image`/`comfort`) |
| Sozialpunkte (Thomas) | Metrik-Key `image`, Label **Sozial** / Sozialpunkte |
| Hand max. 5 Stadtkarten | **HAND_LIMIT = 7** (DESIGN) |
| Karma −5 → negative Eventkarte | Karma −5…+5, Event-Chancen laut DESIGN |
| Machtkampf / geheime Nebenaufgaben | Side-Deals / Lobby-Events im Code |
| Nachbarschaft: +1 Parteipunkt / Gegner −1 Karma | nur bauen, wenn DESIGN das so hat — nicht aus PDF nachrüsten |
| Koalition bei absolutem Gleichstand | Flavor-Siegtext; Regel nur laut DESIGN |
| Ressourcen Energie / Geld / Daten | `energy` / `money` / `bandwidth` |

---

## Sieg-Sätze (Copy)

1. **Versprechen (Sofortsieg / höchste eigene Metrik):** „Deine Politik hat sich durchgesetzt!“
2. **Karma-Tiebreak:** „Du hast am meisten verwirklicht. Es war knapp, aber am Ende hat dich dein guter Wille zum Sieg geführt!“
3. **Koalition (absoluter Gleichstand, falls UI das zeigt):** „Ihr seid die Hoffnung der Stadt — zusammen könnt ihr sie zur besten Stadt aller Zeiten werden lassen!“

---

## Event-Themen aus dem Papier

Belohnungen/Strafen abhängig von früheren Entscheidungen: Ertragsausfall, Geldstrafe, Aussetzen, gutes/schlechtes Wetter, Hackerangriffe, günstigere Preise.  
Stadtpolitik-Erweiterung: Steuern/Genehmigungen/Förderungen nur als Flavor in Texten, solange keine DESIGN-Mechanik existiert.

---

## Charaktere

Siehe CAST. Längere Bios (aus Konzeptpapier) liegen in `nexus/js/data/roles.js` als `bio` / `title` / `party` und erscheinen im Start-Reveal.  
PDF-Namen: Mira Blüte (ÖZP/Öko), Heinz Kohle (AfAP/Komfort), Jürgen Weiß (PdZ/Innovation), Isabella Roth (PPP/Verlässlichkeit), Maria Hinterberger (Wnd/Finanz), Thomas Smurf (Sozial).
