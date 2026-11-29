window.Nexus = window.Nexus || {};

/* Dauerziele als One-Liner mit Accordion. Keine Regeln. */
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

  function renderList(listEl, rows, redact) {
    if (!listEl) {
      return;
    }
    listEl.className = "goal-list nx-goal-list";
    if (redact) {
      listEl.innerHTML =
        '<li class="nx-goal-row"><div class="nx-goal-head"><span class="nx-goal-title">Dauerziele nur auf deinem Zug. In der Übung verdeckt.</span></div></li>';
      return;
    }
    listEl.innerHTML = "";
    (rows || []).forEach(function (goal) {
      var li = document.createElement("li");
      li.className =
        "nx-goal-row" +
        (goal.done ? " is-done" : "") +
        (goal.active ? " is-active" : "") +
        (openIds[goal.id] ? " is-open" : "");
      var head = document.createElement("button");
      head.type = "button";
      head.className = "nx-goal-head";
      head.setAttribute("aria-expanded", openIds[goal.id] ? "true" : "false");
      head.innerHTML =
        '<span class="nx-goal-status" aria-hidden="true"></span>' +
        '<span class="nx-goal-title">' +
        UI.escapeHtml(goal.label) +
        (goal.repeat ? " · ∞" : "") +
        "</span>" +
        '<span class="nx-goal-pts" title="Punkte für dein Ziel"><span class="sp-badge-dot" aria-hidden="true"></span>+' +
        UI.escapeHtml(goal.points) +
        " Punkt</span>" +
        '<span class="nx-goal-chevron" aria-hidden="true"></span>';
      var body = document.createElement("div");
      body.className = "nx-goal-body";
      body.innerHTML =
        "<p>Bedingung: " +
        UI.escapeHtml(goal.label) +
        "</p>" +
        '<p class="nx-goal-progress">Fortschritt ' +
        UI.escapeHtml(goal.have) +
        "/" +
        UI.escapeHtml(goal.need) +
        (goal.done ? " · erledigt" : "") +
        "</p>";
      head.addEventListener("click", function () {
        openIds[goal.id] = !openIds[goal.id];
        li.classList.toggle("is-open", !!openIds[goal.id]);
        head.setAttribute("aria-expanded", openIds[goal.id] ? "true" : "false");
      });
      li.appendChild(head);
      li.appendChild(body);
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
    renderList(list, redact ? [] : goalRows(player), redact);
  }

  UI.Goals = { render: render, goalRows: goalRows, renderList: renderList };
})(window.Nexus);
