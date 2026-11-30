# Projektprofil

**[TODO: Original-Vorlage-PDF einfügen]**  
Edumaps-Vorlage: „Vorlage Projektprofil“ (Spalte Hinweise und Material).  
Ausgefüllt laut Edumaps Spalte Projektprofil (`projektprofil 1-9.pdf`, erstellt von Tom).

---

## Projektname

NEXUS – Smart City zwischen Komfort und Kontrolle

## Projektmitglieder

| Name | Aufgaben |
| --- | --- |
| Tom | Programmierung, Projektmanagement |
| Astrid | Dokumentation, Rechtliches, Spielanleitung, Regeln |
| Jona | Spiel- und Inhaltsentwicklung, Spieltests, Systemkohärenz |

[TODO: vollständige Nachnamen; Schreibweise Jona/Jonathan einheitlich klären]

## Projektidee / -beschreibung

Ein browserbasiertes digitales Brettspiel, das Mechaniken verschiedener Brettspiele (Catan, Monopoly, Spiel des Lebens, Scotland Yard, Ticket to Ride, Mini Metro und weitere) aufgreift und mit den Themen Smart Home, autonomes Fahren und IoT verknüpft. Spielerinnen und Spieler bauen einen Smart District auf, vernetzen ein eigenes Zuhause und errichten ein Verkehrsnetz für autonome Fahrzeuge. Zentrale Spielentscheidung ist dabei immer die Abwägung zwischen Komfort, Effizienz, Datenschutz und Sicherheit, zum Beispiel bei der Frage Cloud- oder lokale Verarbeitung von Gerätedaten.

## Projektziel

Entwicklung eines spielbaren Prototyps, der die Trade-offs realer Smart-City-Technologien erfahrbar macht und zur Diskussion über deren gesellschaftliche Implikationen anregt.

## Projektformat

Digitales Brettspiel (Webanwendung), Frontend mit HTML/CSS/JS, Backend mit Python FastAPI/WebSockets für Mehrspielerbetrieb, sowie Regelheft (evtl. digital).

**Hinweis Ist-Stand (Repo, kein Widerspruch zum Profil-Wortlaut löschen):** Umgesetzt ist Hot-Seat lokal (2–3 Spieler, ein Gerät). FastAPI-Server vor allem für Würfel (`server/app.py`), nicht Online-Multiplayer paralleler Clients.  
[TODO: Soll-Ist zu „WebSockets Mehrspielerbetrieb“ in der Abgabe klar abgrenzen]

## Zielgruppe

Mitschüler und Interessierte ohne technisches Vorwissen, die sich spielerisch mit Chancen und Risiken vernetzter Technik auseinandersetzen möchten.
