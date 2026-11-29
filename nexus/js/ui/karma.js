window.Nexus = window.Nexus || {};

/* Karma-Pill: Gradient, Ticks, Pfeil — kein Zahlenlabel. */
(function (Nexus) {
  var UI = (Nexus.UI = Nexus.UI || {});
  var lastValue = null;

  function range() {
    var k = Nexus.KARMA || {};
    return {
      min: k.MIN != null ? k.MIN : -5,
      max: k.MAX != null ? k.MAX : 5
    };
  }

  function ensureMarkup(pill) {
    if (pill.querySelector(".nx-karma-track")) {
      return;
    }
    var r = range();
    var ticks = "";
    for (var v = r.min; v <= r.max; v++) {
      ticks +=
        '<span class="nx-karma-tick' +
        (v === 0 ? " is-zero" : "") +
        '" data-tick="' +
        v +
        '"></span>';
    }
    pill.classList.add("nx-karma");
    pill.innerHTML =
      '<span class="nx-karma-label">Karma</span>' +
      '<div class="nx-karma-track-wrap">' +
      '<div class="nx-karma-arrow" id="karma-arrow" aria-hidden="true"></div>' +
      '<div class="nx-karma-track" id="karma-meter" role="meter" aria-valuemin="' +
      r.min +
      '" aria-valuemax="' +
      r.max +
      '" aria-valuenow="0" aria-label="Karma">' +
      '<div class="nx-karma-ticks">' +
      ticks +
      "</div></div></div>" +
      '<span class="nx-karma-cause" id="karma-cause"></span>' +
      '<span id="stat-karma" class="visually-hidden">0</span>';
  }

  function causeText(karma) {
    var abs = Math.abs(karma);
    if (abs >= 5) {
      return "Extrem";
    }
    if (abs >= 4) {
      return "Event sicher";
    }
    if (abs >= 2) {
      return "Event möglich";
    }
    return "neutral";
  }

  function render(state) {
    var pill = document.getElementById("karma-pill");
    if (!pill) {
      return;
    }
    ensureMarkup(pill);
    var player = Nexus.currentPlayer(state);
    if (!player || Nexus.isHotSeatShield(state)) {
      pill.hidden = true;
      return;
    }
    pill.hidden = false;
    var karma = player.karma || 0;
    var r = range();
    var span = r.max - r.min || 1;
    var pct = ((karma - r.min) / span) * 100;
    pct = Math.max(0, Math.min(100, pct));
    var arrow = document.getElementById("karma-arrow");
    var meter = document.getElementById("karma-meter");
    var cause = document.getElementById("karma-cause");
    var sr = document.getElementById("stat-karma");
    if (arrow) {
      arrow.style.left = pct + "%";
    }
    if (meter) {
      meter.setAttribute("aria-valuenow", String(karma));
      meter.style.setProperty("--karma", String(karma));
    }
    if (cause) {
      cause.textContent = causeText(karma);
    }
    if (sr) {
      sr.textContent = (karma > 0 ? "+" : "") + karma;
    }
    pill.classList.toggle("is-karma-low", karma <= -2 && karma > -5);
    pill.classList.toggle("is-karma-high", karma >= 2 && karma < 5);
    pill.classList.toggle("is-karma-extreme", Math.abs(karma) >= 5);
    var tip =
      "Karma " +
      (karma > 0 ? "+" : "") +
      karma +
      ". Bei ±2/±3/±4 steigt die Chance auf ein Karma-Ereignis zu Zugbeginn. Tiebreak am Limit.";
    pill.title = tip;
    pill.setAttribute("data-help-title", "Karma " + ((karma > 0 ? "+" : "") + karma));
    pill.setAttribute("data-help", tip);
    lastValue = karma;
  }

  UI.Karma = { render: render };
})(window.Nexus);
