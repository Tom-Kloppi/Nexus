window.Nexus = window.Nexus || {};

Nexus.ALL_ROLE_IDS = [
  "climate",
  "privacy",
  "investor",
  "visionary",
  "networker",
  "controller"
];

/* Metrik-Farben Abgabe: Öko grün, Verlässlichkeit rot, Finanz gelb, Innovation weiß, Sozial blau, Komfort braun. */
Nexus.ROLE_POINT_TYPES = {
  eco: { key: "eco", label: "Öko", short: "Öko", color: "#2f9a62" },
  trust: { key: "trust", label: "Verlässlichkeit", short: "Fest", color: "#E02020" },
  finance: { key: "finance", label: "Finanz", short: "Finanz", color: "#F0C000" },
  innovation: { key: "innovation", label: "Innovation", short: "Neu", color: "#B8B2A4" },
  image: { key: "image", label: "Sozial", short: "Sozial", color: "#1560E0" },
  comfort: { key: "comfort", label: "Komfort", short: "Komfort", color: "#8B5A2B" }
};

Nexus.ROLE_POINT_TARGET = 10;
Nexus.VICTORY_POINT_TARGET = 10;

function nexusRoleSheet(pointKey, how) {
  var pt = Nexus.ROLE_POINT_TYPES[pointKey];
  return {
    pointKey: pointKey,
    pointLabel: pt.label,
    pointShort: pt.short,
    pointColor: pt.color,
    how: how,
    subGoals: [
      {
        id: "role_points",
        label: "10 Punkte: " + pt.label,
        maxContribution: 100,
        higherIsBetter: true,
        metricKey: "rolePoints",
        need: Nexus.ROLE_POINT_TARGET,
        worth: 1,
        steps: [{ stage: 1, metricValue: Nexus.ROLE_POINT_TARGET, cumulativePercent: 100 }]
      }
    ]
  };
}

Nexus.ROLES = {
  climate: Object.assign(
    {
      id: "climate",
      name: "Grüne Stadt",
      alignment: "Umwelt",
      character: "Mira Blüte",
      party: "ÖZP",
      title: "Professorin für Wirtschaftsökologie",
      pitch: "Fahrrad, Solar und Grünflächen — du willst eine ökologische Stadt.",
      bio:
        "Frau Prof. Dr. Mira Blüte ist Professorin für Wirtschaftsökologie und Parteivorsitzende der Ökologisch-Zukunftsorientierten Partei (ÖZP). Sie fährt immer mit dem Fahrrad und denkt in Solarpflicht, Begrünung und starken Öffis. In der Probezeit setzt sie radikal auf ökologische Ziele — und sammelt Öko-Punkte, um Speeshain zu gewinnen."
    },
    nexusRoleSheet("eco", "Sammle Öko-Punkte mit Windkraft, Recycling, Parks und grünen Aufträgen.")
  ),
  privacy: Object.assign(
    {
      id: "privacy",
      name: "Datenfestung",
      alignment: "Sicherheit",
      character: "Isabella Roth",
      party: "PPP",
      title: "Leiterin eines Atomkraftwerks",
      pitch: "Sicherheit und Verlässlichkeit zuerst — die Stadt soll standhalten.",
      bio:
        "Dr. Isabella Roth leitet ein Atomkraftwerk und wird von der Praktischen Polis Partei (PPP) gestützt. Sie fährt E-Auto und hat Respekt vor Cyberangriffen: Datensicherheit und stabile Infrastruktur zählen für sie mehr als schnelle Show. In Speeshain sammelt sie Verlässlichkeits-Punkte."
    },
    nexusRoleSheet("trust", "Sammle Verlässlichkeit mit Verwaltung, Kohlekraft, Bahnhof und Sicherheits-Events.")
  ),
  investor: Object.assign(
    {
      id: "investor",
      name: "Dealmacherin",
      alignment: "Wirtschaft",
      character: "Maria Hinterberger",
      party: "Wnd",
      title: "Immobilienmaklerin",
      pitch: "Deals, Firmen und Markt — du willst, dass Geld und Projekte fließen.",
      bio:
        "Maria Hinterberger ist Immobilienmaklerin und der Wirtschaft-neu-denken-Partei (Wnd) verbunden. Sie nutzt Fahrrad, Auto oder Öffis — je nachdem, was gerade passt. Sie und ihre Partei wollen ein neues Wirtschaftswunder: Handel, große Betriebe und klare Deals. In der Probezeit sammelt sie Finanz-Punkte."
    },
    nexusRoleSheet("finance", "Sammle Finanz-Punkte mit Großunternehmen, Serverfarm, Lager und Markt.")
  ),
  visionary: Object.assign(
    {
      id: "visionary",
      name: "Morgenstadt",
      alignment: "Zukunft",
      character: "Jürgen Weiß",
      party: "PdZ",
      title: "Windpark-Leiter & Uniprofessor",
      pitch: "Technik und Ideen voran — du baust die Stadt von morgen.",
      bio:
        "Jürgen Weiß leitet einen Windpark, lehrt Philosophie und war Ratsvorsitzender der Partei der Zukunft (PdZ). Er segelt gern und denkt langfristig: eine Stadt, in der Fortschritt und Glückseligkeit zusammenpassen. In Speeshain zeigt er Innovation — und sammelt Innovations-Punkte."
    },
    nexusRoleSheet("innovation", "Sammle Innovations-Punkte mit Atom, Fabrik, Bahnhof und Tech-Events.")
  ),
  networker: Object.assign(
    {
      id: "networker",
      name: "Querverkehr",
      alignment: "Sozial",
      character: "Thomas Smurf",
      party: "—",
      title: "Ingenieur am Staudamm",
      pitch: "Zusammenarbeit und Mitmachen — die Stadt gehört allen.",
      bio:
        "Dr. Thomas Smurf ist Ingenieur an einem Staudamm und kommt mit der Bahn zur Arbeit. Ihm liegen Zusammenarbeit und Augenhöhe mit den Stadtbewohnerinnen und -bewohnern am Herzen. Sein Ziel: ein gutes, nachhaltiges Leben für alle. In Speeshain sammelt er Sozial-Punkte."
    },
    nexusRoleSheet("image", "Sammle Sozial-Punkte mit Wohnen, Kleinunternehmen, Parks und Zusammenarbeit.")
  ),
  controller: Object.assign(
    {
      id: "controller",
      name: "Komfortzone",
      alignment: "Komfort",
      character: "Heinz Kohle",
      party: "AfAP",
      title: "Arbeiter im Kohlekraftwerk",
      pitch: "Alltag leicht machen — Auto, Wege und Komfort zählen.",
      bio:
        "Heinz Kohle arbeitet im Kohlekraftwerk und ist Mitglied der Arbeiter-für-Arbeiter-Partei (AfAP). In seinem Vorort gibt es wenig Infrastruktur — er braucht das Auto. Er will eine Stadt voller Komfort: bessere Straßen, weniger Umwege, schnelle Lösungen. Nachhaltige Lösungen stehen für ihn hinten an. Er sammelt Komfort-Punkte."
    },
    nexusRoleSheet("comfort", "Sammle Komfort-Punkte mit Solar, E-Taxi, Lager und Alltags-Events.")
  )
};

Nexus.ROLES_BY_ID = {};
Nexus.ALL_ROLE_IDS.forEach(function (id) {
  Nexus.ROLES_BY_ID[id] = Nexus.ROLES[id];
});

Nexus.SCORE_TRACK_ROLE = {
  eco: "climate",
  trust: "privacy",
  finance: "investor",
  innovation: "visionary",
  image: "networker",
  comfort: "controller"
};

Nexus.scoreTrackOwnerColor = function (state, key) {
  if (Nexus.ROLE_POINT_TYPES && Nexus.ROLE_POINT_TYPES[key]) {
    return Nexus.ROLE_POINT_TYPES[key].color;
  }
  return "#888888";
};