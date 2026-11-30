window.Nexus = window.Nexus || {};

/* Setup/Role/Handoff/End Screen-Render. Keine Regeln. */
(function (Nexus) {
  var UI = (Nexus.UI = Nexus.UI || {});
  var openRank = {};

  function esc(value) {
    return UI.escapeHtml ? UI.escapeHtml(value) : String(value == null ? "" : value);
  }

  function renderRoleReveal(state, ui) {
    var body = document.getElementById("role-reveal-body");
    var title = document.getElementById("role-reveal-player");
    var hint = document.getElementById("role-reveal-hint");
    var cta = document.getElementById("btn-role-reveal-ok");
    if (!body) {
      return;
    }
    if (title) {
      title.textContent = "Wer spielt mit?";
    }
    var starter = state.players && state.players[0] ? state.players[0].name : "Spieler 1";
    if (hint) {
      hint.textContent =
        "Jede Person hat ein eigenes Ziel. Alle am Tisch sehen das. Danach ist " +
        starter +
        " in der ersten Woche dran.";
    }
    if (cta) {
      cta.textContent = "Weiter · " + starter;
    }
    if (ui && ui.tutorialRedact) {
      body.innerHTML = '<p class="role-cover-redact">In der Spielerklärung bleiben die Ziele zu.</p>';
      return;
    }
    body.innerHTML =
      '<div class="nx-role-grid">' +
      (state.players || [])
        .map(function (person) {
          var personRole = Nexus.ROLES_BY_ID[person.roleId];
          var personProgress = personRole ? Nexus.computeRoleProgress(state, person) : null;
          if (!personRole || !personProgress) {
            return "";
          }
          var accent = Nexus.playerColor ? Nexus.playerColor(person) : "var(--accent)";
          var face = Nexus.roleAvatarSvg ? Nexus.roleAvatarSvg(personRole.id, 96) : "";
          var moreId = "role-more-" + person.id;
          return (
            '<article class="nx-role-card" style="--role-accent:' +
            accent +
            ";--role-point-color:" +
            (personRole.pointColor || accent) +
            '">' +
            '<div class="nx-role-card-face">' +
            face +
            "</div>" +
            '<p class="nx-role-seat">' +
            esc(person.name) +
            "</p>" +
            "<h3>" +
            esc(personRole.character) +
            "</h3>" +
            (personRole.title
              ? '<p class="nx-role-title">' + esc(personRole.title) + "</p>"
              : "") +
            (personRole.party && personRole.party !== "—"
              ? '<p class="nx-role-party">' + esc(personRole.party) + " · " + esc(personRole.name) + "</p>"
              : '<p class="nx-role-party">' + esc(personRole.name) + "</p>") +
            '<p class="nx-role-metric"><span class="nx-role-metric-dot" aria-hidden="true"></span>' +
            esc(personRole.pointLabel || "Deine Punkte") +
            " · Ziel " +
            esc(personProgress.target) +
            "</p>" +
            '<p class="nx-role-bio">' +
            esc(personRole.bio || personRole.pitch || personRole.name) +
            "</p>" +
            '<button type="button" class="nx-role-toggle" data-more="' +
            moreId +
            '" aria-expanded="false">Mehr zum Ziel</button>' +
            '<p class="nx-role-more" id="' +
            moreId +
            '" hidden>' +
            esc(personRole.alignment || "") +
            (personRole.how ? " · " + esc(personRole.how) : "") +
            "</p>" +
            "</article>"
          );
        })
        .join("") +
      "</div>";
    body.querySelectorAll(".nx-role-toggle").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-more");
        var more = document.getElementById(id);
        if (!more) {
          return;
        }
        var open = more.hidden;
        more.hidden = !open;
        btn.setAttribute("aria-expanded", open ? "true" : "false");
        btn.textContent = open ? "Weniger" : "Mehr";
      });
    });
  }

  function handoffChips(state, player) {
    var chips = [];
    var session = state.tradeSession;
    if (session && (session.phase === "to_partner" || session.phase === "to_owner")) {
      chips.push({ label: "Handel wartet", accent: true });
    }
    var zones = (state.zones || []).filter(function (z) {
      return z.ownerId === player.id;
    });
    if (!zones.length) {
      chips.push({ label: "Noch keine Felder" });
    } else {
      chips.push({ label: "Produktion startet" });
    }
    if ((state.pendingNotices || []).length) {
      chips.push({ label: "Hinweise" });
    }
    return chips.slice(0, 2);
  }

  function renderHandoff(state) {
    var player = Nexus.currentPlayer(state);
    var nameEl = document.getElementById("handoff-player");
    var chipsEl = document.getElementById("handoff-chips");
    var hint = document.getElementById("handoff-hint");
    var cta = document.getElementById("btn-handoff-ok");
    var panel = document.querySelector("#handoff-modal .nx-handoff-panel");
    if (!player) {
      return;
    }
    var color = Nexus.playerColor ? Nexus.playerColor(player) : "var(--accent)";
    if (panel) {
      panel.style.setProperty("--player-color", color);
    }
    if (nameEl) {
      nameEl.textContent = player.name;
    }
    if (cta) {
      cta.textContent = "Ich bin " + player.name;
    }
    if (chipsEl) {
      chipsEl.innerHTML = handoffChips(state, player)
        .map(function (chip) {
          return (
            '<span class="nx-chip' +
            (chip.accent ? " is-accent" : "") +
            '">' +
            esc(chip.label) +
            "</span>"
          );
        })
        .join("");
    }
    if (hint) {
      hint.textContent = "Gerät an " + player.name + " weitergeben.";
    }
  }

  function ownSp(entry, player) {
    if (player && Nexus.ownVictoryPoints) {
      return Nexus.ownVictoryPoints(player);
    }
    if (entry && entry.ownPoints != null) {
      return entry.ownPoints;
    }
    return entry && entry.totalPercent != null ? entry.totalPercent : 0;
  }

  function renderEnd(state, ui) {
    var hero = document.getElementById("winner-hero");
    var list = document.getElementById("score-players");
    var title = document.getElementById("end-screen-title");
    var reason = document.getElementById("end-screen-reason");
    if (!list || !state.finalScores) {
      return;
    }
    var winner = (state.players || []).filter(function (p) {
      return p.id === state.winnerId;
    })[0];
    var winnerRole = winner ? Nexus.ROLES_BY_ID[winner.roleId] : null;
    var winnerColor =
      winner && Nexus.playerColor ? Nexus.playerColor(winner) : "var(--accent)";

    var winLine = "";
    if (!winner) {
      winLine = "Ihr seid die Hoffnung der Stadt — zusammen könnt ihr sie zur besten Stadt aller Zeiten werden lassen!";
    } else if (state.winReason === "instant") {
      winLine = "Deine Politik hat sich durchgesetzt!";
    } else if (state.winReason === "fallback") {
      winLine =
        "Du hast am meisten verwirklicht. Es war knapp, aber am Ende hat dich dein guter Wille zum Sieg geführt!";
    } else {
      winLine = "Deine Politik hat sich durchgesetzt!";
    }

    if (title) {
      title.textContent =
        state.winReason === "instant" ? "Dein Ziel erfüllt" : "Probezeit in Speeshain vorbei";
    }
    if (reason) {
      reason.textContent = winner
        ? winLine +
          " · " +
          winner.name +
          (state.winReason === "instant"
            ? " hat 10 Punkte in der eigenen Kategorie."
            : state.winReason === "fallback"
              ? " hat die meisten Punkte. Gleichstand: Karma entscheidet."
              : " hat die meisten Punkte in der eigenen Kategorie.")
        : winLine;
    }

    if (hero) {
      if (winner && winnerRole) {
        hero.hidden = false;
        hero.style.setProperty("--winner-color", winnerColor);
        hero.innerHTML =
          '<div class="nx-winner-face">' +
          (Nexus.roleAvatarSvg ? Nexus.roleAvatarSvg(winnerRole.id, 120) : "") +
          "</div>" +
          "<div>" +
          '<p class="nx-winner-label">Stadtoberhaupt von Speeshain</p>' +
          '<p class="nx-winner-name">' +
          esc(winner.name) +
          "</p>" +
          '<p class="nx-winner-metric">' +
          esc(winnerRole.pointLabel || "Deine Punkte") +
          " · " +
          esc(Nexus.ownVictoryPoints ? Nexus.ownVictoryPoints(winner) : "") +
          "/10</p>" +
          '<p class="nx-winner-quote">' +
          esc(winLine) +
          "</p>" +
          "</div>";
      } else {
        hero.hidden = true;
        hero.innerHTML = "";
      }
    }

    var ranked = state.finalScores.slice().sort(function (a, b) {
      var pa = (state.players || []).filter(function (p) {
        return p.id === a.playerId;
      })[0];
      var pb = (state.players || []).filter(function (p) {
        return p.id === b.playerId;
      })[0];
      return ownSp(b, pb) - ownSp(a, pa);
    });

    list.className = "score-players nx-rank-list";
    list.innerHTML = "";
    ranked.forEach(function (entry, index) {
      var player = (state.players || []).filter(function (p) {
        return p.id === entry.playerId;
      })[0];
      var role = player ? Nexus.ROLES_BY_ID[player.roleId] : null;
      var isWinner = entry.playerId === state.winnerId;
      var color = player && Nexus.playerColor ? Nexus.playerColor(player) : "var(--accent)";
      var redact = !!(ui && ui.tutorialRedact);
      var li = document.createElement("li");
      li.className =
        "nx-rank-row" +
        (isWinner ? " is-winner" : "") +
        (openRank[entry.playerId] || isWinner ? " is-open" : "");
      li.style.setProperty("--player-color", color);
      var head = document.createElement("button");
      head.type = "button";
      head.className = "nx-rank-head";
      head.innerHTML =
        '<span class="nx-rank-place">' +
        (index + 1) +
        '</span><span class="nx-rank-name">' +
        esc(entry.playerName) +
        (role && !redact ? " · " + esc(role.character) : "") +
        '</span><span class="nx-rank-sp">' +
        (redact ? "—" : ownSp(entry, player) + " P") +
        "</span>";
      var body = document.createElement("div");
      body.className = "nx-rank-body";
      if (redact) {
        body.textContent = "Ziele nur auf deinem Zug";
      } else if (entry.subGoals && entry.subGoals.length) {
        body.innerHTML = entry.subGoals
          .map(function (goal) {
            return (
              '<span class="nx-chip">' +
              esc(goal.label) +
              " · " +
              esc(goal.currentPercent) +
              "%</span>"
            );
          })
          .join("");
      } else if (role) {
        body.innerHTML = '<span class="nx-chip">' + esc(role.name) + "</span>";
      }
      head.addEventListener("click", function () {
        openRank[entry.playerId] = !li.classList.contains("is-open");
        li.classList.toggle("is-open");
      });
      if (isWinner && openRank[entry.playerId] == null) {
        openRank[entry.playerId] = true;
        li.classList.add("is-open");
      }
      li.appendChild(head);
      li.appendChild(body);
      list.appendChild(li);
    });
  }

  UI.Screens = {
    renderRoleReveal: renderRoleReveal,
    renderHandoff: renderHandoff,
    renderEnd: renderEnd
  };
})(window.Nexus);
