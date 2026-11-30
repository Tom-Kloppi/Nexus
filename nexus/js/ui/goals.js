window.Nexus = window.Nexus || {};

/* Dauerziele + aktive Aufträge als One-Liner. Keine Regeln. */
(function (Nexus) {
  var UI = (Nexus.UI = Nexus.UI || {});
  var openIds = {};

  function goalRows(player) {
    var defs = Nexus.STANDING_GOALS || [];
    var progress =
      Nexus.Goals && Nexus.Goals.ensureProgress
        ? Nexus.Goals.ensureProgress(player)
        : player.goalProgress || {};
    var karma = player.karma || 0;
    return defs.map(function (def) {
      var have = 0;
      var need = def.need || 1;
      var done = false;
      var active = false;
      if (def.kind === "sameType") {
        var best = 0;
        Object.keys(progress.sameType || {}).forEach(function (key) {
          best = Math.max(best, progress.sameType[key] || 0);
        });
        have = best % need;
        active = best > 0;
      } else if (def.kind === "buildMetric") {
        have = (progress.buildMetric || 0) % need;
        active = (progress.buildMetric || 0) > 0;
      } else if (def.kind === "upgradeMetric") {
        have = (progress.upgradeMetric || 0) % need;
        active = (progress.upgradeMetric || 0) > 0;
      } else if (def.kind === "neighborMetric") {
        have = (progress.neighborMetric || 0) % need;
        active = (progress.neighborMetric || 0) > 0;
      } else if (def.kind === "karmaHold") {
        have = karma >= need ? need : Math.max(0, karma);
        active = karma >= need;
        done = !!progress.karma4Active && def.id === "karma4";
      } else if (def.kind === "karmaHoldExact") {
        have = karma >= need ? need : Math.max(0, karma);
        active = karma >= need;
        done = !!progress.karma5Active && def.id === "karma5";
      } else if (def.kind === "stallAccept") {
        have = (progress.trades3 || 0) % need;
        active = (progress.trades3 || 0) > 0 || have > 0;
        done = false;
      } else if (def.kind === "giftApprove") {
        have = (progress.gift1 || 0) % need;
        active = false;
        done = false;
      }
      return {
        id: def.id,
        kind: "standing",
        label: def.label,
        have: have,
        need: need,
        done: done,
        active:
          active ||
          (def.kind === "karmaHold" && karma >= need) ||
          (def.kind === "karmaHoldExact" && karma >= need),
        repeat: !!def.repeat,
        points: 1
      };
    });
  }

  function rewardBits(reward) {
    var bits = [];
    if (!reward) {
      return bits;
    }
    ["energy", "money", "bandwidth", "karma"].forEach(function (key) {
      if (reward[key]) {
        bits.push({ key: key, amount: reward[key] });
      }
    });
    Object.keys(reward).forEach(function (key) {
      if (key === "energy" || key === "money" || key === "bandwidth" || key === "karma") {
        return;
      }
      if (reward[key]) {
        bits.push({ key: key, amount: reward[key] });
      }
    });
    return bits;
  }

  function mandateRows(player) {
    return (player.activeMandates || []).map(function (entry, index) {
      var need = (entry.need && entry.need.count) || 1;
      var have = Math.min(need, entry.progress || 0);
      return {
        id: "mandate-" + (entry.cardId || index) + "-" + index,
        kind: "mandate",
        label: entry.label || entry.name || "Auftrag",
        name: entry.name || "Auftrag",
        have: have,
        need: need,
        done: have >= need,
        active: have > 0 && have < need,
        repeat: false,
        points: 0,
        rewardBits: rewardBits(entry.reward)
      };
    });
  }

  function rewardHtml(bits) {
    if (UI.fxRow && bits && bits.length) {
      return '<span class="nx-goal-reward" title="Belohnung">' + UI.fxRow(bits) + "</span>";
    }
    if (!bits || !bits.length) {
      return "";
    }
    return (
      '<span class="nx-goal-reward" title="Belohnung">' +
      bits
        .map(function (bit) {
          var sign = bit.amount > 0 ? "+" : "";
          return (
            "<span class=\"nx-goal-reward-bit\">" +
            UI.escapeHtml(sign + bit.amount) +
            " " +
            UI.escapeHtml(bit.key) +
            "</span>"
          );
        })
        .join("") +
      "</span>"
    );
  }

  function renderList(listEl, rows, redact) {
    if (!listEl) {
      return;
    }
    listEl.className = "goal-list nx-goal-list";
    if (redact) {
      listEl.innerHTML =
        '<li class="nx-goal-row"><div class="nx-goal-head"><span class="nx-goal-title">Dauerziele nur auf deinem Zug.</span></div></li>';
      return;
    }
    listEl.innerHTML = "";
    (rows || []).forEach(function (goal) {
      var li = document.createElement("li");
      li.className =
        "nx-goal-row" +
        (goal.kind === "mandate" ? " is-mandate" : "") +
        (goal.done ? " is-done" : "") +
        (goal.active ? " is-active" : "") +
        (openIds[goal.id] ? " is-open" : "");
      var head = document.createElement("button");
      head.type = "button";
      head.className = "nx-goal-head";
      head.setAttribute("aria-expanded", openIds[goal.id] ? "true" : "false");
      if (goal.kind === "mandate") {
        head.title = goal.name || "Auftrag";
      }
      var right =
        goal.kind === "mandate"
          ? rewardHtml(goal.rewardBits)
          : '<span class="nx-goal-pts" title="Punkte für dein Ziel"><span class="sp-badge-dot" aria-hidden="true"></span>+' +
            UI.escapeHtml(goal.points) +
            "</span>";
      head.innerHTML =
        '<span class="nx-goal-status" aria-hidden="true"></span>' +
        '<span class="nx-goal-title">' +
        (goal.kind === "mandate" ? '<span class="nx-goal-kind">Auftrag</span> ' : "") +
        UI.escapeHtml(goal.label) +
        (goal.repeat ? " · ∞" : "") +
        "</span>" +
        '<span class="nx-goal-progress-inline" title="Fortschritt">' +
        UI.escapeHtml(goal.have) +
        "/" +
        UI.escapeHtml(goal.need) +
        "</span>" +
        right;
      head.addEventListener("click", function () {
        openIds[goal.id] = !openIds[goal.id];
        li.classList.toggle("is-open", !!openIds[goal.id]);
        head.setAttribute("aria-expanded", openIds[goal.id] ? "true" : "false");
      });
      li.appendChild(head);
      listEl.appendChild(li);
    });
  }

  function render(state, ui) {
    var list = document.getElementById("goal-list");
    if (!list || !state || state.screen !== "game") {
      return;
    }
    var player = Nexus.currentPlayer(state);
    if (!player || Nexus.isHotSeatShield(state)) {
      return;
    }
    var redact = !!(ui && ui.tutorialRedact);
    var rows = redact ? [] : goalRows(player).concat(mandateRows(player));
    renderList(list, rows, redact);
  }

  UI.Goals = {
    render: render,
    goalRows: goalRows,
    mandateRows: mandateRows,
    renderList: renderList
  };
})(window.Nexus);
