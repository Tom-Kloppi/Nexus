window.Nexus = window.Nexus || {};

/* Oberfläche für Markt, Feldmenü, Hilfe, Speicher, Debug. Keine Regeln. */
(function (Nexus) {
  var api = null;
  var menu;
  var tip;
  var guide;
  var debugPanel;
  var devRunPanel;
  var fan;
  var inbox;
  var drawBtn;
  var drawPile;
  var pressureHost;
  var chapter;
  var tipTimer = 0;
  var holdTimer = 0;
  var lineDraft = [];
  var devRun = false;
  var difficulty = "normal";
  var beginner = false;
  var audio;
  var lastPhase = "";
  var suppressClose = false;
  var winPlayed = false;
  var buildMenuState = null;
  var lastOpenMarketIds = null;

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) {
      node.className = cls;
    }
    if (text) {
      node.textContent = text;
    }
    return node;
  }

  function beep(freq, dur) {
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      var osc = audio.createOscillator();
      var gain = audio.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.04, audio.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + dur);
      osc.connect(gain);
      gain.connect(audio.destination);
      osc.start();
      osc.stop(audio.currentTime + dur);
    } catch (err) {
      /* ohne Audio bleibt das Spiel still */
    }
  }

  Nexus.Sfx = {
    muted: false,
    play: function (name) {
      if (Nexus.Sfx.muted) {
        return;
      }
      if (name === "build") {
        beep(520, 0.08);
      } else if (name === "card") {
        beep(660, 0.07);
      } else if (name === "roll") {
        beep(340, 0.12);
      } else if (name === "error") {
        beep(180, 0.14);
      } else if (name === "win") {
        beep(720, 0.16);
      }
    }
  };

  function place(node, x, y) {
    var width = node.offsetWidth || 220;
    var height = node.offsetHeight || 80;
    var left = Math.min(window.innerWidth - width - 8, Math.max(8, x));
    var top = Math.min(window.innerHeight - height - 8, Math.max(8, y));
    node.style.left = left + "px";
    node.style.top = top + "px";
  }

  function figureMarkup(kind) {
    /* Geld: gleiches Markup wie Ressourcen-Chip (Kreis + S), nicht leerer Ring. */
    if ((kind === "money" || kind === "coin") && Nexus.RESOURCE_MARKUP && Nexus.RESOURCE_MARKUP.money) {
      return (
        "<svg class='nx-fig' viewBox='0 0 24 24' aria-hidden='true'><g fill='none' stroke='currentColor' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'>" +
        Nexus.RESOURCE_MARKUP.money +
        "</g></svg>"
      );
    }
    if (kind === "bolt" && Nexus.RESOURCE_MARKUP && Nexus.RESOURCE_MARKUP.energy) {
      return (
        "<svg class='nx-fig' viewBox='0 0 24 24' aria-hidden='true'><g fill='none' stroke='currentColor' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'>" +
        Nexus.RESOURCE_MARKUP.energy +
        "</g></svg>"
      );
    }
    if (kind === "arrows" && Nexus.RESOURCE_MARKUP && Nexus.RESOURCE_MARKUP.bandwidth) {
      return (
        "<svg class='nx-fig' viewBox='0 0 24 24' aria-hidden='true'><g fill='none' stroke='currentColor' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'>" +
        Nexus.RESOURCE_MARKUP.bandwidth +
        "</g></svg>"
      );
    }
    if (kind === "more") {
      return (
        "<svg class='nx-fig nx-fig--more' viewBox='0 0 24 24' aria-hidden='true'>" +
        "<circle cx='5' cy='12' r='2' fill='currentColor' stroke='none'/>" +
        "<circle cx='12' cy='12' r='2' fill='currentColor' stroke='none'/>" +
        "<circle cx='19' cy='12' r='2' fill='currentColor' stroke='none'/>" +
        "</svg>"
      );
    }
    var paths = {
      bolt: "M13 2 L6 14 H12 L10 22 L18 10 H12 Z",
      coin: "M12 4 A8 8 0 1 0 12 20 A8 8 0 1 0 12 4 M12 8 V16",
      money: "M12 4 A8 8 0 1 0 12 20 A8 8 0 1 0 12 4 M12 8 V16",
      arrows: "M12 3 V21 M8 7 L12 3 L16 7 M8 17 L12 21 L16 17",
      shield: "M12 3 L19 6 V12 C19 17 12 21 12 21 C12 21 5 17 5 12 V6 Z",
      bus: "M6 6 H18 V16 H6 Z M8 16 V19 M16 16 V19 M9 9 H15",
      link: "M9 12 H15 M8 9 H10 A3 3 0 0 1 10 15 H8 M16 9 H14 A3 3 0 0 0 14 15 H16",
      leaf: "M6 18 C6 10 12 4 20 4 C18 12 12 18 6 18 Z"
    };
    var d = paths[kind] || paths.bolt;
    return "<svg class='nx-fig' viewBox='0 0 24 24' aria-hidden='true'><path d='" + d + "'/></svg>";
  }

  function showTip(title, body, example, x, y, figure) {
    if (!tip) {
      return;
    }
    tip.hidden = false;
    tip.innerHTML = figureMarkup(figure || "bolt");
    tip.appendChild(el("strong", "", title || "Hinweis"));
    tip.appendChild(el("p", "", body || ""));
    if (example) {
      tip.appendChild(el("p", "ex", example));
    }
    place(tip, (x || 0) + 14, (y || 0) + 16);
  }

  function hideTip() {
    if (tip) {
      tip.hidden = true;
    }
  }

  function bindTips() {
    document.body.addEventListener("mouseover", function (event) {
      var host = event.target.closest("[data-gloss], [data-help]");
      if (!host) {
        return;
      }
      window.clearTimeout(tipTimer);
      tipTimer = window.setTimeout(function () {
        var gloss = host.getAttribute("data-gloss");
        var entry = gloss && Nexus.glossaryEntry ? Nexus.glossaryEntry(gloss) : null;
        var help = host.getAttribute("data-help") || "";
        if (entry) {
          showTip(entry.title, entry.short, entry.example, event.clientX, event.clientY, entry.figure);
        } else if (help) {
          showTip(host.getAttribute("data-help-title") || "Hinweis", help, "", event.clientX, event.clientY, "bolt");
        }
      }, 280);
    });
    document.body.addEventListener("mouseout", function (event) {
      var host = event.target.closest("[data-gloss], [data-help]");
      if (!host || host.contains(event.relatedTarget)) {
        return;
      }
      window.clearTimeout(tipTimer);
      hideTip();
    });
    document.body.addEventListener("pointerdown", function (event) {
      if (
        menu &&
        !menu.hidden &&
        !menu.contains(event.target) &&
        !event.target.closest("#map-viewport")
      ) {
        closeMenu();
      }
      var host = event.target.closest("[data-gloss], [data-help]");
      if (!host || (menu && menu.contains(host))) {
        return;
      }
      window.clearTimeout(holdTimer);
      holdTimer = window.setTimeout(function () {
        host.dispatchEvent(new MouseEvent("mouseover", { bubbles: true, clientX: event.clientX, clientY: event.clientY }));
      }, 450);
    });
    document.body.addEventListener("pointerup", function () {
      window.clearTimeout(holdTimer);
    });
  }

  function closeMenu() {
    menu.hidden = true;
    menu.innerHTML = "";
    menu.classList.remove("field-menu--build", "field-menu--layer2", "field-menu--layer3");
    buildMenuState = null;
    window.clearTimeout(tipTimer);
    window.clearTimeout(holdTimer);
    hideTip();
  }

  function applyAction(action) {
    var state = api.getState();
    if (!action.enabled) {
      Nexus.Sfx.play("error");
      if (Nexus.pushToast) {
        Nexus.pushToast(action.reason || "Geht gerade nicht.");
      }
      return;
    }
    if (action.id === "line-add") {
      var zone = Nexus.FieldActions.zoneAtHit(state, action.hit);
      if (!zone) {
        return;
      }
      if (lineDraft.indexOf(zone.id) < 0) {
        lineDraft.push(zone.id);
      }
      if (lineDraft.length < 2) {
        if (Nexus.pushToast) {
          Nexus.pushToast("Zweiter Halt für die Linie.");
        }
        closeMenu();
        return;
      }
      openPropulsion(action);
      return;
    }
    var base = state;
    var next = base;
    if (action.id === "build") {
      next = Nexus.buyZone(
        base,
        action.payload.q,
        action.payload.r,
        action.payload.type,
        action.payload.variant,
        action.payload.tileId || action.tileId
      );
    } else if (action.id === "upgrade") {
      next = Nexus.upgradeZone(base, action.zoneId || (action.payload && action.payload.zoneId));
    } else if (action.id === "demolish") {
      next = Nexus.demolishZone(base, action.zoneId || (action.payload && action.payload.zoneId));
    } else if (action.id === "transfer-request") {
      next = Nexus.requestTransfer(
        base,
        (action.payload && action.payload.zoneId) || action.zoneId
      );
    } else if (action.id === "bus-stop") {
      next = Nexus.placeBusStop(base, action.zoneId);
    } else if (action.id === "depot" || action.id === "garage") {
      next = Nexus.setTrafficMode(base, action.zoneId, action.id);
    } else if (action.id === "dc-mode") {
      next = Nexus.setDatacenterMode(base, action.payload.zoneId || action.zoneId, action.payload.variant);
    } else if (action.id === "devices") {
      openDeviceMenu();
      return;
    } else if (action.id === "device") {
      next = Nexus.buildDevice(base, action.payload.deviceId, action.payload.mode);
    } else if (action.id === "line") {
      next = Nexus.openBusLine(base, action.stops, action.propulsion);
      lineDraft = [];
    }
    if (next === base || next === state) {
      Nexus.Sfx.play("error");
      return;
    }
    Nexus.Sfx.play(action.id === "line" ? "card" : "build");
    if (action.id === "build" && action.payload && api.getUi) {
      var uiRef = api.getUi();
      if (uiRef) {
        uiRef.placePopZoneId = "zone-" + action.payload.q + "-" + action.payload.r;
      }
    }
    if (Nexus.Fx && Nexus.Fx.celebrateBoardAction) {
      var fq = null;
      var fr = null;
      if (action.payload && action.payload.q != null) {
        fq = action.payload.q;
        fr = action.payload.r;
      } else if (action.zoneId && next.zones) {
        next.zones.forEach(function (zone) {
          if (zone.id === action.zoneId) {
            fq = zone.q;
            fr = zone.r;
          }
        });
      }
      var fxKind =
        action.id === "upgrade"
          ? "upgrade"
          : action.id === "demolish"
            ? "demolish"
            : action.id === "line"
              ? "line"
              : "build";
      Nexus.Fx.celebrateBoardAction(fxKind, fq, fr);
    }
    closeMenu();
    api.commit(next);
  }

  var SCORE_FX_KEYS = { image: 1, comfort: 1, environment: 1, security: 1, eco: 1, trust: 1, finance: 1, innovation: 1 };

  function fxMarkup(bits) {
    var state = api && api.getState ? api.getState() : null;
    return (bits || [])
      .map(function (bit) {
        var sign = bit.amount > 0 ? "+" : "";
        var icon;
        if (SCORE_FX_KEYS[bit.key] && Nexus.scoreTrackOwnerColor) {
          icon =
            '<span class="fx-dot" style="--fx-dot:' +
            Nexus.scoreTrackOwnerColor(state, bit.key) +
            '" aria-hidden="true"></span>';
        } else if (Nexus.iconGroup) {
          icon =
            '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">' +
            Nexus.iconGroup(bit.key, "currentColor") +
            "</svg>";
        } else {
          icon = "";
        }
        return '<i class="fx-bit' + (bit.amount < 0 ? " is-down" : " is-up") + '">' + icon + "<b>" + sign + bit.amount + "</b></i>";
      })
      .join("");
  }

  function metricCornerHtml(metrics) {
    var keys = metrics || [];
    if (!keys.length) {
      return "";
    }
    var dots = keys
      .map(function (key) {
        var pt = Nexus.ROLE_POINT_TYPES && Nexus.ROLE_POINT_TYPES[key];
        var color = (pt && pt.color) || "#7d8fa3";
        var label = (pt && pt.label) || key;
        return (
          '<span class="menu-metric-dot" style="--metric-color:' +
          color +
          '" title="' +
          label +
          '" aria-label="' +
          label +
          '"></span>'
        );
      })
      .join("");
    return (
      '<span class="menu-metric-corner" aria-hidden="false">' + dots + "</span>"
    );
  }

  function paintAction(action, onClick, host) {
    var button = document.createElement("button");
    button.type = "button";
    button.className =
      "menu-tile" +
      (action.recommended ? " is-recommended" : "") +
      (action.ownMetric ? " is-own-metric" : "");
    button.disabled = !action.enabled;
    var help = action.enabled ? action.why || "" : action.reason || action.why || "";
    button.setAttribute("data-help-title", action.label);
    button.setAttribute("data-help", help);
    var badge =
      action.pointsPreview > 0
        ? '<span class="sp-badge" title="Punkte für dein Ziel"><span class="sp-badge-dot" aria-hidden="true"></span>+' +
          action.pointsPreview +
          " Punkt" +
          (action.pointsPreview === 1 ? "" : "e") +
          "</span>"
        : "";
    button.innerHTML =
      metricCornerHtml(action.metrics) +
      "<strong>" +
      action.label +
      badge +
      "</strong><span class='tile-fx'>" +
      (action.fx && action.fx.length ? fxMarkup(action.fx) : action.enabled ? "" : "<em>" + (action.reason || "Geht nicht") + "</em>") +
      "</span>" +
      (action.why ? "<span class='why'>" + action.why + "</span>" : "");
    button.addEventListener("click", function (event) {
      event.stopPropagation();
      onClick();
    });
    (host || menu).appendChild(button);
  }

  function openPropulsion(action) {
    menu.innerHTML = "";
    var choices = [
      { mode: "diesel", label: "Diesel", fx: [{ key: "comfort", amount: 1 }], why: "Gibt der Linie +1 Komfort." },
      { mode: "electric", label: "Elektro", fx: [{ key: "image", amount: 1 }], why: "Gibt +1 Sozial. Braucht Stromfläche, Ladesäule oder Parkhaus." },
      { mode: "renewable", label: "Öko-Linie", fx: [{ key: "environment", amount: 1 }], why: "Gibt +1 Umwelt. Braucht Solar oder Speicher. Halte zählen für Mira." }
    ];
    choices.forEach(function (choice) {
      paintAction(
        { label: choice.label, enabled: true, why: choice.why, fx: choice.fx },
        function () {
          applyAction({
            id: "line",
            enabled: true,
            stops: lineDraft.slice(),
            propulsion: choice.mode,
            zoneId: action.zoneId
          });
        }
      );
    });
    menu.hidden = false;
  }

  function openDeviceMenu() {
    closeMenu();
    var ui = api.getUi && api.getUi();
    if (ui) {
      ui.homeOpen = false;
      ui.inspectedZoneId = null;
      ui.dockTab = "devices";
      ui.inspectedDevice = ui.inspectedDevice || "thermo";
    }
    if (api.commit) {
      api.commit(api.getState());
    } else if (Nexus.render) {
      Nexus.render(api.getState(), ui);
    }
  }

  function openBuildTree(x, y, tree) {
    if (!tree || !tree.groups || !tree.groups.length) {
      closeMenu();
      return;
    }
    buildMenuState = {
      x: x,
      y: y,
      hit: tree.hit,
      tree: tree,
      groupId: null,
      dcStep: null
    };
    renderBuildTree();
  }

  function renderBuildTree() {
    if (!buildMenuState || !menu) {
      return;
    }
    var tree = buildMenuState.tree;
    var groupId = buildMenuState.groupId;
    var dcStep = buildMenuState.dcStep;
    menu.innerHTML = "";
    menu.classList.add("field-menu--build");
    menu.classList.toggle("field-menu--layer2", !!groupId && !dcStep);
    menu.classList.toggle("field-menu--layer3", !!dcStep);

    if (!groupId) {
      var grid = el("div", "field-menu-grid field-menu-grid--l1");
      tree.groups.forEach(function (group) {
        var button = document.createElement("button");
        button.type = "button";
        button.className =
          "menu-tile menu-tile--group menu-tile--icon-only" +
          (group.recommended ? " is-recommended" : "");
        button.disabled = !group.anyEnabled;
        button.setAttribute("aria-label", group.label);
        button.setAttribute("title", group.label);
        button.setAttribute("data-help-title", group.label);
        button.setAttribute(
          "data-help",
          group.anyEnabled ? group.hint || "" : "Hier gerade nichts baubar."
        );
        button.innerHTML = group.figure
          ? figureMarkup(group.figure)
          : "<span class='menu-more' aria-hidden='true'>…</span>";
        button.addEventListener("click", function (event) {
          event.stopPropagation();
          if (!group.anyEnabled) {
            Nexus.Sfx.play("error");
            return;
          }
          buildMenuState.groupId = group.id;
          buildMenuState.dcStep = null;
          renderBuildTree();
        });
        grid.appendChild(button);
      });
      menu.appendChild(grid);
    } else if (dcStep === "modes") {
      var hub = buildMenuState.dcHub;
      if (!hub || !hub.dcModes || !hub.dcModes.length) {
        buildMenuState.dcStep = null;
        renderBuildTree();
        return;
      }
      var bar3 = el("div", "field-menu-bar");
      var back3 = document.createElement("button");
      back3.type = "button";
      back3.className = "btn ghost field-menu-back";
      back3.textContent = "← Zurück";
      back3.addEventListener("click", function (event) {
        event.stopPropagation();
        buildMenuState.dcStep = null;
        buildMenuState.dcHub = null;
        renderBuildTree();
      });
      var title3 = el("strong", "field-menu-layer-title", hub.label || "Rechenzentrum");
      bar3.appendChild(back3);
      bar3.appendChild(title3);
      menu.appendChild(bar3);
      if (hub.capLabel || hub.why) {
        menu.appendChild(
          el("p", "field-menu-dc-hint", hub.capLabel ? hub.capLabel + " · " + (hub.why || "") : hub.why || "")
        );
      }
      var tabs = el("div", "field-menu-dc-tabs");
      hub.dcModes.forEach(function (mode) {
        var tab = document.createElement("button");
        tab.type = "button";
        tab.className =
          "menu-tile field-menu-dc-tab" + (mode.recommended ? " is-recommended" : "");
        tab.disabled = !mode.enabled;
        tab.setAttribute("data-help-title", mode.label);
        tab.setAttribute(
          "data-help",
          mode.enabled ? mode.why || "" : mode.reason || mode.why || ""
        );
        tab.innerHTML =
          "<strong>" +
          mode.label +
          "</strong><span class='tile-fx'>" +
          (mode.fx && mode.fx.length
            ? fxMarkup(mode.fx)
            : mode.enabled
              ? ""
              : "<em>" + (mode.reason || "Geht nicht") + "</em>") +
          "</span>" +
          (mode.why ? "<span class='why'>" + mode.why + "</span>" : "");
        tab.addEventListener("click", function (event) {
          event.stopPropagation();
          mode.hit = buildMenuState.hit;
          applyAction(mode);
        });
        tabs.appendChild(tab);
      });
      menu.appendChild(tabs);
    } else {
      var group = null;
      tree.groups.forEach(function (g) {
        if (g.id === groupId) {
          group = g;
        }
      });
      if (!group) {
        buildMenuState.groupId = null;
        buildMenuState.dcStep = null;
        renderBuildTree();
        return;
      }
      var bar = el("div", "field-menu-bar");
      var back = document.createElement("button");
      back.type = "button";
      back.className = "btn ghost field-menu-back";
      back.textContent = "← Zurück";
      back.addEventListener("click", function (event) {
        event.stopPropagation();
        buildMenuState.groupId = null;
        buildMenuState.dcStep = null;
        buildMenuState.dcHub = null;
        renderBuildTree();
      });
      var title = el("strong", "field-menu-layer-title", group.label);
      bar.appendChild(back);
      bar.appendChild(title);
      menu.appendChild(bar);
      var list = el("div", "field-menu-grid field-menu-grid--l2");
      group.items.forEach(function (action) {
        paintAction(action, function () {
          if (action.kind === "dc-hub" || action.id === "dc-hub") {
            buildMenuState.dcStep = "modes";
            buildMenuState.dcHub = action;
            renderBuildTree();
            return;
          }
          action.hit = buildMenuState.hit;
          applyAction(action);
        }, list);
      });
      menu.appendChild(list);
    }

    menu.hidden = false;
    placeMenu(buildMenuState.x, buildMenuState.y);
  }

  function openMenu(x, y, actions, hit) {
    menu.innerHTML = "";
    menu.classList.remove("field-menu--build", "field-menu--layer2", "field-menu--layer3");
    if (actions && actions.kind === "build-tree") {
      openBuildTree(x, y, actions);
      return;
    }
    if (!actions || !actions.length) {
      closeMenu();
      return;
    }
    actions.forEach(function (action) {
      paintAction(action, function () {
        action.hit = hit;
        var zone = Nexus.FieldActions.zoneAtHit(api.getState(), hit);
        action.zoneId = zone && zone.id;
        applyAction(action);
      });
    });
    menu.hidden = false;
    placeMenu(x, y);
  }

  function placeMenu(x, y) {
    menu.style.left = "0px";
    menu.style.top = "0px";
    var width = Math.min(menu.offsetWidth || 420, window.innerWidth - 24);
    var height = menu.offsetHeight || 88;
    var left = Math.min(window.innerWidth - width - 12, Math.max(8, x - width / 2));
    var top = y - height - 14;
    var floor = window.innerHeight - 118 - height;
    if (top > floor) {
      top = Math.max(72, floor);
    }
    if (top < 64) {
      top = 64;
    }
    menu.style.left = left + "px";
    menu.style.top = top + "px";
  }

  function kindLabel(kind) {
    return (
      (Nexus.STADT_AKTE_KIND_LABELS && Nexus.STADT_AKTE_KIND_LABELS[kind]) ||
      (kind === "mandate" ? "Auftrag" : kind === "pressure" ? "Skandal" : "Erlass")
    );
  }

  function cardFxList(card) {
    if (Nexus.UI && Nexus.UI.effectBits) {
      return Nexus.UI.effectBits(card);
    }
    var fx = [];
    var source = card.effects || (card.mandate && card.mandate.reward) || {};
    if (card.kind === "pressure" && card.pressure) {
      Object.keys(card.pressure.pay || {}).forEach(function (key) {
        if (card.pressure.pay[key]) {
          fx.push({ key: key, amount: -card.pressure.pay[key] });
        }
      });
      if (card.pressure.orKarma) {
        fx.push({ key: "karmaOr", amount: -card.pressure.orKarma });
      }
      if (card.pressure.orRisk) {
        fx.push({ key: "risk", amount: card.pressure.orRisk });
      }
      return fx;
    }
    Object.keys(source).forEach(function (key) {
      if (source[key]) {
        fx.push({ key: key, amount: source[key] });
      }
    });
    return fx;
  }

  function ensurePressureHost() {
    if (pressureHost) {
      return pressureHost;
    }
    pressureHost = el("div", "akte-pressure");
    pressureHost.id = "akte-pressure";
    pressureHost.hidden = true;
    document.body.appendChild(pressureHost);
    return pressureHost;
  }

  function renderPressure(state) {
    var host = ensurePressureHost();
    var pending = state && state.pendingPressure;
    var me = state && Nexus.currentPlayer ? Nexus.currentPlayer(state) : null;
    /* Antwort-UI läuft über Hand-Overlay; Host nur als Fallback und nur für das Ziel nach Produktion. */
    if (
      !pending ||
      Nexus.isHotSeatShield(state) ||
      !me ||
      pending.toId !== me.id ||
      state.turnPhase !== "build" ||
      (Nexus.UI && Nexus.UI.Hand)
    ) {
      host.hidden = true;
      host.innerHTML = "";
      return;
    }
    var to = null;
    var from = null;
    (state.players || []).forEach(function (p) {
      if (p.id === pending.toId) {
        to = p;
      }
      if (p.id === pending.fromId) {
        from = p;
      }
    });
    var card = pending.card || {};
    var pay = (card.pressure && card.pressure.pay) || {};
    var payBits = Object.keys(pay)
      .filter(function (k) {
        return pay[k];
      })
      .map(function (k) {
        return pay[k] + " " + ((Nexus.RESOURCE_LABELS && Nexus.RESOURCE_LABELS[k]) || k);
      })
      .join(" + ");
    host.hidden = false;
    host.innerHTML =
      "<div class='akte-pressure-card'>" +
      "<p class='akte-pressure-kicker'>Skandal · Antwort für " +
      (to ? to.name : "Mitspieler") +
      "</p>" +
      "<h3>" +
      (card.name || "Akte") +
      "</h3>" +
      "<p>" +
      (card.text || "") +
      "</p>" +
      "<p class='akte-pressure-from'>von " +
      (from ? from.name : "—") +
      "</p>" +
      "<div class='akte-pressure-actions'>" +
      "<button type='button' class='btn' data-choice='pay'>Zahlen (" +
      (payBits || "—") +
      ")</button>" +
      "<button type='button' class='btn btn-ghost' data-choice='risk'>Risiko +" +
      ((card.pressure && card.pressure.orRisk) || 2) +
      "</button>" +
      "</div></div>";
    host.querySelectorAll("[data-choice]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = Nexus.resolvePressure(api.getState(), btn.getAttribute("data-choice"));
        if (next !== api.getState()) {
          Nexus.Sfx.play("card");
          api.commit(next);
        }
      });
    });
  }

  function openPressureTargetPicker(handIndex, card) {
    var state = api.getState();
    var me = Nexus.currentPlayer(state);
    var host = ensurePressureHost();
    var others = (state.players || []).filter(function (p) {
      return me && p.id !== me.id;
    });
    if (!others.length) {
      Nexus.Sfx.play("error");
      return;
    }
    host.hidden = false;
    host.innerHTML =
      "<div class='akte-pressure-card'>" +
      "<p class='akte-pressure-kicker'>Skandal · Ziel wählen</p>" +
      "<h3>" +
      (card.name || "Akte") +
      "</h3>" +
      "<p>" +
      (card.text || "") +
      "</p>" +
      "<div class='akte-pressure-actions' id='akte-target-list'></div>" +
      "<button type='button' class='btn btn-ghost' id='akte-target-cancel'>Abbrechen</button>" +
      "</div>";
    var list = host.querySelector("#akte-target-list");
    others.forEach(function (p) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "btn";
      b.textContent = p.name;
      b.addEventListener("click", function () {
        var next = Nexus.playInnovationCard(api.getState(), handIndex, { targetId: p.id });
        if (next !== api.getState()) {
          Nexus.Sfx.play("card");
          api.commit(next);
        }
      });
      list.appendChild(b);
    });
    var cancel = host.querySelector("#akte-target-cancel");
    if (cancel) {
      cancel.addEventListener("click", function () {
        host.hidden = true;
        host.innerHTML = "";
      });
    }
  }

  function commitOpenCard(marketIndex, opts, fromNode) {
    opts = opts || {};
    var Hand = Nexus.UI && Nexus.UI.Hand;
    if (Hand && Hand.isBusy && Hand.isBusy()) {
      return;
    }
    var finish = function () {
      var base = api.getState();
      var next = Nexus.takeProject(base, marketIndex, opts);
      if (next !== base) {
        Nexus.Sfx.play("card");
        api.commit(next);
      }
    };
    if (Hand && Hand.playFromNode && fromNode && fromNode.getBoundingClientRect) {
      Hand.playFromNode(fromNode, finish);
      return;
    }
    if (Hand && Hand.playCardData) {
      var market = (api.getState().projectMarket || [])[marketIndex];
      Hand.playCardData(market || opts.card || {}, fromNode || null, finish);
      return;
    }
    finish();
  }

  function openGiftSpTarget(marketIndex, card, fromNode) {
    var state = api.getState();
    var me = Nexus.currentPlayer(state);
    var others = (state.players || []).filter(function (p) {
      return me && p.id !== me.id;
    });
    if (!others.length) {
      Nexus.Sfx.play("error");
      return;
    }
    var fromRect = fromNode && fromNode.getBoundingClientRect
      ? fromNode.getBoundingClientRect()
      : null;
    if (Nexus.Overlay && Nexus.Overlay.open) {
      Nexus.Overlay.open({
        id: "card-gift-sp",
        dismissible: true,
        layer: "card-play",
        mount: function (slot) {
          var wrap = document.createElement("div");
          wrap.className = "nx-card is-briefing is-phone";
          wrap.innerHTML =
            '<span class="nx-card-corner" aria-hidden="true"></span>' +
            '<div class="nx-card-phone-layout">' +
            '<p class="nx-card-phone-ask">Wem schenkst du 1 SP?</p>' +
            "<p class='nx-card-text'>" +
            (UI.escapeHtml ? UI.escapeHtml(card.name || "Punkte-Schenkung") : card.name || "Punkte-Schenkung") +
            "</p>" +
            '<p class="nx-card-text">' +
            (UI.escapeHtml
              ? UI.escapeHtml(card.text || "Der Punkt kommt neu dazu — nicht von dir.")
              : card.text || "Der Punkt kommt neu dazu — nicht von dir.") +
            "</p>" +
            '<div class="nx-card-phone-actions" data-actions></div>' +
            "</div>";
          var actions = wrap.querySelector("[data-actions]");
          others.forEach(function (p) {
            var btn = document.createElement("button");
            btn.type = "button";
            btn.className = "nx-btn";
            btn.textContent = p.name;
            btn.addEventListener("click", function () {
              Nexus.Overlay.close();
              var Hand = Nexus.UI && Nexus.UI.Hand;
              var finish = function () {
                var base = api.getState();
                var next = Nexus.takeProject(base, marketIndex, { targetId: p.id });
                if (next !== base) {
                  Nexus.Sfx.play("card");
                  api.commit(next);
                }
              };
              if (Hand && Hand.playCardData) {
                Hand.playCardData(card, fromRect, finish);
              } else {
                finish();
              }
            });
            actions.appendChild(btn);
          });
          slot.appendChild(wrap);
        }
      });
      return;
    }
    var host = ensurePressureHost();
    host.hidden = false;
    host.innerHTML =
      "<div class='akte-pressure-card'>" +
      "<p class='akte-pressure-kicker'>Punkte-Schenkung · Ziel wählen</p>" +
      "<h3>" +
      (card.name || "Akte") +
      "</h3>" +
      "<p>" +
      (card.text || "") +
      "</p>" +
      "<div class='akte-pressure-actions' id='akte-gift-list'></div>" +
      "<button type='button' class='btn btn-ghost' id='akte-gift-cancel'>Abbrechen</button>" +
      "</div>";
    var list = host.querySelector("#akte-gift-list");
    others.forEach(function (p) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "btn";
      b.textContent = p.name;
      b.addEventListener("click", function () {
        var next = Nexus.takeProject(api.getState(), marketIndex, { targetId: p.id });
        if (next !== api.getState()) {
          Nexus.Sfx.play("card");
          api.commit(next);
        }
      });
      list.appendChild(b);
    });
    var cancel = host.querySelector("#akte-gift-cancel");
    if (cancel) {
      cancel.addEventListener("click", function () {
        host.hidden = true;
        host.innerHTML = "";
      });
    }
  }

  function playDrawFromPile(card, opts) {
    opts = opts || {};
    if (!card || !drawPile || document.body.classList.contains("is-card-draw-anim")) {
      return;
    }
    var reduce =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var pileRect = drawPile.getBoundingClientRect();
    var toOpen = opts.to === "open";
    var targetHost = document.getElementById(toOpen ? "project-fan" : "hand-fan");
    var targetRect = targetHost ? targetHost.getBoundingClientRect() : null;
    var ghost = el("div", "akte-draw-ghost nx-card is-" + (card.kind || "briefing"));
    ghost.setAttribute("aria-hidden", "true");
    ghost.innerHTML =
      '<span class="nx-card-kind">' +
      kindLabel(card.kind || "briefing") +
      '</span><h3 class="nx-card-title">' +
      (card.name || "Akte") +
      "</h3>";
    ghost.style.left = pileRect.left + "px";
    ghost.style.top = pileRect.top + "px";
    ghost.style.width = Math.max(48, pileRect.width) + "px";
    ghost.style.height = Math.max(68, pileRect.height) + "px";
    document.body.appendChild(ghost);
    document.body.classList.add("is-card-draw-anim");
    drawPile.classList.add("is-drawing");
    if (Nexus.Sfx && Nexus.Sfx.play) {
      Nexus.Sfx.play("card");
    }
    var targetX = targetRect
      ? targetRect.left + Math.min(toOpen ? 72 : 40, targetRect.width * 0.2)
      : pileRect.left + 120;
    var targetY = targetRect
      ? targetRect.top + (toOpen ? 28 : 0)
      : pileRect.top - 20;
    window.requestAnimationFrame(function () {
      ghost.classList.add("is-fly");
      ghost.style.transform =
        "translate(" +
        (targetX - pileRect.left) +
        "px," +
        (targetY - pileRect.top) +
        "px) rotate(-8deg) scale(" +
        (toOpen ? "1.35" : "1.05") +
        ")";
      ghost.style.opacity = "0.15";
    });
    window.setTimeout(
      function () {
        if (ghost.parentNode) {
          ghost.parentNode.removeChild(ghost);
        }
        document.body.classList.remove("is-card-draw-anim");
        if (drawPile) {
          drawPile.classList.remove("is-drawing");
        }
      },
      reduce ? 120 : 520
    );
  }

  function renderFan(state) {
    fan.classList.add("nx-project-fan");
    fan.innerHTML = "";
    if (state && state.screen === "game") {
      var marketLabel = document.createElement("p");
      marketLabel.className = "akte-fan-label nx-rail-label";
      marketLabel.textContent = "Offene Karten";
      fan.appendChild(marketLabel);
    }
    var market = (state && state.projectMarket) || [];
    var UI = Nexus.UI || {};
    var projectRow = document.createElement("div");
    projectRow.className = "nx-project-row";
    market.forEach(function (card, index) {
      var offer = Nexus.Projects ? Nexus.Projects.offer(state, index) : { allowed: false, cost: {}, reason: "" };
      var button = document.createElement("button");
      button.type = "button";
      var costFx = [];
      Object.keys(offer.cost || {}).forEach(function (key) {
        if (offer.cost[key]) {
          costFx.push({ key: key, amount: -offer.cost[key] });
        }
      });
      var effectFx = cardFxList(card);
      var kind = card.kind || "briefing";
      /* Offene Druck-Karten: Take-Kosten + „oder Karma“; Zahlungsdetail steht im Text. */
      if (kind === "pressure") {
        effectFx = effectFx.filter(function (bit) {
          return bit.key === "karmaOr" || bit.key === "risk";
        });
      }
      var dimmed = !offer.allowed || !!state.pendingPressure;
      if (UI.cardShellHtml) {
        button.className = "nx-card is-" + kind + (dimmed ? " is-dimmed" : "");
        button.innerHTML =
          '<span class="nx-card-corner" aria-hidden="true"></span>' +
          '<span class="nx-card-kind"><span class="nx-card-kind-icon is-' +
          kind +
          '"></span>' +
          (UI.escapeHtml ? UI.escapeHtml(kindLabel(kind)) : kindLabel(kind)) +
          '</span><h3 class="nx-card-title">' +
          (UI.escapeHtml ? UI.escapeHtml(card.name) : card.name) +
          "</h3>" +
          (card.text
            ? '<p class="nx-card-text">' +
              (UI.escapeHtml ? UI.escapeHtml(card.text) : card.text) +
              "</p>"
            : "") +
          '<div class="nx-card-fx">' +
          (UI.fxRow ? UI.fxRow(costFx.concat(effectFx)) : fxMarkup(costFx.concat(effectFx))) +
          "</div>";
      } else {
        button.className = "project-card dossier-card kind-" + kind;
        button.innerHTML =
          '<span class="card-kind">' +
          kindLabel(kind) +
          '</span><span class="card-title">' +
          card.name +
          '</span><span class="card-fx">' +
          fxMarkup(costFx.concat(effectFx)) +
          "</span>";
      }
      button.disabled = dimmed;
      button.setAttribute("data-help-title", card.name);
      var isGift = !!(card.effects && card.effects.giftSp);
      var takeHint = isGift
        ? " Sofort: wähle, wem du 1 SP schenkst (nicht von dir)."
        : kind === "briefing"
          ? " Sofort ausspielen."
          : kind === "mandate"
            ? " Kommt auf deine Hand (Auftrag)."
            : " Kommt auf deine Hand (Skandal).";
      button.setAttribute(
        "data-help",
        (card.text || "") + takeHint + (offer.reason && !offer.allowed ? " " + offer.reason : "")
      );
      button.addEventListener("click", function () {
        if (!offer.allowed || state.pendingPressure) {
          Nexus.Sfx.play("error");
          return;
        }
        if (Nexus.UI && Nexus.UI.Hand && Nexus.UI.Hand.isBusy && Nexus.UI.Hand.isBusy()) {
          return;
        }
        if (isGift) {
          openGiftSpTarget(index, card, button);
          return;
        }
        commitOpenCard(index, { card: card }, button);
      });
      projectRow.appendChild(button);
    });
    if (market.length) {
      fan.appendChild(projectRow);
    }
    var marketIds = market.map(function (c) {
      return c.id;
    });
    if (lastOpenMarketIds && lastOpenMarketIds.length === 3) {
      market.forEach(function (card) {
        if (card && lastOpenMarketIds.indexOf(card.id) < 0) {
          playDrawFromPile(card, { to: "open" });
        }
      });
    }
    lastOpenMarketIds = marketIds;
    if (drawPile) {
      var deckLen = ((state && state.innovationDeck) || []).length;
      var hideDraw = Nexus.isHotSeatShield(state) || !state || state.screen !== "game";
      drawPile.hidden = hideDraw;
      drawPile.setAttribute("data-count", String(deckLen));
      var countEl = drawPile.querySelector(".akte-draw-pile-count");
      if (countEl) {
        countEl.textContent = String(deckLen);
      }
      var drawColEl = document.getElementById("akte-draw-col");
      if (drawColEl) {
        drawColEl.hidden = hideDraw;
      }
      var discardEl = document.getElementById("btn-discard-hand");
      var uiRef = api.getUi ? api.getUi() : null;
      if (discardEl) {
        var canUseDiscard =
          !hideDraw &&
          state.turnPhase === "build" &&
          !state.pendingPressure &&
          Nexus.currentPlayer(state) &&
          (Nexus.currentPlayer(state).handCards || []).length > 0;
        discardEl.disabled = !canUseDiscard && !(uiRef && uiRef.discardMode);
        discardEl.hidden = hideDraw;
        var discarding = !!(uiRef && uiRef.discardMode);
        if (discarding && !canUseDiscard) {
          uiRef.discardMode = false;
          discarding = false;
        }
        discardEl.classList.toggle("is-active", discarding);
        discardEl.setAttribute("aria-pressed", discarding ? "true" : "false");
        document.body.classList.toggle("is-discard-mode", discarding);
      }
    }
    if (state && state.lastDrawnCard && !Nexus.isHotSeatShield(state)) {
      playDrawFromPile(state.lastDrawnCard);
      state.lastDrawnCard = null;
    }
    if (Nexus.UI && Nexus.UI.Hand && Nexus.UI.Hand.render) {
      Nexus.UI.Hand.render(state, api.getUi ? api.getUi() : null);
      if (pressureHost) {
        pressureHost.hidden = true;
        pressureHost.innerHTML = "";
      }
      return;
    }
    inbox.innerHTML = "";
    renderPressure(state);
  }

  function renderChapter(state) {
    if (chapter) {
      chapter.hidden = true;
    }
    return;
    if (!state || state.screen !== "game" || !Nexus.Arc) {
      chapter.hidden = true;
      return;
    }
    var player = Nexus.currentPlayer(state);
    var mark = player ? Nexus.Arc.milestone(state, player) : null;
    chapter.hidden = false;
    chapter.innerHTML = "<strong>" + (state.chapterIndex || "") + "</strong> " + (state.chapterTitle || "");
  }

  function renderEnd(state) {
    var host = document.getElementById("end-eval");
    if (!host) {
      return;
    }
    host.innerHTML = "";
    if (!state || state.turnPhase !== "gameover" || !state.evaluation) {
      winPlayed = false;
      return;
    }
    if (!winPlayed) {
      winPlayed = true;
      Nexus.Sfx.play("win");
    }
    state.evaluation.forEach(function (row) {
      host.appendChild(el("p", "", row.narrative));
    });
  }

  function renderGuide(which) {
    var body = document.getElementById("guide-body");
    var pages = {
      bogen:
        "Vier Kapitel: Grundversorgung, Vernetzung, Mobilität, Resilienz. Im letzten Kapitel würfelt ein Großereignis gegen eure Vorbereitung.",
      risiko:
        "Eine Risiko-Zahl plus Ursache (Cyber oder Netz). Ab 8 öffnet die Ereigniskarte mit Ursache und Gegensteuern — kein Würfel.",
      mobil:
        "Haltestelle, Busbahnhof, dann eine Linie wie ein Ticket. Diesel, Elektro oder erneuerbar. Antrieb und Halte machen die Linie lesbar."
    };
    body.textContent = pages[which] || pages.bogen;
  }

  function stampHelp(state) {
    document.querySelectorAll(".wallet-item").forEach(function (node) {
      var key = node.getAttribute("data-res");
      if (key === "energy") {
        node.setAttribute("data-gloss", "energie");
      }
      if (key === "money") {
        node.setAttribute("data-gloss", "geld");
      }
      if (key === "bandwidth") {
        node.setAttribute("data-gloss", "daten");
      }
    });
    var risk = document.getElementById("risk-pill") || document.querySelector(".risk-pill");
    if (risk) {
      risk.setAttribute("data-gloss", "cyber");
      var who = state && Nexus.currentPlayer ? Nexus.currentPlayer(state) : null;
      var view = who && who.riskView;
      if (!view && state && who && Nexus.Risk && Nexus.Risk.preview) {
        view = Nexus.Risk.preview(state, who);
      }
      if (view) {
        risk.setAttribute("data-help-title", "Risiko " + view.total);
        risk.setAttribute(
          "data-help",
          view.summary ||
            (view.topLabel || "Stadtdruck") +
              ". Ab " +
              (view.threshold || 8) +
              " Ereignis."
        );
      }
    }
  }

  function makeDevPanelDraggable(panel) {
    var handle = panel.querySelector(".dev-run-drag");
    if (!handle || handle.getAttribute("data-drag-bound")) {
      return;
    }
    handle.setAttribute("data-drag-bound", "1");
    var drag = null;
    function onMove(ev) {
      if (!drag) {
        return;
      }
      var x = ev.clientX - drag.ox;
      var y = ev.clientY - drag.oy;
      var maxX = Math.max(8, window.innerWidth - panel.offsetWidth - 8);
      var maxY = Math.max(8, window.innerHeight - panel.offsetHeight - 8);
      x = Math.max(8, Math.min(maxX, x));
      y = Math.max(8, Math.min(maxY, y));
      panel.style.left = x + "px";
      panel.style.top = y + "px";
      panel.style.right = "auto";
      panel.style.bottom = "auto";
    }
    function onUp() {
      drag = null;
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerup", onUp);
      handle.releasePointerCapture && handle.releasePointerCapture(handle._pid);
    }
    handle.addEventListener("pointerdown", function (ev) {
      if (ev.button != null && ev.button !== 0) {
        return;
      }
      var rect = panel.getBoundingClientRect();
      drag = { ox: ev.clientX - rect.left, oy: ev.clientY - rect.top };
      handle._pid = ev.pointerId;
      if (handle.setPointerCapture) {
        handle.setPointerCapture(ev.pointerId);
      }
      document.addEventListener("pointermove", onMove);
      document.addEventListener("pointerup", onUp);
      ev.preventDefault();
    });
  }

  function ensureDevRunPanel() {
    if (devRunPanel) {
      return devRunPanel;
    }
    devRunPanel = el("aside", "debug-panel dev-run-panel");
    var events = Nexus.EVENTS || [];
    var options = events
      .map(function (ev) {
        return "<option value='" + ev.id + "'>" + (ev.major ? "★ " : "") + (ev.title || ev.id) + "</option>";
      })
      .join("");
    devRunPanel.innerHTML =
      "<div class='dev-run-drag' title='Fenster ziehen'>" +
      "<strong>Dev-Run</strong><span class='dev-run-drag-hint'>⋮⋮</span></div>" +
      "<label>Ereignis<select id='dev-event-select'>" +
      options +
      "</select></label>" +
      "<button type='button' id='dev-event-fire'>Ereignis starten</button>" +
      "<button type='button' id='dev-fill-city'>Stadt füllen</button>" +
      "<p>Win-Simulator</p>" +
      "<label>Gewinner<select id='dev-win-select'><option value='current'>Aktuelle Person</option></select></label>" +
      "<button type='button' id='dev-win-fire'>Sieg simulieren</button>";
    document.body.appendChild(devRunPanel);
    makeDevPanelDraggable(devRunPanel);
    devRunPanel.addEventListener("click", function (event) {
      if (!api || !api.getState) {
        return;
      }
      var state = api.getState();
      if (!state || !state.devRun) {
        return;
      }
      var id = event.target && event.target.id;
      if (id === "dev-event-fire") {
        var select = document.getElementById("dev-event-select");
        var eventId = select && select.value;
        var next = Nexus.devForceEvent(state, eventId);
        if (next !== state) {
          api.commit(next, { skipAutoHarvest: true });
        }
        return;
      }
      if (id === "dev-fill-city" && api.fillCity) {
        api.fillCity();
      }
      if (id === "dev-win-fire" && Nexus.devForceWin) {
        var winSelect = document.getElementById("dev-win-select");
        var winId = winSelect && winSelect.value;
        var won = Nexus.devForceWin(state, winId);
        if (won !== state) {
          api.commit(won, { skipAutoHarvest: true });
        }
      }
    });
    return devRunPanel;
  }

  function syncDevWinSelect(state) {
    var select = document.getElementById("dev-win-select");
    if (!select || !state || !state.players) {
      return;
    }
    var prev = select.value || "current";
    var html = "<option value='current'>Aktuelle Person</option>";
    state.players.forEach(function (p, i) {
      var role = Nexus.ROLES_BY_ID && Nexus.ROLES_BY_ID[p.roleId];
      var label =
        (role && role.name) ||
        p.name ||
        "Spieler " + (i + 1);
      html += "<option value='" + p.id + "'>" + label + "</option>";
    });
    select.innerHTML = html;
    var stillThere = Array.prototype.some.call(select.options, function (opt) {
      return opt.value === prev;
    });
    select.value = stillThere ? prev : "current";
  }

  function sync(state) {
    if (!state) {
      return;
    }
    renderFan(state);
    renderChapter(state);
    renderEnd(state);
    stampHelp(state);
    if (state.screen !== "game") {
      lastOpenMarketIds = null;
    }
    if (state.devRun && state.screen === "game") {
      ensureDevRunPanel().hidden = false;
      syncDevWinSelect(state);
    } else if (devRunPanel) {
      devRunPanel.hidden = true;
    }
    if (state.turnPhase !== lastPhase && state.turnPhase === "risk") {
      Nexus.Sfx.play("roll");
    }
    lastPhase = state.turnPhase || "";
    if (debugPanel && !debugPanel.hidden && Nexus.Board3D && Nexus.Board3D.debugSnapshot) {
      var snap = Nexus.Board3D.debugSnapshot();
      var fps = document.getElementById("debug-fps");
      if (fps) {
        var tier = Nexus.Quality ? Nexus.Quality.state().tier : "";
        var gov = Nexus.Quality ? Nexus.Quality.log().slice(-1)[0] : null;
        fps.textContent =
          "FPS " +
          (snap.fps || "–") +
          " · " +
          tier +
          " · Knoten " +
          (snap.graphNodes || 0) +
          " · Autos " +
          ((snap.cars && snap.cars.length) || 0) +
          (gov ? " · " + gov.reason : "");
      }
    }
  }

  function setupOptions() {
    return { difficulty: difficulty, beginner: beginner, devRun: devRun };
  }

  function install(nextApi) {
    api = nextApi;
    if (Nexus.UI) {
      if (Nexus.UI.Stall && Nexus.UI.Stall.install) {
        Nexus.UI.Stall.install(api);
      }
      if (Nexus.UI.Hand && Nexus.UI.Hand.install) {
        Nexus.UI.Hand.install(api);
      }
      if (Nexus.UI.Events && Nexus.UI.Events.install) {
        Nexus.UI.Events.install(api);
      }
    }
    if (Nexus.Overlay && Nexus.Overlay.ensure) {
      Nexus.Overlay.ensure();
    }
    menu = el("div", "field-menu");
    menu.hidden = true;
    tip = el("div", "nx-tip");
    tip.id = "nx-tip";
    tip.hidden = true;
    tip.setAttribute("role", "tooltip");
    guide = el("aside", "guide-panel");
    guide.hidden = true;
    guide.innerHTML =
      "<h2>Überblick</h2><div class='guide-tabs'>" +
      "<button type='button' data-guide='bogen'>Bogen</button>" +
      "<button type='button' data-guide='karma'>Karma</button>" +
      "<button type='button' data-guide='mobil'>Mobilität</button>" +
      "</div><p id='guide-body'></p><button type='button' id='btn-dialog-placeholder'>Intro-Platzhalter</button>" +
      "<p><button type='button' id='btn-save'>Speichern</button> <button type='button' id='btn-load'>Laden</button></p>";
    fan = el("div", "project-fan dossier-fan");
    fan.id = "project-fan";
    inbox = el("div", "hand-fan dossier-hand");
    inbox.id = "hand-fan";
    var drawCol = el("div", "akte-draw-col");
    drawCol.id = "akte-draw-col";
    var discardBtn = el("button", "akte-discard-slot");
    discardBtn.type = "button";
    discardBtn.id = "btn-discard-hand";
    discardBtn.title = "Handkarte ablegen";
    discardBtn.setAttribute("aria-pressed", "false");
    discardBtn.setAttribute("aria-label", "Handkarte ablegen");
    discardBtn.innerHTML =
      '<span class="akte-discard-back" aria-hidden="true"></span>' +
      '<span class="akte-discard-mid" aria-hidden="true"></span>' +
      '<span class="akte-discard-face" aria-hidden="true">' +
      '<svg viewBox="0 0 24 24" width="20" height="20" focusable="false">' +
      '<path fill="currentColor" d="M9 3h6l1 2h4v2H4V5h4l1-2zm1 6h2v8h-2V9zm4 0h2v8h-2V9zM7 9h2v8H7V9zm-1 12h12a1 1 0 0 0 1-1V8H5v12a1 1 0 0 0 1 1z"/>' +
      "</svg></span>";
    discardBtn.addEventListener("click", function () {
      var ui = api.getUi && api.getUi();
      var st = api.getState && api.getState();
      if (!ui || !st || st.screen !== "game" || Nexus.isHotSeatShield(st)) {
        return;
      }
      if (st.turnPhase !== "build" || st.pendingPressure) {
        if (Nexus.pushToast) {
          Nexus.pushToast("Ablegen nur in der Bauphase.");
        }
        return;
      }
      var me = Nexus.currentPlayer(st);
      if (!me || !(me.handCards || []).length) {
        if (Nexus.pushToast) {
          Nexus.pushToast("Keine Handkarte zum Ablegen.");
        }
        return;
      }
      ui.discardMode = !ui.discardMode;
      discardBtn.classList.toggle("is-active", !!ui.discardMode);
      discardBtn.setAttribute("aria-pressed", ui.discardMode ? "true" : "false");
      document.body.classList.toggle("is-discard-mode", !!ui.discardMode);
      if (ui.discardMode && Nexus.pushToast) {
        Nexus.pushToast("Tippe eine Handkarte zum Ablegen.");
      }
      if (Nexus.render) {
        Nexus.render(st, ui);
      }
    });
    drawPile = el("div", "akte-draw-pile");
    drawPile.id = "akte-draw-pile";
    drawPile.setAttribute("aria-hidden", "true");
    drawPile.innerHTML =
      '<span class="akte-draw-pile-back" aria-hidden="true"></span>' +
      '<span class="akte-draw-pile-mid" aria-hidden="true"></span>' +
      '<span class="akte-draw-pile-face" aria-hidden="true"></span>' +
      '<span class="akte-draw-pile-count">0</span>';
    drawCol.appendChild(discardBtn);
    drawCol.appendChild(drawPile);
    drawBtn = null;
    chapter = el("div", "chapter-chip");
    chapter.hidden = true;
    document.body.appendChild(menu);
    document.body.appendChild(tip);
    document.body.appendChild(guide);
    var cardDock = document.getElementById("nx-card-dock");
    if (!cardDock) {
      cardDock = el("div", "nx-card-dock");
      cardDock.id = "nx-card-dock";
      document.body.appendChild(cardDock);
    }
    cardDock.appendChild(drawCol);
    cardDock.appendChild(fan);
    cardDock.appendChild(inbox);
    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape") {
        return;
      }
      var ui = api.getUi && api.getUi();
      if (!ui || !ui.discardMode) {
        return;
      }
      ui.discardMode = false;
      discardBtn.classList.remove("is-active");
      discardBtn.setAttribute("aria-pressed", "false");
      document.body.classList.remove("is-discard-mode");
      if (Nexus.render) {
        Nexus.render(api.getState(), ui);
      }
    });
    ensurePressureHost();
    var top = document.querySelector(".topbar-row--main");
    if (top) {
      top.insertBefore(chapter, top.querySelector(".wallet"));
    }
    var dock = document.getElementById("dock");
    if (dock) {
      dock.classList.remove("is-tab-goals", "is-tab-field", "is-tab-city", "is-tab-market");
    }
    /* #end-eval liegt fest in index.html */
    if (window.location.search.indexOf("debug") !== -1) {
      debugPanel = el("aside", "debug-panel");
      debugPanel.innerHTML =
        "<p id='debug-fps'>Debug</p>" +
        "<button type='button' id='debug-cam'>Kamera-Extrem</button>" +
        "<button type='button' id='debug-night'>Tag/Nacht</button>" +
        "<button type='button' id='debug-biome'>Biom</button>" +
        "<label>Dichte <input id='debug-density' type='range' min='0' max='2' step='1' value='1'></label>" +
        "<button type='button' id='debug-wire'>Wireframe</button>" +
        "<button type='button' id='debug-copy'>Perf-Bericht kopieren</button>";
      document.body.appendChild(debugPanel);
      var density = document.getElementById("debug-density");
      if (density) {
        density.addEventListener("input", function (event) {
          if (Nexus.Board3D && Nexus.Board3D.setDensity) {
            Nexus.Board3D.setDensity(Number(event.target.value));
          }
        });
      }
      debugPanel.addEventListener("click", function (event) {
        var id = event.target.id;
        if (!Nexus.Board3D) {
          return;
        }
        if (id === "debug-cam" && Nexus.Board3D.debugCamera) {
          Nexus.Board3D.debugCamera();
        }
        if (id === "debug-night") {
          var root = document.documentElement;
          root.setAttribute("data-theme", root.getAttribute("data-theme") === "dark" ? "light" : "dark");
          if (Nexus.Board3D.setTheme) {
            Nexus.Board3D.setTheme();
          }
        }
        if (id === "debug-biome" && Nexus.Board3D.setBiome) {
          var order = ["grass", "desert", "water"];
          var current = order.indexOf(document.body.getAttribute("data-biome") || "grass");
          var nextBiome = order[(current + 1) % order.length];
          document.body.setAttribute("data-biome", nextBiome);
          Nexus.Board3D.setBiome(nextBiome);
        }
        if (id === "debug-wire" && Nexus.Board3D.setWirePick) {
          Nexus.Board3D.setWirePick();
        }
        if (id === "debug-copy") {
          var snap = Nexus.Board3D.debugSnapshot ? Nexus.Board3D.debugSnapshot() : {};
          var report = {
            tier: Nexus.Quality ? Nexus.Quality.state() : null,
            params: Nexus.Quality ? Nexus.Quality.snapshot() : null,
            log: Nexus.Quality ? Nexus.Quality.log() : [],
            board: snap
          };
          var text = JSON.stringify(report);
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text);
          }
          if (Nexus.pushToast) {
            Nexus.pushToast("Perf-Bericht kopiert.");
          }
        }
      });
    }
    document.querySelectorAll(".js-board-quality").forEach(function (host) {
      host.innerHTML = "";
      var current = localStorage.getItem("nexus-board-quality") || "medium";
      if (Nexus.Quality && Nexus.Quality.clampTier) {
        current = Nexus.Quality.clampTier(current);
      }
      ["low", "medium", "high"].forEach(function (id, i) {
        var label = Nexus.Quality ? Nexus.Quality.LABELS[id] : id;
        var button = el("button", "btn set-level");
        button.type = "button";
        button.style.setProperty("--lvl", String(i + 1));
        button.setAttribute("data-board-quality", id);
        button.setAttribute("aria-label", label);
        button.setAttribute("aria-pressed", current === id ? "true" : "false");
        var help = {
          low: "30 FPS, weniger Verkehr und Kulisse. Für schwache Geräte.",
          medium: "Alltag: 60 FPS-Ziel, Kenney-Gebäude, ohne Weichzeichnen.",
          high: "Höhere Auflösung, Antialias, volle Props und Weichzeichnen."
        };
        button.setAttribute("data-help-title", label);
        button.setAttribute("data-help", help[id]);
        if (current === id) {
          button.classList.add("is-selected");
        }
        host.appendChild(button);
      });
    });
    document.getElementById("setup-difficulty").addEventListener("click", function (event) {
      var button = event.target.closest("[data-difficulty]");
      if (!button) {
        return;
      }
      difficulty = button.getAttribute("data-difficulty");
      document.querySelectorAll("#setup-difficulty .setup-choice").forEach(function (node) {
        node.classList.toggle("is-selected", node === button);
      });
    });
    document.getElementById("btn-dev-run").addEventListener("click", function () {
      devRun = !devRun;
      this.setAttribute("aria-pressed", devRun ? "true" : "false");
    });
    document.getElementById("setup-beginner").addEventListener("change", function (event) {
      beginner = !!event.target.checked;
    });
    if (guide) {
      guide.hidden = true;
    }
    guide.addEventListener("click", function (event) {
      var key = event.target.getAttribute && event.target.getAttribute("data-guide");
      if (key) {
        renderGuide(key);
      }
      if (event.target.id === "btn-dialog-placeholder" && Nexus.Dialog) {
        var step = Nexus.Dialog.start();
        if (step && Nexus.pushToast) {
          Nexus.pushToast(step.speaker + ": " + step.text);
        }
      }
      if (event.target.id === "btn-save") {
        var raw = JSON.stringify(api.getState());
        window.localStorage.setItem("nexus-save", raw);
        if (Nexus.pushToast) {
          Nexus.pushToast("Partie gespeichert.");
        }
      }
      if (event.target.id === "btn-load") {
        var saved = window.localStorage.getItem("nexus-save");
        if (!saved) {
          return;
        }
        api.commit(JSON.parse(saved));
      }
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeMenu();
        guide.hidden = true;
        if (Nexus.hideMoveTip) {
          Nexus.hideMoveTip();
        }
      }
      if (event.key === "u" && api) {
        var undone = Nexus.undo(api.getState());
        if (undone !== api.getState()) {
          api.commit(undone);
        }
      }
    });
    var viewport = document.getElementById("map-viewport");
    if (viewport) {
      viewport.addEventListener(
        "click",
        function (event) {
          if (!api || !Nexus.Board3D || !Nexus.Board3D.pick) {
            return;
          }
          var state = api.getState();
          var ui = api.getUi();
          if (!state || state.turnPhase !== "build" || (ui.map && ui.map.moved)) {
            return;
          }
          var hit = Nexus.Board3D.pick(event.clientX, event.clientY);
          if (!hit) {
            closeMenu();
            return;
          }
          event.stopPropagation();
          event.stopImmediatePropagation();
          suppressClose = true;
          var actions = Nexus.FieldActions.forHit(state, hit);
          openMenu(event.clientX, event.clientY, actions, hit);
          if (hit.open === false && hit.blockedReason && Nexus.pushToast) {
            Nexus.pushToast(hit.blockedReason);
          }
        },
        true
      );
    }
    document.addEventListener("click", function (event) {
      if (suppressClose) {
        suppressClose = false;
        return;
      }
      if (!menu.hidden && !menu.contains(event.target)) {
        closeMenu();
      }
    });
    bindTips();
    var previous = Nexus.render;
    Nexus.render = function (state, ui) {
      if (previous) {
        previous(state, ui);
      }
      sync(state);
    };
  }

  Nexus.UIOverhaul = {
    install: install,
    setupOptions: setupOptions,
    sync: sync
  };
})(window.Nexus);
