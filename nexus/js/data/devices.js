window.Nexus = window.Nexus || {};

/* 9 Geräte am Startfeld in Speeshain.
   Cloud = günstig + laufende Datenkosten + Karma-Risiko (Innovation).
   Lokal = teurer beim Bau, keine laufenden Datenkosten, Karma+/Verlässlichkeit.
   Pfade: Stufe n braucht Stufe n−1 gebaut (cloud oder lokal). */
(function (Nexus) {
  function device(def) {
    return def;
  }

  Nexus.DEVICE_PATHS = [
    { id: "climate", label: "Wohnklima", steps: ["thermo", "hems", "facade"] },
    { id: "security", label: "Sicherheit", steps: ["camera", "lock", "edge"] },
    { id: "city", label: "Mobilität / Stadt", steps: ["charger", "ledger", "lab"] }
  ];

  Nexus.DEVICES = [
    device({
      id: "thermo",
      name: "Wohn-Thermostat",
      shortName: "Thermostat",
      metrics: ["comfort"],
      effectText:
        "Cloud: spart 1 Energie pro Zug, aber es gibt Karma-Druck. Lokal: spart 2 Energie pro Zug, Karma +1 beim Bau, keine laufenden Datenkosten.",
      cloudLine: "−1 Energie/Zug · Karma-Druck",
      localLine: "−2 Energie/Zug · Karma +1 beim Bau · keine Datenkosten",
      costs: {
        cloud: { money: 1 },
        local: { money: 2, energy: 1 }
      },
      cloudKarmaRisk: 1,
      cloudUpkeep: 0,
      energySave: 1,
      localEnergySave: 2,
      localKarmaOnBuild: 1,
      bandwidthGain: 0
    }),
    device({
      id: "camera",
      name: "Quartierskameras",
      shortName: "Kameras",
      metrics: ["image"],
      effectText:
        "Cloud: +1 Daten pro Zug, aber −1 Daten jede Runde und Leak-Risiko. Lokal: +1 Daten pro Zug, ohne Leak und ohne laufende Kosten.",
      cloudLine: "+1 Daten/Zug · −1 Daten pro Runde · Leak-Risiko",
      localLine: "+1 Daten/Zug · kein Leak · keine Datenkosten",
      costs: {
        cloud: { money: 2, bandwidth: 1 },
        local: { money: 3, energy: 1, bandwidth: 1 }
      },
      cloudKarmaRisk: 2,
      cloudUpkeep: 1,
      energySave: 0,
      bandwidthGain: 1,
      localBandwidthGain: 1
    }),
    device({
      id: "lock",
      name: "Zugangsschutz",
      shortName: "Schloss",
      metrics: ["trust"],
      effectText:
        "Cloud: günstig, −1 Daten pro Runde, Karma-Druck. Lokal: teurer, Karma +1 beim Bau, wirkt verlässlich.",
      cloudLine: "günstig · −1 Daten pro Runde · Karma-Druck",
      localLine: "teurer · Karma +1 beim Bau · keine Datenkosten",
      costs: {
        cloud: { money: 1, bandwidth: 1 },
        local: { money: 2, energy: 1, bandwidth: 1 }
      },
      cloudKarmaRisk: 2,
      cloudUpkeep: 1,
      energySave: 0,
      bandwidthGain: 0,
      localKarmaOnBuild: 1
    }),
    device({
      id: "hems",
      name: "Energie-Zentrale",
      shortName: "Energie",
      metrics: ["eco"],
      effectText:
        "Cloud: −1 Energie pro Zug, −1 Daten pro Runde. Lokal: andere Geräte sparen doppelt Energie, keine laufenden Datenkosten.",
      cloudLine: "−1 Energie/Zug · −1 Daten pro Runde",
      localLine: "verdoppelt Energie-Sparen · keine Datenkosten",
      costs: {
        cloud: { money: 2, bandwidth: 1 },
        local: { money: 3, energy: 2 }
      },
      cloudKarmaRisk: 1,
      cloudUpkeep: 1,
      energySave: 1,
      localDoublesEnergySave: true,
      bandwidthGain: 0
    }),
    device({
      id: "ledger",
      name: "Stadt-Abrechnung",
      shortName: "Abrechnung",
      metrics: ["finance"],
      effectText:
        "Cloud: +1 Geld pro Zug, −1 Daten pro Runde, Karma-Druck. Lokal: +1 Geld stabil, keine laufenden Datenkosten.",
      cloudLine: "+1 Geld/Zug · −1 Daten pro Runde · Karma-Druck",
      localLine: "+1 Geld stabil · keine Datenkosten",
      costs: {
        cloud: { money: 2 },
        local: { money: 3, bandwidth: 1 }
      },
      cloudKarmaRisk: 2,
      cloudUpkeep: 1,
      moneyGain: 1,
      localMoneyGain: 1,
      energySave: 0,
      bandwidthGain: 0
    }),
    device({
      id: "lab",
      name: "Sensorlabor",
      shortName: "Labor",
      metrics: ["innovation"],
      effectText:
        "Cloud: manchmal eine Stadtakte, −1 Daten pro Runde. Lokal: beim Bau eine Stadtakte, keine laufenden Datenkosten.",
      cloudLine: "Chance auf Akte · −1 Daten pro Runde",
      localLine: "beim Bau 1 Akte · keine Datenkosten",
      costs: {
        cloud: { money: 2, bandwidth: 1 },
        local: { money: 3, energy: 1, bandwidth: 1 }
      },
      cloudKarmaRisk: 1,
      cloudUpkeep: 1,
      energySave: 0,
      bandwidthGain: 0,
      localDrawCardOnBuild: true,
      cloudDrawChance: 0.35
    }),
    device({
      id: "charger",
      name: "E-Ladesäule",
      shortName: "Lader",
      metrics: ["comfort", "finance"],
      effectText:
        "Cloud: beim Bau eine Stadtakte, danach −1 Daten pro Runde. Lokal: beim Bau eine Stadtakte, ohne laufende Datenkosten.",
      cloudLine: "Bau: 1 Akte · −1 Daten pro Runde",
      localLine: "Bau: 1 Akte · keine Datenkosten",
      costs: {
        cloud: { energy: 2, money: 1, bandwidth: 1 },
        local: { energy: 3, money: 2, bandwidth: 1 }
      },
      cloudKarmaRisk: 1,
      cloudUpkeep: 1,
      energySave: 0,
      bandwidthGain: 0,
      drawCardOnBuild: true
    }),
    device({
      id: "edge",
      name: "Lokaler Datenknoten",
      shortName: "Knoten",
      metrics: ["innovation", "trust"],
      effectText:
        "Das nächste Gerät kostet 1 Geld weniger. Cloud: teuer und −2 Daten pro Runde. Lokal: günstiger und sicherer.",
      cloudLine: "nächstes Gerät −1 Geld · −2 Daten pro Runde · hohes Karma-Risiko",
      localLine: "nächstes Gerät −1 Geld · günstiger · keine Datenkosten",
      costs: {
        cloud: { money: 4, energy: 2, bandwidth: 2 },
        local: { money: 3, energy: 2 }
      },
      cloudKarmaRisk: 3,
      cloudUpkeep: 2,
      energySave: 0,
      bandwidthGain: 0,
      nextDeviceDiscount: 1
    }),
    device({
      id: "facade",
      name: "Fassaden-Steuerung",
      shortName: "Fassade",
      metrics: ["eco", "image"],
      effectText:
        "Cloud: −1 Energie pro Zug, −1 Daten pro Runde. Lokal: −1 Energie, Karma +1 beim Bau, keine laufenden Datenkosten.",
      cloudLine: "−1 Energie/Zug · −1 Daten pro Runde",
      localLine: "−1 Energie · Karma +1 beim Bau · keine Datenkosten",
      costs: {
        cloud: { money: 1, bandwidth: 1 },
        local: { money: 2, energy: 1 }
      },
      cloudKarmaRisk: 1,
      cloudUpkeep: 1,
      energySave: 1,
      localEnergySave: 1,
      localKarmaOnBuild: 1,
      bandwidthGain: 0
    })
  ];

  Nexus.DEVICES_BY_ID = {};
  Nexus.DEVICES.forEach(function (d) {
    Nexus.DEVICES_BY_ID[d.id] = d;
  });

  Nexus.devicePathPrerequisite = function (deviceId) {
    var paths = Nexus.DEVICE_PATHS || [];
    for (var i = 0; i < paths.length; i++) {
      var steps = paths[i].steps || [];
      var idx = steps.indexOf(deviceId);
      if (idx > 0) {
        return steps[idx - 1];
      }
      if (idx === 0) {
        return null;
      }
    }
    return null;
  };

  Nexus.isDevicePathUnlocked = function (player, deviceId) {
    if (!player || !player.devices) {
      return false;
    }
    var prereq = Nexus.devicePathPrerequisite(deviceId);
    if (!prereq) {
      return true;
    }
    return !!player.devices[prereq];
  };

  Nexus.devicePathLabel = function (deviceId) {
    var paths = Nexus.DEVICE_PATHS || [];
    for (var i = 0; i < paths.length; i++) {
      if ((paths[i].steps || []).indexOf(deviceId) >= 0) {
        return paths[i].label;
      }
    }
    return "";
  };
})(window.Nexus);
