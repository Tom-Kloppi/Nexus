window.Nexus = window.Nexus || {};

/* Leitstand-Geräte-Shell: Pfad-Spalten + Cloud/Lokal-Karten. Keine Regeln. */
(function (Nexus) {
  var UI = (Nexus.UI = Nexus.UI || {});

  function esc(value) {
    return UI.escapeHtml ? UI.escapeHtml(String(value == null ? "" : value)) : String(value == null ? "" : value);
  }

  function metricTags(device) {
    if (!device.metrics || !device.metrics.length) {
      return "";
    }
    return device.metrics
      .map(function (m) {
        var pt = Nexus.ROLE_POINT_TYPES && Nexus.ROLE_POINT_TYPES[m];
        return (pt && pt.short) || (Nexus.SCORE_LABELS && Nexus.SCORE_LABELS[m]) || m;
      })
      .join(" · ");
  }

  function costBits(cost) {
    if (!cost || !Object.keys(cost).length) {
      return "kostenlos";
    }
    return Nexus.formatCost ? Nexus.formatCost(cost) : "";
  }

  function forecastLine(device, mode) {
    if (mode === "cloud") {
      var up = device.cloudUpkeep || 0;
      var risk = device.cloudKarmaRisk || 0;
      var bits = [];
      if (up) {
        bits.push("nächste Ernte: −" + up + " Daten");
      } else {
        bits.push("keine laufenden Datenkosten");
      }
      if (risk) {
        bits.push("Karma-Druck " + risk);
      }
      return bits.join(" · ");
    }
    return "keine laufenden Datenkosten · läuft weiter, wenn Cloud ausfällt";
  }

  function buildActionsHtml(id, device, cloudOffer, localOffer, mode) {
    if (mode === "local") {
      return '<p class="nx-device-card-done">Lokal aktiv</p>';
    }
    if (mode === "cloud") {
      /* Nur Ausbau Lokal — kompakt am Titel. */
      return (
        '<div class="nx-device-card-actions is-upgrade">' +
        '<button type="button" class="nx-btn is-ghost' +
        (localOffer.allowed ? "" : " is-disabled") +
        '" data-device-build="' +
        esc(id) +
        '" data-mode="local"' +
        (localOffer.allowed ? "" : " disabled") +
        ' title="' +
        esc(localOffer.reason || forecastLine(device, "local")) +
        '">Lokal · ' +
        costBits(localOffer.cost) +
        "</button></div>"
      );
    }
    return (
      '<div class="nx-device-card-actions">' +
      (device.localOnly
        ? ""
        : '<button type="button" class="nx-btn' +
          (cloudOffer.allowed ? "" : " is-disabled") +
          '" data-device-build="' +
          esc(id) +
          '" data-mode="cloud"' +
          (cloudOffer.allowed ? "" : " disabled") +
          ' title="' +
          esc(cloudOffer.reason || forecastLine(device, "cloud")) +
          '">Cloud · ' +
          costBits(cloudOffer.cost) +
          "</button>") +
      '<button type="button" class="nx-btn is-ghost' +
      (localOffer.allowed ? "" : " is-disabled") +
      '" data-device-build="' +
      esc(id) +
      '" data-mode="local"' +
      (localOffer.allowed ? "" : " disabled") +
      ' title="' +
      esc(localOffer.reason || forecastLine(device, "local")) +
      '">Lokal · ' +
      costBits(localOffer.cost) +
      "</button></div>"
    );
  }

  function renderPathBoard(state, ui, options) {
    options = options || {};
    var host = options.host || document.getElementById("device-list");
    if (!host) {
      return;
    }
    var player = Nexus.currentPlayer(state);
    if (!player) {
      host.innerHTML = "";
      return;
    }
    var canBuild = !!options.canBuild;
    var inspected = options.inspected || null;
    var paths = Nexus.DEVICE_PATHS || [];

    host.className = host.classList.contains("is-dock")
      ? "nx-device-board is-dock"
      : "nx-device-board";
    host.innerHTML = paths
      .map(function (path) {
        var steps = path.steps || [];
        return (
          '<section class="nx-device-path" data-path="' +
          esc(path.id) +
          '">' +
          '<p class="nx-device-path-label">' +
          esc(path.label) +
          "</p>" +
          '<div class="nx-device-path-steps">' +
          steps
            .map(function (id, stepIndex) {
              var device = Nexus.DEVICES_BY_ID[id];
              if (!device) {
                return "";
              }
              var mode = player.devices[id];
              var unlocked = Nexus.isDevicePathUnlocked
                ? Nexus.isDevicePathUnlocked(player, id)
                : true;
              var prereqId = Nexus.devicePathPrerequisite
                ? Nexus.devicePathPrerequisite(id)
                : null;
              var prereq = prereqId && Nexus.DEVICES_BY_ID[prereqId];
              var cloudOffer = Nexus.getBuildOffer
                ? Nexus.getBuildOffer(state, id, "cloud")
                : { allowed: false, cost: {} };
              var localOffer = Nexus.getBuildOffer
                ? Nexus.getBuildOffer(state, id, "local")
                : { allowed: false, cost: {} };
              var isNextBuild =
                unlocked && !mode; /* nächster freier Schritt — volle Karte, auch wenn teuer */
              var canUpgrade = canBuild && unlocked && mode === "cloud";
              /* Gesperrte / fertige Geräte: Titelzeile; Cloud→Lokal als Ausbau am Titel. */
              var expanded = isNextBuild || inspected === id;
              var classes = ["nx-device-card"];
              if (!expanded) {
                classes.push("is-compact");
              }
              if (mode === "cloud") {
                classes.push("is-cloud");
              }
              if (mode === "local") {
                classes.push("is-local");
              }
              if (!mode) {
                classes.push("is-empty");
              }
              if (!unlocked) {
                classes.push("is-locked");
              }
              if (inspected === id) {
                classes.push("is-open");
              }
              var lockHint =
                !unlocked && prereq ? "braucht " + (prereq.shortName || prereq.name) : "";
              var statusHint = lockHint
                ? lockHint
                : mode === "local"
                  ? "Lokal aktiv"
                  : mode === "cloud"
                    ? "Cloud aktiv"
                    : unlocked
                      ? "bereit"
                      : "Gesperrt";
              var icon =
                Nexus.DEVICE_ICONS && Nexus.DEVICE_ICONS[id] ? Nexus.DEVICE_ICONS[id] : "";

              if (!expanded) {
                return (
                  '<article class="' +
                  classes.join(" ") +
                  '" data-device="' +
                  esc(id) +
                  '" data-step="' +
                  stepIndex +
                  '" data-help-title="' +
                  esc(device.name) +
                  '" data-help="' +
                  esc(device.effectText || device.text || "") +
                  '">' +
                  '<div class="nx-device-card-compact-row">' +
                  '<button type="button" class="nx-device-card-hit" data-device="' +
                  esc(id) +
                  '" aria-label="' +
                  esc(device.name) +
                  '">' +
                  '<span class="nx-device-card-icon" aria-hidden="true">' +
                  icon +
                  "</span>" +
                  '<span class="nx-device-card-meta">' +
                  '<span class="nx-device-card-name">' +
                  esc(device.shortName || device.name) +
                  "</span>" +
                  '<span class="nx-device-card-lock">' +
                  esc(statusHint) +
                  "</span>" +
                  "</span></button>" +
                  (canUpgrade
                    ? buildActionsHtml(id, device, cloudOffer, localOffer, mode)
                    : "") +
                  "</div></article>"
                );
              }

              return (
                '<article class="' +
                classes.join(" ") +
                '" data-device="' +
                esc(id) +
                '" data-step="' +
                stepIndex +
                '" data-help-title="' +
                esc(device.name) +
                '" data-help="' +
                esc(device.effectText || device.text || "") +
                '">' +
                '<button type="button" class="nx-device-card-hit" data-device="' +
                esc(id) +
                '" aria-label="' +
                esc(device.name) +
                '">' +
                '<span class="nx-device-card-icon" aria-hidden="true">' +
                icon +
                "</span>" +
                '<span class="nx-device-card-meta">' +
                '<span class="nx-device-card-name">' +
                esc(device.name) +
                "</span>" +
                '<span class="nx-device-card-metrics">' +
                esc(metricTags(device)) +
                "</span>" +
                (mode
                  ? '<span class="nx-device-card-mode">' +
                    (mode === "cloud" ? "Cloud" : "Lokal") +
                    "</span>"
                  : "") +
                (lockHint
                  ? '<span class="nx-device-card-lock">' + esc(lockHint) + "</span>"
                  : "") +
                "</span>" +
                "</button>" +
                (device.text
                  ? '<p class="nx-device-card-text">' + esc(device.text) + "</p>"
                  : "") +
                '<p class="nx-device-card-cloud">' +
                esc(device.cloudLine || "Cloud") +
                "</p>" +
                '<p class="nx-device-card-local">' +
                esc(device.localLine || "Lokal") +
                "</p>" +
                '<div class="nx-device-card-foot">' +
                (unlocked && canBuild
                  ? buildActionsHtml(id, device, cloudOffer, localOffer, mode || "")
                  : '<p class="nx-device-card-done">' +
                    esc(statusHint) +
                    "</p>") +
                (mode === "cloud"
                  ? '<p class="nx-device-card-forecast">' +
                    esc(forecastLine(device, "cloud")) +
                    "</p>"
                  : '<p class="nx-device-card-forecast nx-device-card-forecast--spacer" aria-hidden="true">&nbsp;</p>') +
                "</div></article>"
              );
            })
            .join("") +
          "</div></section>"
        );
      })
      .join("");
  }

  UI.Devices = {
    renderPathBoard: renderPathBoard,
    forecastLine: forecastLine
  };
})(window.Nexus);
