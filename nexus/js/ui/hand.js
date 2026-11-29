window.Nexus = window.Nexus || {};

/* Hand-Fächer, Play-Sequenz, Handy-Modus. Ruft playInnovationCard / resolvePressure. */
(function (Nexus) {
  var UI = (Nexus.UI = Nexus.UI || {});
  var api = null;
  var playBusy = false;
  var hostEl = null;

  function handLimit() {
    return (Nexus.CONSTANTS && Nexus.CONSTANTS.HAND_LIMIT) || 7;
  }

  function canPlay(state) {
    return (
      state &&
      state.screen === "game" &&
      state.turnPhase === "build" &&
      !state.pendingPressure &&
      !playBusy &&
      !(api && api.getUi && api.getUi().cardPlayLock)
    );
  }

  function setLock(on) {
    playBusy = !!on;
    if (api && api.getUi) {
      api.getUi().cardPlayLock = !!on;
    }
    document.body.classList.toggle("is-card-play-lock", !!on);
  }

  function fanMetrics(count) {
    var limit = handLimit();
    var n = Math.max(1, count);
    var overlap =
      n <= 3
        ? 2.2
        : 2.2 + ((n - 3) / Math.max(1, limit - 3)) * 1.6;
    var angle =
      n <= 2
        ? 6
        : Math.max(3, 10 - (n / limit) * 7);
    return { overlap: overlap, angle: angle };
  }

  function ensureHost() {
    hostEl = document.getElementById("hand-fan");
    if (!hostEl) {
      return null;
    }
    hostEl.classList.add("nx-hand-host");
    return hostEl;
  }

  function playTimings() {
    var reduce =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      return { fly: 80, hold: 900, exit: 120 };
    }
    return { fly: 560, hold: 1750, exit: 420 };
  }

  function runPlaySequence(cardNode, afterFly) {
    setLock(true);
    var timings = playTimings();
    var rect = cardNode.getBoundingClientRect();
    var targetW = Math.min(window.innerWidth * 0.72, 18 * 16);
    var targetH = Math.min(window.innerWidth * 0.72 * 1.38, 24.5 * 16);
    var fromX = rect.left + rect.width / 2 - window.innerWidth / 2;
    var fromY = rect.top + rect.height / 2 - window.innerHeight / 2;
    var fromScale = Math.max(0.28, Math.min(0.72, rect.width / targetW));
    var fromRot = ((Math.random() * 10) - 5).toFixed(1) + "deg";

    cardNode.classList.add("is-playing-source");
    var clone = cardNode.cloneNode(true);
    clone.classList.remove("is-playing-source");
    clone.classList.add("nx-hand-play-card");
    clone.removeAttribute("disabled");
    clone.style.pointerEvents = "none";
    clone.style.setProperty("--play-from-x", fromX.toFixed(1) + "px");
    clone.style.setProperty("--play-from-y", fromY.toFixed(1) + "px");
    clone.style.setProperty("--play-from-scale", String(fromScale));
    clone.style.setProperty("--play-from-rot", fromRot);
    clone.style.setProperty("--play-fly-dur", timings.fly + "ms");
    clone.style.setProperty("--play-exit-dur", timings.exit + "ms");

    Nexus.Overlay.open({
      id: "card-play",
      dismissible: false,
      layer: "card-play",
      content: clone,
      queue: false
    });

    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        clone.classList.add("is-in");
      });
    });

    window.setTimeout(function () {
      if (typeof afterFly === "function") {
        afterFly();
      }
      window.setTimeout(function () {
        clone.classList.remove("is-in");
        clone.classList.add("is-out");
        window.setTimeout(function () {
          Nexus.Overlay.close();
          setLock(false);
          if (api) {
            UI.Hand.render(api.getState(), api.getUi ? api.getUi() : null);
          }
        }, timings.exit);
      }, timings.hold);
    }, timings.fly);
  }

  function openPhonePressureTarget(handIndex, card) {
    var state = api.getState();
    var me = Nexus.currentPlayer(state);
    var others = (state.players || []).filter(function (p) {
      return me && p.id !== me.id;
    });
    if (!others.length) {
      if (Nexus.Sfx) {
        Nexus.Sfx.play("error");
      }
      return;
    }
    setLock(true);
    Nexus.Overlay.open({
      id: "card-phone",
      dismissible: false,
      layer: "card-play",
      queue: false,
      mount: function (slot) {
        var wrap = document.createElement("div");
        wrap.className = "nx-card is-pressure is-phone";
        wrap.innerHTML =
          '<span class="nx-card-corner" aria-hidden="true"></span>' +
          '<div class="nx-card-phone-layout">' +
          '<p class="nx-card-phone-ask">Ziel wählen</p>' +
          '<p class="nx-card-text">' +
          UI.escapeHtml(card.name || "Druckstück") +
          "</p>" +
          '<div class="nx-card-phone-body" data-body></div>' +
          '<div class="nx-card-phone-actions" data-actions></div>' +
          "</div>";
        var body = wrap.querySelector("[data-body]");
        var actions = wrap.querySelector("[data-actions]");
        others.forEach(function (p) {
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "nx-btn";
          btn.textContent = p.name;
          btn.addEventListener("click", function () {
            var base = api.getState();
            var next = Nexus.playInnovationCard(base, handIndex, { targetId: p.id });
            Nexus.Overlay.close();
            if (next !== base) {
              if (Nexus.Sfx) {
                Nexus.Sfx.play("card");
              }
              api.commit(next);
            }
            setLock(false);
          });
          actions.appendChild(btn);
        });
        body.innerHTML =
          '<p class="nx-card-text">' + UI.escapeHtml(card.text || "") + "</p>";
        slot.appendChild(wrap);
      }
    });
  }

  function openPhonePressureResolve(state) {
    var pending = state.pendingPressure;
    if (!pending) {
      return;
    }
    var card = pending.card || {};
    var pay = (card.pressure && card.pressure.pay) || {};
    var payBits = Object.keys(pay)
      .filter(function (k) {
        return pay[k];
      })
      .map(function (k) {
        return UI.resourceChip(k, pay[k]);
      })
      .join("");
    var karmaAmt =
      (card.pressure && (card.pressure.orKarma != null ? card.pressure.orKarma : card.pressure.orRisk)) ||
      2;

    setLock(true);
    Nexus.Overlay.open({
      id: "card-pressure-resolve",
      dismissible: false,
      layer: "card-play",
      queue: false,
      mount: function (slot) {
        var wrap = document.createElement("div");
        wrap.className = "nx-card is-pressure is-phone";
        wrap.innerHTML =
          '<span class="nx-card-corner" aria-hidden="true"></span>' +
          '<div class="nx-card-phone-layout">' +
          '<p class="nx-card-phone-ask">' +
          UI.escapeHtml(card.name || "Druckstück") +
          "</p>" +
          '<p class="nx-card-text">' +
          UI.escapeHtml(card.text || "") +
          "</p>" +
          '<div class="nx-card-phone-body"><div class="nx-card-fx">' +
          payBits +
          "</div></div>" +
          '<div class="nx-card-phone-actions">' +
          '<button type="button" class="nx-btn" data-choice="pay">Zahlen</button>' +
          '<button type="button" class="nx-btn is-ghost" data-choice="risk">Karma −' +
          UI.escapeHtml(karmaAmt) +
          "</button>" +
          "</div></div>";
        var toPlayer = null;
        (state.players || []).forEach(function (p) {
          if (p.id === pending.toId) {
            toPlayer = p;
          }
        });
        var canPay =
          toPlayer && Nexus.canAfford ? Nexus.canAfford(toPlayer.resources, pay) : false;
        wrap.querySelectorAll("[data-choice]").forEach(function (btn) {
          if (btn.getAttribute("data-choice") === "pay" && !canPay) {
            btn.disabled = true;
            btn.classList.add("is-disabled");
          }
          btn.addEventListener("click", function () {
            if (btn.disabled) {
              return;
            }
            var choice = btn.getAttribute("data-choice");
            var next = Nexus.resolvePressure(api.getState(), choice);
            Nexus.Overlay.close();
            if (next !== api.getState()) {
              if (Nexus.Sfx) {
                Nexus.Sfx.play("card");
              }
              api.commit(next);
            }
            setLock(false);
          });
        });
        slot.appendChild(wrap);
      }
    });
  }

  function playCard(entry, button) {
    var state = api.getState();
    if (!canPlay(state)) {
      if (Nexus.Sfx) {
        Nexus.Sfx.play("error");
      }
      return;
    }
    var card = entry.card;
    var kind = card.kind || "briefing";
    if (kind === "pressure") {
      openPhonePressureTarget(entry.index, card);
      return;
    }
    runPlaySequence(button, function () {
      var base = api.getState();
      var next = Nexus.playInnovationCard(base, entry.index);
      if (next !== base) {
        if (Nexus.Sfx) {
          Nexus.Sfx.play("card");
        }
        api.commit(next);
      }
    });
  }

  function render(state, ui) {
    var host = ensureHost();
    if (!host) {
      return;
    }
    if (!state || state.screen !== "game" || Nexus.isHotSeatShield(state)) {
      host.innerHTML = "";
      return;
    }
    var me = Nexus.currentPlayer(state);
    var pending = state.pendingPressure;
    var myPressure =
      pending && me && pending.toId === me.id && state.turnPhase === "build";
    if (myPressure) {
      if (!Nexus.Overlay.isOpen("card-pressure-resolve") && !Nexus.Overlay.isOpen("card-phone")) {
        openPhonePressureResolve(state);
      }
    } else if (Nexus.Overlay.isOpen("card-pressure-resolve")) {
      Nexus.Overlay.close();
      setLock(false);
    }

    var rawHand = (Nexus.currentPlayer(state) && Nexus.currentPlayer(state).handCards) || [];
    var catOrder = { green: 0, privacy: 1, mobility: 2, general: 3 };
    var kindOrder = { briefing: 0, mandate: 1, pressure: 2 };
    var hand = rawHand
      .map(function (card, index) {
        return { card: card, index: index };
      })
      .sort(function (a, b) {
        var ca = catOrder[a.card.category] != null ? catOrder[a.card.category] : 9;
        var cb = catOrder[b.card.category] != null ? catOrder[b.card.category] : 9;
        if (ca !== cb) {
          return ca - cb;
        }
        var ka = kindOrder[a.card.kind || "briefing"] != null ? kindOrder[a.card.kind || "briefing"] : 9;
        var kb = kindOrder[b.card.kind || "briefing"] != null ? kindOrder[b.card.kind || "briefing"] : 9;
        if (ka !== kb) {
          return ka - kb;
        }
        return a.index - b.index;
      });

    var metrics = fanMetrics(hand.length);
    host.style.setProperty("--nx-hand-overlap", metrics.overlap + "rem");
    host.style.setProperty("--nx-hand-fan-angle", metrics.angle + "deg");

    var label = document.createElement("p");
    label.className = "nx-hand-label nx-rail-label";
    label.textContent = "Deine Hand";

    var fan = document.createElement("div");
    fan.className = "nx-hand";
    fan.style.setProperty("--hand-count", String(hand.length));

    fan.addEventListener("mouseenter", function () {
      fan.classList.add("is-hover");
    });
    fan.addEventListener("mouseleave", function () {
      fan.classList.remove("is-hover");
    });

    var playable = canPlay(state) && !(ui && ui.cardPlayLock);
    hand.forEach(function (entry, i) {
      /* Left-anchored fan: index 0 at origin, others fan right */
      var offset = i;
      var rot = (i - (hand.length - 1) / 2) * metrics.angle;
      var x = offset * metrics.overlap;
      var slot = document.createElement("div");
      slot.className = "nx-hand-slot";
      slot.style.setProperty("--slot-rot", rot + "deg");
      slot.style.setProperty("--slot-x", x + "rem");
      slot.style.setProperty("--slot-x-spread", offset * (metrics.overlap + 0.55) + "rem");
      slot.style.transform = "translateX(var(--slot-x))";
      slot.style.zIndex = String(10 + i);

      var kind = entry.card.kind || "briefing";
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nx-card is-" + kind + (playable ? "" : " is-dimmed");
      btn.innerHTML =
        '<span class="nx-card-corner" aria-hidden="true"></span>' +
        '<span class="nx-card-kind"><span class="nx-card-kind-icon is-' +
        kind +
        '"></span>' +
        UI.escapeHtml(UI.kindLabel(kind)) +
        '</span><h3 class="nx-card-title">' +
        UI.escapeHtml(entry.card.name || "Akte") +
        "</h3>" +
        (entry.card.text
          ? '<p class="nx-card-text">' + UI.escapeHtml(entry.card.text) + "</p>"
          : "") +
        '<div class="nx-card-fx">' +
        UI.fxRow(UI.effectBits(entry.card)) +
        "</div>";
      btn.setAttribute("data-help-title", entry.card.name || "Akte");
      btn.setAttribute("data-help", entry.card.text || "");
      if (!playable) {
        btn.disabled = true;
      }
      btn.addEventListener("click", function (ev) {
        ev.preventDefault();
        if (!playable) {
          return;
        }
        playCard(entry, btn);
      });
      slot.appendChild(btn);
      fan.appendChild(slot);
    });

    host.innerHTML = "";
    if (hand.length) {
      host.appendChild(label);
      host.appendChild(fan);
    }
  }

  function install(nextApi) {
    api = nextApi;
  }

  function isBusy() {
    return playBusy;
  }

  UI.Hand = { render: render, install: install, isBusy: isBusy };
})(window.Nexus);
