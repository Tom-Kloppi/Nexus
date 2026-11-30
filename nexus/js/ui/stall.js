window.Nexus = window.Nexus || {};

/* Stall-Markt-UI. Ruft nur setStallSlot / clearStallSlot / acceptStall. */
(function (Nexus) {
  var UI = (Nexus.UI = Nexus.UI || {});
  var api = null;

  function canPaySide(player, side) {
    if (!player || !side) {
      return false;
    }
    if (side.kind === "sp") {
      return (player.rolePoints || 0) >= (side.amount || 1);
    }
    var cost = {};
    cost[side.resource] = side.amount || 1;
    return Nexus.canAfford ? Nexus.canAfford(player.resources, cost) : false;
  }

  function openCreate(slotIndex) {
    if (!api || !Nexus.Overlay) {
      return;
    }
    var state = api.getState();
    var me = Nexus.currentPlayer(state);
    if (!me || state.turnPhase !== "build") {
      return;
    }
    var giveSel = {};
    var wantSel = {};
    var givePicker = null;
    var wantPicker = null;

    Nexus.Overlay.open({
      id: "stall-create",
      dismissible: true,
      layer: null,
      mount: function (slot) {
        var panel = document.createElement("div");
        panel.className = "nx-panel nx-stall-create";
        panel.innerHTML =
          '<h3 class="nx-panel-title">Angebot setzen</h3>' +
          '<div class="nx-stall-create-cols">' +
          '<div><h4>Du gibst</h4><div data-give></div>' +
          '<label class="nx-res-picker-row"><input type="checkbox" data-give-sp /> SP statt Ressource</label></div>' +
          '<div class="nx-stall-create-sep" aria-hidden="true">→</div>' +
          '<div><h4>Du willst</h4><div data-want></div>' +
          '<label class="nx-res-picker-row"><input type="checkbox" data-want-sp /> SP statt Ressource</label></div>' +
          "</div>" +
          '<div class="nx-panel-actions">' +
          '<button type="button" class="nx-btn is-ghost" data-act="cancel">Abbrechen</button>' +
          '<button type="button" class="nx-btn" data-act="ok" disabled>Bestätigen</button>' +
          "</div>";
        slot.appendChild(panel);
        var giveHost = panel.querySelector("[data-give]");
        var wantHost = panel.querySelector("[data-want]");
        var giveSp = panel.querySelector("[data-give-sp]");
        var wantSp = panel.querySelector("[data-want-sp]");
        var ok = panel.querySelector('[data-act="ok"]');

        function currentGive() {
          if (giveSp.checked) {
            return { kind: "sp", amount: 1 };
          }
          return UI.primarySideFromSelections(giveSel);
        }
        function currentWant() {
          if (wantSp.checked) {
            return { kind: "sp", amount: 1 };
          }
          return UI.primarySideFromSelections(wantSel);
        }
        function syncOk() {
          var g = currentGive();
          var w = currentWant();
          ok.disabled = !(g && w && canPaySide(me, g));
        }

        givePicker = UI.mountResourcePicker(giveHost, giveSel, {
          maxKeys: 1,
          owned: me.resources,
          minAmount: 1,
          onChange: function (next) {
            giveSel = next;
            if (Object.keys(giveSel).length) {
              giveSp.checked = false;
            }
            syncOk();
          }
        });
        wantPicker = UI.mountResourcePicker(wantHost, wantSel, {
          maxKeys: 1,
          minAmount: 1,
          onChange: function (next) {
            wantSel = next;
            if (Object.keys(wantSel).length) {
              wantSp.checked = false;
            }
            syncOk();
          }
        });
        giveSp.addEventListener("change", function () {
          if (giveSp.checked) {
            giveSel = {};
            givePicker.set({});
          }
          syncOk();
        });
        wantSp.addEventListener("change", function () {
          if (wantSp.checked) {
            wantSel = {};
            wantPicker.set({});
          }
          syncOk();
        });

        panel.querySelector('[data-act="cancel"]').addEventListener("click", function () {
          Nexus.Overlay.close();
        });
        ok.addEventListener("click", function () {
          var give = currentGive();
          var want = currentWant();
          if (!give || !want) {
            return;
          }
          var next = Nexus.setStallSlot(api.getState(), slotIndex, { give: give, want: want });
          if (next === api.getState()) {
            if (Nexus.pushToast) {
              Nexus.pushToast("Stall-Angebot ungültig.");
            }
            return;
          }
          Nexus.Overlay.close();
          api.commit(next);
        });
      }
    });
  }

  function render(state, ui) {
    var panel = document.getElementById("stall-panel");
    var board = document.getElementById("stall-board");
    var countEl = document.getElementById("stall-accept-count");
    if (!panel || !board) {
      return;
    }
    if (!state || state.screen !== "game") {
      panel.hidden = true;
      board.innerHTML = "";
      return;
    }
    panel.hidden = !(ui && ui.dockTab === "market");
    board.className = "stall-board nx-stall-board";
    var me = Nexus.currentPlayer(state);
    var shield = Nexus.isHotSeatShield(state);
    var redact = !!(ui && ui.tutorialRedact);
    var maxAccept = (Nexus.STALL && Nexus.STALL.ACCEPTS_PER_TURN) || 2;
    var accepts = me && !shield ? me.stallAcceptsThisTurn || 0 : 0;
    if (countEl) {
      countEl.textContent =
        shield || redact ? "Annahmen –/" + maxAccept : "Annahmen " + accepts + "/" + maxAccept;
    }
    var canEdit = !shield && !redact && me && state.turnPhase === "build";
    var canAcceptBase = canEdit && accepts < maxAccept;
    var lock = !!(ui && ui.cardPlayLock);

    var players = (state.players || []).slice();
    players.sort(function (a, b) {
      var am = me && a.id === me.id ? 1 : 0;
      var bm = me && b.id === me.id ? 1 : 0;
      return am - bm;
    });

    board.innerHTML = "";
    players.forEach(function (person) {
      var mine = me && person.id === me.id;
      var slots = person.stallSlots || [null, null, null];
      var accent = Nexus.playerColor ? Nexus.playerColor(person) : "var(--accent)";
      var row = document.createElement("article");
      row.className = "nx-stall-row" + (mine ? " is-self" : "");
      row.style.setProperty("--stall-accent", accent);
      var name = document.createElement("p");
      name.className = "nx-stall-name";
      name.textContent = person.name + (mine ? " · du" : "");
      row.appendChild(name);
      var slotsEl = document.createElement("div");
      slotsEl.className = "nx-stall-slots";

      for (var idx = 0; idx < 3; idx++) {
        (function (slotIndex) {
          var slot = slots[slotIndex];
          var filled = !!(slot && slot.give && slot.want);
          var el = document.createElement("div");
          el.className = "nx-stall-slot";
          el.setAttribute("data-stall-owner", person.id);
          el.setAttribute("data-stall-index", String(slotIndex));

          if (!filled) {
            if (mine && canEdit && !lock) {
              el.classList.add("is-add");
              el.tabIndex = 0;
              el.setAttribute("role", "button");
              el.setAttribute("aria-label", "Angebot hinzufügen");
              el.innerHTML = '<span class="nx-stall-plus" aria-hidden="true">+</span>';
              el.addEventListener("click", function () {
                openCreate(slotIndex);
              });
              el.addEventListener("keydown", function (ev) {
                if (ev.key === "Enter" || ev.key === " ") {
                  ev.preventDefault();
                  openCreate(slotIndex);
                }
              });
            } else {
              el.innerHTML =
                '<span class="nx-stall-empty" aria-label="leer" title="leer">○</span>';
            }
          } else {
            el.classList.add("is-filled");
            var afford =
              !mine &&
              canAcceptBase &&
              canPaySide(me, slot.want) &&
              canPaySide(person, slot.give);
            if (!mine) {
              if (!afford || lock) {
                el.classList.add("is-disabled");
                el.setAttribute("aria-disabled", "true");
              } else {
                el.tabIndex = 0;
                el.setAttribute("role", "button");
                el.setAttribute("aria-label", "Angebot annehmen");
              }
            }
            el.innerHTML =
              '<div class="nx-stall-offer">' +
              '<div class="nx-stall-offer-side">' +
              UI.stallSideChips(slot.give) +
              "</div>" +
              '<span class="nx-stall-offer-arrow" aria-hidden="true">↓</span>' +
              '<div class="nx-stall-offer-side">' +
              UI.stallSideChips(slot.want) +
              "</div></div>";
            if (mine && canEdit) {
              var clear = document.createElement("button");
              clear.type = "button";
              clear.className = "nx-stall-clear";
              clear.setAttribute("aria-label", "Angebot entfernen");
              clear.textContent = "×";
              clear.addEventListener("click", function (ev) {
                ev.stopPropagation();
                if (!api) {
                  return;
                }
                var next = Nexus.clearStallSlot(api.getState(), slotIndex);
                api.commit(next);
              });
              el.appendChild(clear);
            }
            if (!mine && afford && !lock) {
              el.addEventListener("click", function () {
                if (!api) {
                  return;
                }
                var next = Nexus.acceptStall(api.getState(), person.id, slotIndex);
                if (next === api.getState()) {
                  if (Nexus.pushToast) {
                    Nexus.pushToast("Annahme nicht möglich.");
                  }
                  return;
                }
                if (Nexus.pushToast) {
                  Nexus.pushToast("Stall-Handel angenommen.");
                }
                api.commit(next);
              });
            }
          }
          slotsEl.appendChild(el);
        })(idx);
      }
      row.appendChild(slotsEl);
      board.appendChild(row);
    });
  }

  function install(nextApi) {
    api = nextApi;
  }

  UI.Stall = { render: render, install: install, openCreate: openCreate };
})(window.Nexus);
