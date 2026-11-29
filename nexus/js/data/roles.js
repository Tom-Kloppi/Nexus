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
  innovation: { key: "innovation", label: "Innovation", short: "Neu", color: "#F7F4EC" },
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
      pitch: "Du setzt auf Wind, Recycling und Parks. Saubere Energie und grüne Felder zählen."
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
      pitch: "Du baust sichere Verwaltung, Kohlekraft und Bahnhöfe. Die Stadt soll auf dich zählen können."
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
      pitch: "Du setzt auf große Firmen, Serverfarmen und Handel am Markt. Geld soll fließen."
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
      pitch: "Du zeigst Technik: Atom, Fabrik und Bahnhof. Innovation soll man sehen."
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
      pitch: "Du baust Wohnen, kleine Läden und Parks. Die Menschen sollen mitreden und mitziehen."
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
      pitch: "Du erleichterst den Alltag: Solar, E-Taxi und Lager. Bequem soll es werden."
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