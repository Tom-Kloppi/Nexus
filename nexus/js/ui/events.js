window.Nexus = window.Nexus || {};

/* Events als Eventkarten im Overlay. applyEventChoice nur aufrufen. */
(function (Nexus) {
  var UI = (Nexus.UI = Nexus.UI || {});
  var api = null;
  var hintTimer = 0;
  var showingId = null;

  function polarityClass(event) {
    if (!event) {
      return "event-neutral";
    }
    if (event.polarity === "good" || event.extreme === "good") {
      return "event-good";
    }
    if (event.polarity === "bad" || event.extreme === "bad" || event.extreme === true) {
      return "event-bad";
    }
    if (event.source === "karma" && event.polarity === "good") {
      return "event-good";
    }
    if (event.source === "karma") {
      return event.polarity === "bad" ? "event-bad" : "event-neutral";
    }
    return "event-neutral";
  }

  function polarityLabel(event) {
    var cls = polarityClass(event);
    if (cls === "event-good") {
      return "Positiv";
    }
    if (cls === "event-bad") {
      return "Negativ";
    }
    return "Neutral";
  }

  function closeLegacyModal() {
    var shell = document.getElementById("event-modal");
    if (shell && Nexus.hideModalNow) {
      Nexus.hideModalNow(shell);
    } else if (shell) {
      shell.hidden = true;
      shell.classList.remove("is-open");
    }
  }

  function mountEventCard(slot, state, ui) {
    var player = Nexus.currentPlayer(state);
    var event = player && player.pendingEvent;
    if (!event) {
      return;
    }
    var variant = polarityClass(event);
    var card = document.createElement("div");
    card.className = "nx-card nx-event-card is-" + variant;
    var isKarma = event.source === "karma" || event.polarity || event.extreme;
    card.innerHTML =
      '<span class="nx-card-corner" aria-hidden="true"></span>' +
      '<span class="nx-card-kind"><span class="nx-card-kind-icon is-event"></span>' +
      UI.escapeHtml(isKarma ? "Karma-Ereignis" : "Ereignis") +
      " · " +
      UI.escapeHtml(polarityLabel(event)) +
      "</span>" +
      '<h3 class="nx-card-title">' +
      UI.escapeHtml(event.title || "Ereignis") +
      "</h3>" +
      '<p class="nx-card-text">' +
      UI.escapeHtml(event.text || "") +
      "</p>" +
      '<div class="nx-event-choices" data-choices></div>' +
      '<div class="nx-event-choices" data-picks hidden></div>' +
      '<p class="nx-event-hint" data-hint>Tippen, um zu wählen — kein Zeitdruck.</p>';

    var choicesEl = card.querySelector("[data-choices]");
    var picksEl = card.querySelector("[data-picks]");
    var hint = card.querySelector("[data-hint]");
    var showPick = !!(ui && ui.investorAwaitingResource);
    var showPlayerPick = !!(ui && ui.eventAwaitingPlayer && ui.eventPendingChoice);

    if (showPick) {
      choicesEl.hidden = true;
      picksEl.hidden = false;
      (Nexus.RESOURCE_KEYS || []).forEach(function (key) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "nx-btn is-ghost";
        btn.innerHTML = (Nexus.RESOURCE_ICONS && Nexus.RESOURCE_ICONS[key]) || key;
        btn.addEventListener("click", function () {
          if (!api) {
            return;
          }
          var localUi = api.getUi ? api.getUi() : ui;
          var choiceId = (localUi && localUi.eventPendingChoice) || "a";
          if (localUi) {
            localUi.investorAwaitingResource = false;
            localUi.eventPendingChoice = null;
          }
          showingId = null;
          Nexus.Overlay.close();
          api.commit(Nexus.applyEventChoice(api.getState(), choiceId, { resource: key }));
        });
        picksEl.appendChild(btn);
      });
    } else if (showPlayerPick) {
      choicesEl.hidden = true;
      picksEl.hidden = false;
      var me = Nexus.currentPlayer(state);
      (state.players || [])
        .filter(function (p) {
          return !me || p.id !== me.id;
        })
        .forEach(function (p) {
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "nx-btn";
          btn.textContent = p.name;
          btn.addEventListener("click", function () {
            if (!api) {
              return;
            }
            showingId = null;
            Nexus.Overlay.close();
            api.commit(
              Nexus.applyEventChoice(api.getState(), ui.eventPendingChoice, { playerId: p.id })
            );
          });
          picksEl.appendChild(btn);
        });
    } else {
      (event.choices || []).forEach(function (choice) {
        var disabled = Nexus.canChooseEventOption
          ? !Nexus.canChooseEventOption(state, choice.id)
          : false;
        if (choice.needsPlayerPick && (state.players || []).length < 2) {
          disabled = true;
        }
        if (
          choice.effects &&
          choice.effects.spendOwnRolePoints &&
          (player.rolePoints || 0) < choice.effects.spendOwnRolePoints
        ) {
          disabled = true;
        }
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "nx-btn" + (disabled ? "" : "");
        btn.disabled = disabled;
        btn.title = choice.summary || "";
        btn.innerHTML =
          "<span>" +
          UI.escapeHtml(choice.label) +
          "</span>";
        btn.addEventListener("click", function () {
          if (disabled || !api) {
            return;
          }
          var localUi = api.getUi ? api.getUi() : ui;
          if (choice.needsResourcePick) {
            if (localUi) {
              localUi.investorAwaitingResource = true;
              localUi.eventAwaitingPlayer = false;
              localUi.eventPendingChoice = choice.id;
            }
            showingId = null;
            Nexus.Overlay.close();
            UI.Events.render(api.getState(), localUi);
            return;
          }
          if (choice.needsPlayerPick) {
            if (localUi) {
              localUi.eventAwaitingPlayer = true;
              localUi.eventPendingChoice = choice.id;
            }
            showingId = null;
            Nexus.Overlay.close();
            UI.Events.render(api.getState(), localUi);
            return;
          }
          showingId = null;
          Nexus.Overlay.close();
          api.commit(Nexus.applyEventChoice(api.getState(), choice.id));
        });
        choicesEl.appendChild(btn);
      });
    }

    slot.appendChild(card);
    if (hintTimer) {
      window.clearTimeout(hintTimer);
    }
    hintTimer = window.setTimeout(function () {
      if (hint) {
        hint.classList.add("is-show");
      }
    }, 6000);
  }

  function render(state, ui) {
    closeLegacyModal();
    if (!state || state.screen !== "game" || state.turnPhase !== "event") {
      if (showingId && Nexus.Overlay.isOpen("event-card")) {
        showingId = null;
        Nexus.Overlay.close();
      }
      return;
    }
    var player = Nexus.currentPlayer(state);
    var event = player && player.pendingEvent;
    if (!event) {
      return;
    }
    var pickKey = "";
    if (ui && ui.investorAwaitingResource) {
      pickKey = "-res";
    } else if (ui && ui.eventAwaitingPlayer) {
      pickKey = "-pl";
    }
    var eid = (event.id || event.title || "event") + pickKey;
    if (showingId === eid && Nexus.Overlay.isOpen("event-card")) {
      return;
    }
    if (Nexus.Overlay.isOpen() && !Nexus.Overlay.isOpen("event-card")) {
      /* Queue hinter anderem Overlay */
      Nexus.Overlay.open({
        id: "event-card",
        dismissible: false,
        layer: "event",
        mount: function (slot) {
          showingId = eid;
          mountEventCard(slot, api ? api.getState() : state, api && api.getUi ? api.getUi() : ui);
        }
      });
      return;
    }
    showingId = eid;
    Nexus.Overlay.open({
      id: "event-card",
      dismissible: false,
      layer: "event",
      queue: false,
      mount: function (slot) {
        mountEventCard(slot, api ? api.getState() : state, api && api.getUi ? api.getUi() : ui);
      },
      onClose: function () {
        showingId = null;
        if (hintTimer) {
          window.clearTimeout(hintTimer);
          hintTimer = 0;
        }
      }
    });
  }

  function install(nextApi) {
    api = nextApi;
  }

  UI.Events = { render: render, install: install };
})(window.Nexus);
