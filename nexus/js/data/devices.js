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
      text:
        "Regelt Heizung und Kühlung in den Wohnungen von Speeshain. So verbraucht das Quartier weniger Strom — und die Leute merken es am Komfort.",
      effectText:
        "Cloud: spart 1 Energie pro Zug, aber Cloud-Druck aufs Karma. Lokal: spart 2 Energie pro Zug, Karma +1 beim Bau, keine laufenden Datenkosten. Lokal läuft weiter, wenn die Cloud ausfällt.",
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
      text:
        "Kameras an Plätzen und Eingängen. Sie liefern Bewegungsbilder für Planung und Sicherheit — und sind nach #GGW besonders umstritten.",
      effectText:
        "Cloud: +1 Daten pro Zug, dafür −1 Daten jede Runde und höheres Leak-Risiko. Lokal: +1 Daten pro Zug, kein Leak und keine laufenden Datenkosten. Lokal bleibt bei Stromausfall aktiv.",
      cloudLine: "+1 Daten/Zug · −1 Daten/Runde · Leak-Risiko",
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
      text:
        "Digitale Schlösser und Ausweise für Häuser und Technikräume. Wer rein darf, entscheidet die Stadt — oder dein Server vor Ort.",
      effectText:
        "Cloud: günstig zu bauen, −1 Daten pro Runde, spürbarer Karma-Druck. Lokal: teurer, Karma +1 beim Bau, keine laufenden Datenkosten und läuft weiter bei Cloud-Ausfall.",
      cloudLine: "günstig · −1 Daten/Runde · Karma-Druck",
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
      text:
        "Zentrale Steuerung für Lasten und Speicher im Quartier. Sie schiebt Verbrauch in ruhige Stunden und hält das Netz ruhiger.",
      effectText:
        "Cloud: −1 Energie pro Zug, −1 Daten pro Runde. Lokal: verdoppelt das Energie-Sparen anderer Geräte, keine laufenden Datenkosten. Vorstufe: Wohn-Thermostat.",
      cloudLine: "−1 Energie/Zug · −1 Daten/Runde",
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
      text:
        "Buchhaltung für Ladevorgänge, Mieten und Förderungen. Transparent in der Cloud — oder als geschlossenes Kassenbuch bei dir.",
      effectText:
        "Cloud: +1 Geld pro Zug, −1 Daten pro Runde, Karma-Druck. Lokal: +1 Geld stabil, keine laufenden Datenkosten. Vorstufe: E-Ladesäule.",
      cloudLine: "+1 Geld/Zug · −1 Daten/Runde · Karma-Druck",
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
      text:
        "Messstation und Werkbank für neue Ideen im Pilotquartier. Hier entstehen Stadtakten — mal als Zufallsfund, mal als sicherer Start.",
      effectText:
        "Cloud: Chance auf eine Stadtakte pro Zug, −1 Daten pro Runde. Lokal: beim Bau sofort 1 Stadtakte, keine laufenden Datenkosten. Vorstufe: Stadt-Abrechnung.",
      cloudLine: "Chance auf Akte · −1 Daten/Runde",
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
      text:
        "Öffentliche Säule für E-Autos und E-Taxis. Wer lädt, bringt Verkehr und Einnahmen — und oft neue Ideen für die Stadt.",
      effectText:
        "Cloud und Lokal: beim Bau 1 Stadtakte. Cloud danach −1 Daten pro Runde und Karma-Druck. Lokal ohne laufende Datenkosten und läuft bei Cloud-Ausfall weiter.",
      cloudLine: "Bau: 1 Akte · −1 Daten/Runde",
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
      text:
        "Ein Rechenknoten im Quartier. Daten bleiben näher am Haus — das nächste Gerät wird billiger, die Cloud-Variante aber teuer und riskant.",
      effectText:
        "Beide Varianten: nächstes Gerät kostet 1 Geld weniger. Cloud: teuer, −2 Daten pro Runde, hohes Karma-Risiko. Lokal: günstigerer Bau, keine Datenkosten. Vorstufe: Zugangsschutz.",
      cloudLine: "nächstes Gerät −1 Geld · −2 Daten/Runde · hohes Karma-Risiko",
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
      text:
        "Jalousien, PV-Flächen und Beleuchtung an den Hauswänden. Die Fassade reagiert auf Sonne und Wetter — und prägt das Bild des Viertels.",
      effectText:
        "Cloud: −1 Energie pro Zug, −1 Daten pro Runde. Lokal: −1 Energie, Karma +1 beim Bau, keine laufenden Datenkosten. Vorstufe: Energie-Zentrale.",
      cloudLine: "−1 Energie/Zug · −1 Daten/Runde",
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
