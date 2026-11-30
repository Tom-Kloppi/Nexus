window.Nexus = window.Nexus || {};

(function () {
  var state = Nexus.createSetupState();
  /* Anleitung ist UI-Zustand, keine Spielfase.
     mode "tour": Übungsdistrikt vom Setup oder aus der Hilfe.
     mode "live": Hilfe über der laufenden Partie (Inhalt / Tippen).
     resumeState: echte Partie, die nach der Übung wiederhergestellt wird. */
  var tutorial = {
    active: false,
    index: 0,
    practiceBase: null,
    practiceKey: "",
    mode: "tour",
    tocOpen: false,
    pick: false,
    resumeState: null,
    resumeUi: null
  };
  var ui = {
    expandSlot: null,
    inspectedDevice: null,
    inspectedPlayerId: null,
    inspectedZoneId: null,
    investorAwaitingResource: false,
    homeOpen: false,
    tradeOpen: false,
    dockTab: "goals",
    discardMode: false,
    tipFocus: null,
    tipOpen: false,
    boardView: localStorage.getItem("nexus-board-view") === "production" ? "production" : "board",
    tradePick: { partnerId: null, giveKey: "energy", giveAmount: 1, wantKey: "money", wantAmount: 1 },
    map: { scale: 1, tx: 0, ty: 0, dragging: false, panning: false, moved: false, lastX: 0, lastY: 0, startX: 0, startY: 0, pointerId: null, userAdjusted: false }
  };
  var harvestTimer = null;
  var prefs = {
    theme: localStorage.getItem("nexus-theme") || "light",
    uiScale: Number(localStorage.getItem("nexus-ui-scale") || "1"),
    camPitch: Number(localStorage.getItem("nexus-cam-pitch") || "58"),
    boardQuality: localStorage.getItem("nexus-board-quality") || "medium",
    biome: localStorage.getItem("nexus-biome") || "grass"
  };
  if (prefs.uiScale < 0.8 || prefs.uiScale > 1.25 || Number.isNaN(prefs.uiScale)) {
    prefs.uiScale = 1;
  }
  if (!Number.isFinite(prefs.camPitch)) {
    prefs.camPitch = 58;
  }
  prefs.camPitch = Math.max(0, Math.min(100, prefs.camPitch));
  (function normalizeBoardQualityPref() {
    if (Nexus.Quality && Nexus.Quality.clampTier) {
      prefs.boardQuality = Nexus.Quality.clampTier(prefs.boardQuality);
      return;
    }
    var legacy = {
      auto: "medium",
      minimal: "low",
      ultra: "high",
      quality: "high",
      balance: "medium",
      performance: "low"
    };
    if (legacy[prefs.boardQuality]) {
      prefs.boardQuality = legacy[prefs.boardQuality];
    }
    if (prefs.boardQuality !== "low" && prefs.boardQuality !== "medium" && prefs.boardQuality !== "high") {
      prefs.boardQuality = "medium";
    }
  })();
  if (prefs.biome !== "grass" && prefs.biome !== "desert" && prefs.biome !== "water" && prefs.biome !== "random") {
    prefs.biome = "grass";
  }

  function gfxInfo() {
    var conn = navigator.connection || navigator.mozConnection || null;
    return {
      cores: navigator.hardwareConcurrency || 4,
      memory: navigator.deviceMemory || 4,
      dpr: window.devicePixelRatio || 1,
      pixels: window.screen ? window.screen.width * window.screen.height : 1,
      w: window.innerWidth || 0,
      h: window.innerHeight || 0,
      mobile: /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent || ""),
      saveData: !!(conn && conn.saveData),
      renderer: ""
    };
  }

  function loadGfx() {
    try {
      return JSON.parse(localStorage.getItem("nexus-gfx") || "null");
    } catch (err) {
      return null;
    }
  }

  function saveGfx() {
    if (!Nexus.Quality) {
      return;
    }
    var st = Nexus.Quality.state();
    localStorage.setItem(
      "nexus-gfx",
      JSON.stringify({
        tier: st.tier,
        cap: st.cap,
        manual: st.manual || prefs.boardQuality,
        fingerprint: Nexus.Quality.fingerprint(gfxInfo())
      })
    );
  }

  if (Nexus.Quality) {
    var storedGfx = loadGfx() || {};
    storedGfx.manual = Nexus.Quality.clampTier(storedGfx.manual || prefs.boardQuality);
    prefs.boardQuality = storedGfx.manual;
    if (localStorage.getItem("nexus-session-open") === "1") {
      storedGfx.crashed = true;
    }
    localStorage.setItem("nexus-session-open", "1");
    Nexus.Quality.boot(gfxInfo(), storedGfx, window.location.search);
    prefs.boardQuality = Nexus.Quality.clampTier(Nexus.Quality.state().manual || Nexus.Quality.state().tier);
    document.documentElement.setAttribute("data-gfx", Nexus.Quality.state().tier);
    window.setTimeout(function () {
      localStorage.removeItem("nexus-session-open");
      saveGfx();
    }, 8000);
    if (storedGfx.crashed) {
      window.requestAnimationFrame(function () {
        if (Nexus.pushToast) {
          Nexus.pushToast("Grafik reduziert: die letzte Sitzung wurde unterbrochen.");
        }
      });
    }
  }

  /* Klick auf einen gesperrten Knopf: wackeln und den Grund nennen, nicht schweigen */
  document.addEventListener(
    "pointerdown",
    function (event) {
      if (tutorial.active || !document.elementsFromPoint) {
        return;
      }
      var stack = document.elementsFromPoint(event.clientX, event.clientY);
      var i;
      for (i = 0; i < stack.length; i++) {
        var el = stack[i];
        if (el.tagName !== "BUTTON") {
          continue;
        }
        if (!el.disabled) {
          return;
        }
        triggerControlShake(el);
        var reason = el.getAttribute("title") || el.getAttribute("aria-label");
        if (reason) {
          Nexus.pushToast(reason);
        }
        return;
      }
    },
    true
  );

  function triggerControlShake(el) {
    if (!el || !el.classList) {
      return;
    }
    el.classList.remove("is-shaking");
    void el.offsetWidth;
    el.classList.add("is-shaking");
    window.setTimeout(function () {
      el.classList.remove("is-shaking");
    }, 320);
  }

  function shakeBoard(kind) {
    var viewport = document.getElementById("map-viewport");
    if (!viewport) {
      return;
    }
    var cls = kind === "hard" ? "is-board-shake-hard" : "is-board-shake";
    viewport.classList.remove("is-board-shake", "is-board-shake-hard");
    void viewport.offsetWidth;
    viewport.classList.add(cls);
    window.setTimeout(function () {
      viewport.classList.remove("is-board-shake", "is-board-shake-hard");
    }, kind === "hard" ? 420 : 280);
  }

  function burstAtScreen(x, y, kind) {
    if (x == null || y == null || !isFinite(x) || !isFinite(y)) {
      return;
    }
    var layer = ensureFxLayer();
    var count = kind === "upgrade" ? 8 : kind === "demolish" ? 10 : 6;
    var i;
    for (i = 0; i < count; i++) {
      var spark = document.createElement("div");
      spark.className = "action-fx-spark is-" + (kind || "build");
      var ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      var dist = 28 + Math.random() * 36;
      spark.style.left = x + "px";
      spark.style.top = y + "px";
      spark.style.setProperty("--fx-dx", Math.cos(ang) * dist + "px");
      spark.style.setProperty("--fx-dy", Math.sin(ang) * dist - 12 + "px");
      layer.appendChild(spark);
      window.setTimeout(
        function (node) {
          if (node && node.parentNode) {
            node.parentNode.removeChild(node);
          }
        },
        520,
        spark
      );
    }
  }

  function celebrateBoardAction(kind, q, r) {
    var projected =
      q != null && r != null && Nexus.Board3D && Nexus.Board3D.project ? Nexus.Board3D.project(q, r) : null;
    shakeBoard(kind === "demolish" ? "hard" : "soft");
    if (projected) {
      burstAtScreen(projected.x, projected.y, kind || "build");
    }
  }

  Nexus.Fx = {
    shakeBoard: shakeBoard,
    burstAtScreen: burstAtScreen,
    celebrateBoardAction: celebrateBoardAction
  };

  function applyAppearance() {
    document.documentElement.setAttribute("data-theme", prefs.theme);
    document.documentElement.style.setProperty("--ui-scale", String(prefs.uiScale));
    Array.prototype.forEach.call(document.querySelectorAll(".js-theme-pick"), function (btn) {
      var on = btn.getAttribute("data-theme") === prefs.theme;
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    Array.prototype.forEach.call(document.querySelectorAll(".js-theme-night"), function (box) {
      box.checked = prefs.theme === "dark";
    });
    Array.prototype.forEach.call(document.querySelectorAll(".js-ui-scale"), function (slider) {
      slider.value = String(prefs.uiScale);
    });
    Array.prototype.forEach.call(document.querySelectorAll(".js-cam-pitch"), function (slider) {
      slider.value = String(prefs.camPitch);
    });
    if (Nexus.setCameraPitch) {
      Nexus.setCameraPitch(prefs.camPitch);
    }
    if (Nexus.Board3D && Nexus.Board3D.setTheme) {
      Nexus.Board3D.setTheme();
    }
    if (Nexus.Board3D && Nexus.Board3D.setQuality) {
      Nexus.Board3D.setQuality(prefs.boardQuality);
    }
    if (Nexus.Quality && Nexus.Quality.snapshot) {
      document.documentElement.setAttribute("data-blur", Nexus.Quality.snapshot().backdrop ? "on" : "off");
      document.documentElement.setAttribute("data-gfx", Nexus.Quality.state().tier);
    }
    if (Nexus.Board3D && Nexus.Board3D.setBiome) {
      Nexus.Board3D.setBiome(prefs.biome, Date.now());
    }
    Array.prototype.forEach.call(document.querySelectorAll("[data-board-quality]"), function (btn) {
      var on = btn.getAttribute("data-board-quality") === prefs.boardQuality;
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.classList.toggle("is-selected", on);
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-biome]"), function (btn) {
      var on = btn.getAttribute("data-biome") === prefs.biome;
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.classList.toggle("is-selected", on);
    });
    localStorage.setItem("nexus-theme", prefs.theme);
    localStorage.setItem("nexus-ui-scale", String(prefs.uiScale));
    localStorage.setItem("nexus-cam-pitch", String(prefs.camPitch));
    localStorage.setItem("nexus-board-quality", prefs.boardQuality);
    localStorage.setItem("nexus-biome", prefs.biome);
  }

  function setBiome(choice) {
    if (choice !== "grass" && choice !== "desert" && choice !== "water" && choice !== "random") {
      return;
    }
    prefs.biome = choice;
    applyAppearance();
  }

  function toastCopy(text) {
    if (!text) {
      return text;
    }
    return String(text)
      .replace(/^Produktion: /, "Ertrag: ")
      .replace(/^Produktion ohne Ertrag\.$/, "Leere Kassen — kein Ertrag.")
      .replace(/^Zone erweitert: /, "Gebaut: ")
      .replace(/^Startfeld gewählt: /, "Startfeld: ")
      .replace(/Gerät an (.+) weitergeben\.$/, "Weitergeben an $1.")
      .replace(/^prüft ein Handelsangebot\.$/, "prüft das Angebot.")
      .replace(/^setzt den Zug fort\.$/, "spielt weiter.")
      .replace(/^übernimmt\.$/, "nimmt das Gerät.")
      .replace(/^übergibt das Gerät für das Handelsangebot\.$/, "reicht das Gerät weiter.")
      .replace(/^Innovationskarte ausgespielt: /, "Karte: ")
      .replace(/^Innovationskarte gezogen: /, "Neue Karte: ")
      .replace(/^Ereignis: /, "Ereignis — ")
      .replace(/^Zugende: /, "Zug vorbei: ")
      .replace(/^Neues Spiel: /, "Partie: ");
  }

  function toastNewLogs(prev, next) {
    var prevFirst = prev && prev.log && prev.log[0];
    if (!next || !next.log || !next.log.length || next.log[0] === prevFirst) {
      return;
    }
    var fresh = [];
    var i;
    for (i = 0; i < next.log.length; i++) {
      if (next.log[i] === prevFirst) {
        break;
      }
      fresh.push(next.log[i]);
    }
    fresh.reverse().forEach(function (entry) {
      var prefix = entry.playerName ? entry.playerName + ": " : "";
      Nexus.pushToast(prefix + toastCopy(entry.text));
    });
  }

  var idleTimer = null;
  var IDLE_TIP_MS = 9000;

  function clearIdleTipTimer() {
    if (idleTimer) {
      window.clearTimeout(idleTimer);
      idleTimer = null;
    }
  }

  function notePlayerActivity() {
    clearIdleTipTimer();
    if (Nexus.clearTableHint) {
      Nexus.clearTableHint();
    }
    if (!state || state.screen !== "game") {
      return;
    }
    if (tutorial.active || (ui && ui.flowLock)) {
      return;
    }
    idleTimer = window.setTimeout(function () {
      idleTimer = null;
      if (!state || state.screen !== "game" || tutorial.active || (ui && ui.flowLock)) {
        return;
      }
      if (Nexus.showIdleSuggestion) {
        Nexus.showIdleSuggestion(state);
      }
    }, IDLE_TIP_MS);
  }

  function commit(next, options) {
    options = options || {};
    /* Während der Anleitung keine echten Züge buchen. Szenen setzt showTutorialStep direkt. */
    if (tutorial.active && !options.allowDuringTutorial) {
      return;
    }
    var prev = state;
    state = next;
    if (Nexus.syncCoach) {
      state = Nexus.syncCoach(state, prev);
    }
    notePlayerActivity();
    if (state.turnPhase !== "build") {
      ui.expandSlot = null;
      ui.homeOpen = false;
      ui.discardMode = false;
    }
    if (Nexus.isHotSeatShield(state) || state.turnPhase === "gameover") {
      ui.inspectedPlayerId = null;
      ui.inspectedZoneId = null;
      ui.tradeOpen = false;
      ui.homeOpen = false;
      ui.inspectedDevice = null;
      ui.discardMode = false;
    }
    if (
      prev &&
      prev.currentPlayerIndex !== state.currentPlayerIndex
    ) {
      ui.discardMode = false;
    }
    if (state.turnPhase !== "build") {
      ui.tradeOpen = false;
    }
    if (state.turnPhase !== "event") {
      ui.investorAwaitingResource = false;
    }
    if (
      state.screen === "game" &&
      prev &&
      prev.currentPlayerIndex !== state.currentPlayerIndex
    ) {
      ui.map.userAdjusted = false;
      if (Nexus.Board3D && Nexus.Board3D.onSeatChange) {
        Nexus.Board3D.onSeatChange(state);
      }
    }
    toastNewLogs(prev, state);
    Nexus.render(state, ui);
    if (typeof applyDockTab === "function") {
      applyDockTab(ui.dockTab);
    }
    if (Nexus.syncDockScrollHint) {
      Nexus.syncDockScrollHint();
    }
    if (!options.skipAutoHarvest) {
      triggerAutoHarvest();
    }
    /* Kein Kamera-Fit nach jedem Commit — nur Sitzwechsel / explizites Fit setzt neu. */
    maybeFlow(state);
  }

  var flowTimers = [];

  function clearFlowTimers() {
    flowTimers.forEach(function (id) {
      window.clearTimeout(id);
    });
    flowTimers = [];
  }

  function endFlowLock() {
    clearFlowTimers();
    ui.flowLock = false;
    document.body.classList.remove("is-flow-lock");
    var skip = document.getElementById("btn-flow-skip");
    if (skip) {
      skip.hidden = true;
    }
    var layer = document.getElementById("resource-fx-layer");
    if (layer) {
      layer.innerHTML = "";
    }
  }

  function maybeFlow(state) {
    if (!state || state.screen !== "game" || state.turnPhase !== "build" || Nexus.isHotSeatShield(state)) {
      return;
    }
    var player = Nexus.currentPlayer(state);
    if (!player) {
      return;
    }
    var token = state.round + ":" + player.id;
    if (ui.flowToken === token) {
      return;
    }
    ui.flowToken = token;
    var gains = player.flowGain || player.lastProduction || {};
    var losses = player.flowSpend || {};
    var hasGain = Nexus.RESOURCE_KEYS.some(function (key) {
      return gains[key] > 0;
    });
    var hasLoss = Nexus.RESOURCE_KEYS.some(function (key) {
      return losses[key] > 0;
    });
    if (!hasGain && !hasLoss) {
      return;
    }
    clearFlowTimers();
    ui.flowLock = true;
    document.body.classList.add("is-flow-lock");
    var skip = document.getElementById("btn-flow-skip");
    if (skip) {
      skip.hidden = false;
    }
    var gainWait = hasGain ? spawnFlow(state, player, gains, true) : 0;
    flowTimers.push(
      window.setTimeout(function () {
        var lossWait = hasLoss ? spawnFlow(state, player, losses, false) : 0;
        flowTimers.push(
          window.setTimeout(function () {
            endFlowLock();
          }, lossWait)
        );
      }, gainWait)
    );
  }

  function originsForResource(player, key, fallbackZones) {
    var raw = ((player.flowOrigins && player.flowOrigins[key]) || []).slice();
    var uniq = [];
    var seen = {};
    raw.forEach(function (item) {
      if (!item || item.q == null) {
        return;
      }
      var id = item.q + "," + item.r;
      if (seen[id]) {
        return;
      }
      seen[id] = true;
      uniq.push(item);
    });
    if (uniq.length) {
      return uniq;
    }
    if (fallbackZones && fallbackZones[0]) {
      return [fallbackZones[0]];
    }
    return [null];
  }

  function ensureFxLayer() {
    var layer = document.getElementById("resource-fx-layer");
    if (!layer) {
      layer = document.createElement("div");
      layer.id = "resource-fx-layer";
      layer.className = "resource-fx-layer";
      document.body.appendChild(layer);
    }
    return layer;
  }

  function spawnFlowParticle(spec) {
    var layer = ensureFxLayer();
    var particle = document.createElement("div");
    particle.className = "resource-fx-particle res-" + spec.key + (spec.gain ? " is-gain" : " is-loss");
    particle.innerHTML = "<span class=\"resource-fx-chip\">" + spec.icon + "</span>";
    particle.style.left = spec.startX + "px";
    particle.style.top = spec.startY + "px";
    particle.style.setProperty("--fx-dx", spec.endX - spec.startX + "px");
    particle.style.setProperty("--fx-dy", spec.endY - spec.startY + "px");
    particle.style.animationDuration = spec.flight + "s";
    layer.appendChild(particle);
    flowTimers.push(
      window.setTimeout(function (node) {
        if (node && node.parentNode) {
          node.parentNode.removeChild(node);
        }
      }, (spec.flight + 0.2) * 1000, particle)
    );
  }

  function spawnFlow(state, player, bag, gain) {
    var tuned = Nexus.Quality && Nexus.Quality.snapshot ? Nexus.Quality.snapshot() : null;
    var count = tuned && tuned.particles === false ? 3 : 7;
    var zones = (state.zones || []).filter(function (zone) {
      return zone.ownerId === player.id;
    });
    var flight = 4.4;
    var particleGap = 0.14;
    var shown = Nexus.RESOURCE_KEYS.filter(function (key) {
      return bag[key] > 0;
    });
    var resourceCursor = 0;
    var maxEnd = 0;
    shown.forEach(function (key) {
      var amount = bag[key] || 0;
      if (!amount) {
        return;
      }
      var wallet = document.querySelector('.wallet-item[data-res="' + key + '"]');
      if (!wallet) {
        return;
      }
      var walletBox = wallet.getBoundingClientRect();
      var origins = originsForResource(player, key, zones);
      var icon = (Nexus.RESOURCE_ICONS && Nexus.RESOURCE_ICONS[key]) || "";
      var perTile = Math.max(2, Math.ceil(count / Math.max(1, origins.length)));
      var launchSpan = Math.max(0, (perTile - 1) * particleGap);
      origins.forEach(function (zone) {
        var projected = zone && Nexus.Board3D && Nexus.Board3D.project ? Nexus.Board3D.project(zone.q, zone.r) : null;
        var i;
        for (i = 0; i < perTile; i++) {
          var startX = gain && projected ? projected.x : walletBox.left + walletBox.width / 2;
          var startY = gain && projected ? projected.y : walletBox.top + walletBox.height / 2;
          var endX = gain ? walletBox.left + walletBox.width / 2 : startX + (i - perTile / 2) * 18;
          var endY = gain ? walletBox.top + walletBox.height / 2 : startY - 80 - i * 8;
          if (!gain && projected) {
            endX = projected.x;
            endY = projected.y;
          }
          var delay = resourceCursor + i * particleGap;
          maxEnd = Math.max(maxEnd, delay + flight);
          flowTimers.push(
            window.setTimeout(
              function (spec) {
                spawnFlowParticle(spec);
              },
              delay * 1000,
              {
                key: key,
                gain: gain,
                icon: icon,
                startX: startX,
                startY: startY,
                endX: endX,
                endY: endY,
                flight: flight
              }
            )
          );
        }
      });
      /* Nächste Ressource, sobald diese Welle fertig gestartet ist — Tiles laufen parallel. */
      resourceCursor += launchSpan + particleGap;
    });
    return (maxEnd + 0.2) * 1000;
  }

  function clearHarvestTimer() {
    window.clearTimeout(harvestTimer);
    harvestTimer = null;
  }

  function triggerAutoHarvest() {
    if (state.screen !== "game") {
      return;
    }
    if (state.turnPhase !== "produce") {
      return;
    }
    var tour = state.practiceTour;
    if (tour && (tour.offer || tour.active)) {
      return;
    }
    if (state.spinningOutcomes) {
      return;
    }
    if (Nexus.Dice && Nexus.Dice.prepare && !state._diceReady) {
      state._diceReady = true;
      Nexus.Dice.prepare(8, 100).then(function () {
        if (state.turnPhase === "produce") {
          runHarvest();
        }
      });
      return;
    }
    runHarvest();
  }

  function runHarvest() {
    if (state.screen !== "game" || state.turnPhase !== "produce" || state.spinningOutcomes) {
      return;
    }
    if (Nexus.remainingHarvestCount(state) === 0) {
      commit(Nexus.skipEmptyProduce(state), { skipAutoHarvest: true });
      return;
    }
    clearHarvestTimer();
    state = Nexus.beginHarvestAllSimultaneous(state);
    if (state.turnPhase !== "spinning") {
      commit(state, { skipAutoHarvest: true });
      return;
    }
    Nexus.render(state, ui);
    harvestTimer = window.setTimeout(function () {
      var next = Nexus.completeHarvestAll(state);
      ui.yieldPops = true;
      commit(next, { skipAutoHarvest: true });
    }, Nexus.harvestAnimationMs(state));
  }

  function applyMapTransform() {
    if (Nexus.Board3D) {
      Nexus.Board3D.fit(false);
    }
  }

  function zoomAt(clientX, clientY, factor) {
    if (!Nexus.Board3D) {
      return;
    }
    Nexus.Board3D.zoomAt(clientX, clientY, factor);
    ui.map.userAdjusted = true;
    Nexus.Board3D.setUserAdjusted(true);
  }

  function zoomTowardCenter(factor) {
    var plane = document.querySelector(".city-plane");
    if (!plane) {
      return;
    }
    var rect = plane.getBoundingClientRect();
    zoomAt(rect.left + rect.width / 2, rect.top + rect.height / 2, factor);
  }

  function fitMapToView(force) {
    if (!Nexus.Board3D) {
      return;
    }
    if (ui.map.userAdjusted && !force) {
      Nexus.Board3D.fit(false);
      return;
    }
    Nexus.Board3D.fit(true);
  }

  function setupMapControls() {
    var plane = document.querySelector(".city-plane");
    if (!plane) {
      return;
    }

    plane.addEventListener(
      "contextmenu",
      function (event) {
        event.preventDefault();
      },
      true
    );

    plane.addEventListener(
      "auxclick",
      function (event) {
        if (event.button === 1) {
          event.preventDefault();
        }
      },
      true
    );

    plane.addEventListener(
      "mousedown",
      function (event) {
        if (event.button === 1 || event.button === 2) {
          event.preventDefault();
        }
      },
      true
    );

    plane.addEventListener(
      "wheel",
      function (event) {
        if (state.screen !== "game") {
          return;
        }
        event.preventDefault();
        var factor = event.deltaY > 0 ? 0.95 : 1.05;
        zoomAt(event.clientX, event.clientY, factor);
      },
      { passive: false }
    );

    plane.addEventListener("pointerdown", function (event) {
      if (state.screen !== "game") {
        return;
      }
      if (event.target.closest(".map-controls")) {
        return;
      }
      if (event.button !== 0 && event.button !== 1 && event.button !== 2) {
        return;
      }
      if (event.button === 1 || event.button === 2) {
        event.preventDefault();
      }
      ui.map.dragging = true;
      ui.map.panning = false;
      ui.map.orbiting = event.button === 1 || event.button === 2;
      ui.map.moved = false;
      ui.map.pointerId = event.pointerId;
      ui.map.lastX = event.clientX;
      ui.map.lastY = event.clientY;
      ui.map.startX = event.clientX;
      ui.map.startY = event.clientY;
      ui.map.button = event.button;
      if (window.getSelection) {
        window.getSelection().removeAllRanges();
      }
    });

    plane.addEventListener("pointermove", function (event) {
      if (!ui.map.dragging || event.pointerId !== ui.map.pointerId) {
        return;
      }
      var dist = Math.hypot(event.clientX - ui.map.startX, event.clientY - ui.map.startY);
      if (!ui.map.panning && !ui.map.didOrbit) {
        if (dist < 8) {
          return;
        }
        ui.map.moved = true;
        try {
          plane.setPointerCapture(event.pointerId);
        } catch (err) {
          /* ignore */
        }
        ui.map.lastX = event.clientX;
        ui.map.lastY = event.clientY;
        if (ui.map.orbiting) {
          ui.map.didOrbit = true;
          plane.classList.add("is-orbiting");
        } else {
          ui.map.panning = true;
          ui.map.userAdjusted = true;
          if (Nexus.Board3D) {
            Nexus.Board3D.setUserAdjusted(true);
          }
          plane.classList.add("is-dragging");
        }
        return;
      }
      var dx = event.clientX - ui.map.lastX;
      var dy = event.clientY - ui.map.lastY;
      ui.map.lastX = event.clientX;
      ui.map.lastY = event.clientY;
      if (ui.map.orbiting || ui.map.didOrbit) {
        if (Nexus.Board3D) {
          Nexus.Board3D.orbit(dx, dy);
        }
      } else if (Nexus.Board3D) {
        Nexus.Board3D.pan(dx, dy);
      }
    });

    function endDrag(event) {
      if (event.pointerId !== ui.map.pointerId) {
        return;
      }
      ui.map.dragging = false;
      ui.map.panning = false;
      ui.map.orbiting = false;
      ui.map.didOrbit = false;
      ui.map.pointerId = null;
      plane.classList.remove("is-dragging");
      plane.classList.remove("is-orbiting");
      try {
        plane.releasePointerCapture(event.pointerId);
      } catch (err) {
        /* ignore */
      }
    }

    plane.addEventListener("pointerup", endDrag);
    plane.addEventListener("pointercancel", endDrag);

    document.addEventListener("selectstart", function (event) {
      if (ui.map.dragging || (event.target && event.target.closest && event.target.closest(".city-plane"))) {
        event.preventDefault();
      }
    });

    document.getElementById("btn-map-zoom-in").addEventListener("click", function () {
      zoomTowardCenter(1.07);
    });

    document.getElementById("btn-map-zoom-out").addEventListener("click", function () {
      zoomTowardCenter(0.93);
    });

    document.getElementById("btn-map-reset").addEventListener("click", function () {
      ui.map.userAdjusted = false;
      if (Nexus.Board3D) {
        Nexus.Board3D.setUserAdjusted(false);
      }
      fitMapToView(true);
    });
  }

  function fillIcons() {
    Array.prototype.forEach.call(document.querySelectorAll(".token-icon"), function (node) {
      var key = node.getAttribute("data-res");
      node.innerHTML = (Nexus.RESOURCE_ICONS && Nexus.RESOURCE_ICONS[key]) || "";
    });
    Array.prototype.forEach.call(document.querySelectorAll(".mode-icon"), function (node) {
      node.innerHTML = Nexus.MODE_ICONS[node.getAttribute("data-mode")];
    });
  }

  /* ---------- Setup-Screen ---------- */

  var setupChoice = { count: 3, lengthId: "standard" };

  function renderSetupScreen() {
    Array.prototype.forEach.call(document.querySelectorAll("#setup-player-count .setup-choice"), function (btn) {
      btn.classList.toggle("is-selected", Number(btn.getAttribute("data-count")) === setupChoice.count);
    });
    Array.prototype.forEach.call(document.querySelectorAll("#setup-length .setup-choice"), function (btn) {
      btn.classList.toggle("is-selected", btn.getAttribute("data-length") === setupChoice.lengthId);
    });
  }

  document.getElementById("setup-player-count").addEventListener("click", function (event) {
    var btn = event.target.closest("[data-count]");
    if (!btn) {
      return;
    }
    setupChoice.count = Math.max(
      Nexus.CONSTANTS.MIN_PLAYERS,
      Math.min(Nexus.CONSTANTS.MAX_PLAYERS, Number(btn.getAttribute("data-count")))
    );
    renderSetupScreen();
  });

  document.getElementById("setup-length").addEventListener("click", function (event) {
    var btn = event.target.closest("[data-length]");
    if (!btn) {
      return;
    }
    setupChoice.lengthId = btn.getAttribute("data-length");
    renderSetupScreen();
  });

  function startNewGame() {
    clearHarvestTimer();
    ui = {
      expandSlot: null,
      inspectedDevice: null,
      inspectedPlayerId: null,
      inspectedZoneId: null,
      investorAwaitingResource: false,
      homeOpen: false,
      tradeOpen: false,
      dockTab: "goals",
      tipFocus: null,
      tipOpen: false,
      boardView: ui.boardView === "production" ? "production" : "board",
      tradePick: { partnerId: null, giveKey: "energy", giveAmount: 1, wantKey: "money", wantAmount: 1 },
      map: { scale: 1, tx: 0, ty: 0, dragging: false, panning: false, moved: false, lastX: 0, lastY: 0, startX: 0, startY: 0, pointerId: null, userAdjusted: false }
    };
    var tipPanel = document.getElementById("move-tip");
    if (tipPanel) {
      tipPanel.hidden = true;
    }
    Nexus.closeModal(document.getElementById("setup-screen"));
    if (Nexus.Board3D) {
      Nexus.Board3D.setUserAdjusted(false);
    }
    var extra = Nexus.UIOverhaul ? Nexus.UIOverhaul.setupOptions() : {};
    commit(Nexus.startGame(setupChoice.count, setupChoice.lengthId, extra));
  }

  document.getElementById("btn-start-game").addEventListener("click", startNewGame);

  /* ---------- Spielaktionen ---------- */

  document.getElementById("btn-role-reveal-ok").addEventListener("click", function () {
    /* Tour-Angebot zuerst; Ernte startet nach Ablehnen/Fertig der Tour. */
    commit(Nexus.acknowledgeRoleReveal(state), { skipAutoHarvest: true });
  });

  document.getElementById("btn-handoff-ok").addEventListener("click", function () {
    ui.expandSlot = null;
    ui.tradeOpen = false;
    ui.inspectedPlayerId = null;
    commit(Nexus.acknowledgeHandoff(state));
  });

  document.getElementById("turn-row").addEventListener("click", function (event) {
    var chip = event.target.closest("[data-player-id]");
    if (!chip || Nexus.isHotSeatShield(state) || state.turnPhase === "gameover") {
      return;
    }
    ui.inspectedPlayerId = chip.getAttribute("data-player-id");
    ui.tradeOpen = false;
    Nexus.render(state, ui);
  });

  document.getElementById("btn-public-player-close").addEventListener("click", function () {
    ui.inspectedPlayerId = null;
    Nexus.closeModal(document.getElementById("public-player-modal"));
    Nexus.render(state, ui);
  });

  function applyDockTab(tab) {
    var dock = document.getElementById("dock");
    var panels = document.getElementById("dock-panels");
    var tabs = ["goals", "devices", "market"];
    if (!dock) {
      return;
    }
    if (!tab || tabs.indexOf(tab) < 0) {
      ui.dockTab = null;
      dock.classList.remove("is-open");
      dock.removeAttribute("data-dock-tab");
      if (panels) {
        panels.hidden = true;
      }
    } else {
      ui.dockTab = tab;
      dock.classList.add("is-open");
      dock.setAttribute("data-dock-tab", tab);
      if (panels) {
        panels.hidden = false;
      }
    }
    tabs.forEach(function (key) {
      var panel = document.querySelector('[data-dock-panel="' + key + '"]');
      if (panel) {
        panel.hidden = ui.dockTab !== key;
      }
      var btn = document.querySelector('.dock-tab[data-dock-tab="' + key + '"]');
      if (btn) {
        var on = ui.dockTab === key;
        btn.classList.toggle("is-active", on);
        btn.setAttribute("aria-pressed", on ? "true" : "false");
      }
    });
    var toggle = document.getElementById("btn-dock-toggle");
    if (toggle) {
      toggle.setAttribute("aria-expanded", ui.dockTab ? "true" : "false");
    }
    document.body.classList.toggle("is-dock-expanded", !!ui.dockTab);
    if (document.getElementById("app")) {
      document.getElementById("app").classList.toggle("is-dock-expanded", !!ui.dockTab);
    }
  }

  function setDockTab(tab) {
    if (ui.dockTab === tab) {
      applyDockTab(null);
    } else {
      applyDockTab(tab);
    }
    if (Nexus.syncDockScrollHint) {
      Nexus.syncDockScrollHint();
    }
  }

  function openStallMarketDock() {
    applyDockTab("market");
  }

  document.querySelectorAll(".dock-tab[data-dock-tab]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var tab = btn.getAttribute("data-dock-tab");
      if (tab === "market" && state.turnPhase !== "build") {
        return;
      }
      if (tab === "devices" && (Nexus.isHotSeatShield(state) || state.turnPhase === "gameover")) {
        return;
      }
      ui.tradeOpen = false;
      ui.inspectedPlayerId = null;
      if (tab === "devices") {
        ui.homeOpen = false;
        ui.inspectedDevice = ui.inspectedDevice || "thermo";
      }
      setDockTab(tab);
      Nexus.render(state, ui);
    });
  });




  document.addEventListener(
    "click",
    function (event) {
      if (!ui.flowLock) {
        return;
      }
      if (
        event.target.closest(
          "#map-viewport, .map-controls, .topbar-tools, #btn-flow-skip, #home-modal, #expand-modal, #trade-modal, #event-modal, .field-menu, #nx-card-dock, #dock, .modal-shell.is-open, .nx-screen.is-open"
        )
      ) {
        return;
      }
      event.preventDefault();
      event.stopPropagation();
    },
    true
  );

    var flowSkip = document.getElementById("btn-flow-skip");
  if (flowSkip) {
    flowSkip.addEventListener("click", function () {
      endFlowLock();
    });
  }

document.getElementById("btn-end-round").addEventListener("click", function () {
    if (!Nexus.canEndTurn(state)) {
      triggerControlShake(document.getElementById("btn-end-round"));
      Nexus.pushToast("Lege zuerst dein kostenloses Nachbarfeld. Tippe ein leeres Feld neben deinem Start.");
      return;
    }
    clearHarvestTimer();
    ui.expandSlot = null;
    ui.tradeOpen = false;
    ui.inspectedPlayerId = null;
    commit(Nexus.endTurn(state), { skipAutoHarvest: true });
  });

  document.getElementById("map-viewport").addEventListener("pointerleave", function () {
    var tip = document.getElementById("board-hover-tip");
    if (tip) {
      tip.hidden = true;
    }
  });

  document.getElementById("map-viewport").addEventListener("click", function (event) {
    if (ui.flowLock) {
      return;
    }
    if (ui.map.moved) {
      ui.map.moved = false;
      return;
    }
    if (!Nexus.Board3D || !Nexus.Board3D.pick) {
      return;
    }
    var hit = Nexus.Board3D.pick(event.clientX, event.clientY);
    if (!hit) {
      return;
    }

    if (hit.kind === "home") {
      ui.expandSlot = null;
      ui.inspectedZoneId = null;
      ui.inspectedDevice = null;
      if (hit.mine) {
        ui.homeOpen = true;
        ui.inspectedPlayerId = null;
      } else {
        ui.homeOpen = false;
        ui.inspectedPlayerId = hit.ownerId;
      }
      Nexus.render(state, ui);
      return;
    }

    if (hit.kind === "owned" && hit.zoneId) {
      ui.inspectedZoneId = hit.zoneId;
      ui.homeOpen = false;
      ui.expandSlot = null;
      ui.inspectedDevice = null;
      Nexus.render(state, ui);
      if (isDockSheet()) {
        setDockOpen(true);
      }
      return;
    }

    if (hit.kind !== "empty" || !hit.open || state.turnPhase !== "build") {
      return;
    }
    ui.expandSlot = {
      q: Number(hit.q),
      r: Number(hit.r),
      type: null
    };
    ui.inspectedDevice = null;
    ui.inspectedZoneId = null;
    ui.homeOpen = false;
    Nexus.render(state, ui);
  });

  document.getElementById("expand-choices").addEventListener("click", function (event) {
    var button = event.target.closest("[data-zone-type]");
    if (!button || button.disabled || !ui.expandSlot) {
      return;
    }
    var type = button.getAttribute("data-zone-type");
    var variants =
      (Nexus.ZONE_VARIANTS && Nexus.ZONE_VARIANTS[type]) ||
      (Nexus.ZONE_TYPES[type] && Nexus.ZONE_TYPES[type].variants) ||
      (type === "energy"
        ? [{ id: "solar" }, { id: "transformer" }]
        : type === "datacenter"
          ? [{ id: "insecure" }, { id: "secure" }]
          : []);
    if (variants.length) {
      ui.expandSlot = {
        q: ui.expandSlot.q,
        r: ui.expandSlot.r,
        type: type
      };
      Nexus.render(state, ui);
      return;
    }
    var slot = ui.expandSlot;
    ui.expandSlot = null;
    var next = Nexus.buyZone(state, slot.q, slot.r, type, null);
    if (next !== state) {
      ui.placePopZoneId = "zone-" + slot.q + "-" + slot.r;
      if (Nexus.Fx) {
        Nexus.Fx.celebrateBoardAction("build", slot.q, slot.r);
      }
      commit(next);
    }
  });

  document.getElementById("expand-variants").addEventListener("click", function (event) {
    var button = event.target.closest("[data-zone-variant]");
    if (!button || button.disabled || !ui.expandSlot || !ui.expandSlot.type) {
      return;
    }
    var slot = ui.expandSlot;
    var variant = button.getAttribute("data-zone-variant");
    ui.expandSlot = null;
    var next = Nexus.buyZone(state, slot.q, slot.r, slot.type, variant);
    if (next !== state) {
      ui.placePopZoneId = "zone-" + slot.q + "-" + slot.r;
      if (Nexus.Fx) {
        Nexus.Fx.celebrateBoardAction("build", slot.q, slot.r);
      }
      commit(next);
    }
  });

  document.getElementById("btn-expand-cancel").addEventListener("click", function () {
    if (ui.expandSlot && ui.expandSlot.type) {
      ui.expandSlot = { q: ui.expandSlot.q, r: ui.expandSlot.r, type: null };
      Nexus.render(state, ui);
      return;
    }
    ui.expandSlot = null;
    Nexus.closeModal(document.getElementById("expand-modal"));
    Nexus.render(state, ui);
  });

  document.getElementById("zone-inspect-actions").addEventListener("click", function (event) {
    var up = event.target.closest("#btn-zone-upgrade");
    if (up) {
      if (!ui.inspectedZoneId) {
        return;
      }
      var upgraded = Nexus.upgradeZone(state, ui.inspectedZoneId);
      if (upgraded === state) {
        triggerControlShake(up);
        Nexus.pushToast("Ausbau nicht möglich.");
        return;
      }
      if (Nexus.Fx) {
        var upZone = (upgraded.zones || []).filter(function (zone) {
          return zone.id === ui.inspectedZoneId;
        })[0];
        if (upZone) {
          Nexus.Fx.celebrateBoardAction("upgrade", upZone.q, upZone.r);
        }
      }
      commit(upgraded);
      return;
    }
    var down = event.target.closest("#btn-zone-demolish");
    if (down) {
      if (!ui.inspectedZoneId) {
        return;
      }
      var doomed = (state.zones || []).filter(function (zone) {
        return zone.id === ui.inspectedZoneId;
      })[0];
      var razed = Nexus.demolishZone(state, ui.inspectedZoneId);
      if (razed === state) {
        triggerControlShake(down);
        Nexus.pushToast("Abriss würde das Netz trennen oder ist nicht erlaubt.");
        return;
      }
      if (Nexus.Fx && doomed) {
        Nexus.Fx.celebrateBoardAction("demolish", doomed.q, doomed.r);
      }
      ui.inspectedZoneId = null;
      commit(razed);
      return;
    }
    var xferBtn = event.target.closest("#btn-zone-transfer");
    if (xferBtn) {
      if (!ui.inspectedZoneId) {
        return;
      }
      var requested = Nexus.requestTransfer(state, ui.inspectedZoneId);
      if (requested === state) {
        triggerControlShake(xferBtn);
        Nexus.pushToast("Übertragung gerade nicht möglich.");
        return;
      }
      Nexus.pushToast("Übertragung angefragt.");
      commit(requested);
    }
  });

  function readStallSide(slotEl, prefix) {
    var kindEl = slotEl.querySelector('[data-stall-kind="' + prefix + '"]');
    var resEl = slotEl.querySelector('[data-stall-res="' + prefix + '"]');
    var amtEl = slotEl.querySelector('[data-stall-amt="' + prefix + '"]');
    var kind = kindEl ? kindEl.value : "resource";
    var amount = Math.max(1, Math.min(20, Number(amtEl && amtEl.value) || 1));
    if (kind === "sp") {
      return { kind: "sp", amount: amount };
    }
    return {
      kind: "resource",
      resource: (resEl && resEl.value) || "money",
      amount: amount
    };
  }

  var dockScroll = document.querySelector(".dock-scroll");
  if (dockScroll) {
    dockScroll.addEventListener("change", function (event) {
      var kindSel = event.target.closest("[data-stall-kind]");
      if (!kindSel) {
        return;
      }
      var row = kindSel.closest(".stall-edit-row");
      if (!row) {
        return;
      }
      var res = row.querySelector("[data-stall-res]");
      if (res) {
        res.hidden = kindSel.value === "sp";
      }
    });

    dockScroll.addEventListener("click", function (event) {
      if (Nexus.isHotSeatShield(state) || state.turnPhase !== "build") {
        return;
      }
      var setBtn = event.target.closest("[data-stall-set]");
      if (setBtn) {
        var setIdx = Number(setBtn.getAttribute("data-stall-set"));
        var setSlot = setBtn.closest(".stall-slot");
        if (!setSlot) {
          return;
        }
        var offer = {
          give: readStallSide(setSlot, "give"),
          want: readStallSide(setSlot, "want")
        };
        var setNext = Nexus.setStallSlot(state, setIdx, offer);
        if (setNext === state) {
          Nexus.pushToast("Markt-Angebot ungültig.");
          return;
        }
        commit(setNext);
        return;
      }
      var clearBtn = event.target.closest("[data-stall-clear]");
      if (clearBtn) {
        var clearNext = Nexus.clearStallSlot(state, Number(clearBtn.getAttribute("data-stall-clear")));
        commit(clearNext);
        return;
      }
      var acceptBtn = event.target.closest("[data-stall-accept]");
      if (acceptBtn) {
        var acceptNext = Nexus.acceptStall(
          state,
          acceptBtn.getAttribute("data-stall-accept"),
          Number(acceptBtn.getAttribute("data-stall-slot"))
        );
        if (acceptNext === state) {
          Nexus.pushToast("Annahme nicht möglich (Limit, Kasse oder Angebot).");
          return;
        }
        Nexus.pushToast("Markt-Handel angenommen.");
        commit(acceptNext);
        return;
      }
      var contractBtn = event.target.closest("[data-contract]");
      if (contractBtn) {
        var cAct = contractBtn.getAttribute("data-contract");
        var cNext = state;
        if (cAct === "accept") {
          cNext = Nexus.acceptContract(state);
        } else if (cAct === "reject-karma") {
          cNext = Nexus.rejectContractOffer(state, "karma");
        } else if (cAct === "reject-resource") {
          cNext = Nexus.rejectContractOffer(state, "resource");
        } else if (cAct === "fulfill-donate") {
          cNext = Nexus.fulfillDonateContract(state);
        }
        if (cNext === state) {
          Nexus.pushToast("Auftrag gerade nicht möglich.");
          return;
        }
        commit(cNext);
        return;
      }
      var transferBtn = event.target.closest("[data-transfer]");
      if (transferBtn) {
        var tAct = transferBtn.getAttribute("data-transfer");
        var tId = transferBtn.getAttribute("data-transfer-id");
        var decision = tAct;
        var opts = {};
        if (tAct === "reject-karma") {
          decision = "reject";
          opts.rejectMode = "karma";
        } else if (tAct === "reject-resource") {
          decision = "reject";
          opts.rejectMode = "resource";
        }
        var tNext = Nexus.resolveTransfer(state, tId, decision, opts);
        if (tNext === state) {
          Nexus.pushToast("Übertragung nicht möglich.");
          return;
        }
        commit(tNext);
      }
    });
  }

  document.getElementById("home-upgrade-wrap").addEventListener("click", function (event) {
    var btn = event.target.closest("#btn-home-upgrade");
    if (!btn) {
      return;
    }
    var homeZone = null;
    state.zones.forEach(function (zone) {
      if (zone.type === "home" && zone.ownerId === Nexus.currentPlayer(state).id) {
        homeZone = zone;
      }
    });
    if (!homeZone) {
      return;
    }
    var next = Nexus.upgradeZone(state, homeZone.id);
    if (next === state) {
      triggerControlShake(btn);
      Nexus.pushToast("Leitstand-Ausbau nicht möglich.");
      return;
    }
    commit(next);
  });

  document.getElementById("device-list").addEventListener("click", function (event) {
    event.stopPropagation();
    var buildBtn = event.target.closest("[data-device-build]");
    if (buildBtn) {
      event.preventDefault();
      if (buildBtn.disabled || buildBtn.classList.contains("is-disabled")) {
        Nexus.pushToast(buildBtn.getAttribute("title") || "Gerade nicht baubar.");
        return;
      }
      var buildId = buildBtn.getAttribute("data-device-build");
      var buildMode = buildBtn.getAttribute("data-mode");
      if (!buildId || (buildMode !== "cloud" && buildMode !== "local")) {
        return;
      }
      if (state.turnPhase !== "build") {
        Nexus.pushToast("Geräte baust du in deinem Zug.");
        return;
      }
      ui.inspectedDevice = buildId;
      ui.inspectedZoneId = null;
      ui.homeOpen = false;
      applyDockTab("devices");
      var built = Nexus.buildDevice(state, buildId, buildMode);
      if (built === state) {
        Nexus.pushToast("Das Gerät geht gerade nicht.");
        Nexus.render(state, ui);
        return;
      }
      commit(built);
      return;
    }
    var room = event.target.closest("[data-device]");
    if (!room) {
      return;
    }
    var id = room.getAttribute("data-device");
    ui.inspectedDevice = id;
    ui.inspectedZoneId = null;
    ui.homeOpen = false;
    applyDockTab("devices");
    Nexus.render(state, ui);
  });

  document.getElementById("event-choices").addEventListener("click", function (event) {
    var button = event.target.closest("[data-choice]");
    if (!button || button.disabled) {
      return;
    }
    var choiceId = button.getAttribute("data-choice");
    var player = Nexus.currentPlayer(state);
    var eventCard = player.pendingEvent;
    var choice =
      eventCard &&
      eventCard.choices.filter(function (item) {
        return item.id === choiceId;
      })[0];
    if (choice && choice.needsResourcePick) {
      ui.investorAwaitingResource = true;
      ui.eventAwaitingPlayer = false;
      ui.eventPendingChoice = null;
      Nexus.render(state, ui);
      return;
    }
    if (choice && choice.needsPlayerPick) {
      ui.eventAwaitingPlayer = true;
      ui.eventPendingChoice = choiceId;
      ui.investorAwaitingResource = false;
      Nexus.render(state, ui);
      return;
    }
    ui.eventAwaitingPlayer = false;
    ui.eventPendingChoice = null;
    commit(Nexus.applyEventChoice(state, choiceId));
  });

  document.getElementById("event-resource-pick").addEventListener("click", function (event) {
    var button = event.target.closest("[data-resource]");
    if (!button) {
      return;
    }
    ui.investorAwaitingResource = false;
    commit(Nexus.applyEventChoice(state, "a", { resource: button.getAttribute("data-resource") }));
  });

  var eventPlayerPick = document.getElementById("event-player-pick");
  if (eventPlayerPick) {
    eventPlayerPick.addEventListener("click", function (event) {
      var button = event.target.closest("[data-target-player]");
      if (!button || !ui.eventPendingChoice) {
        return;
      }
      var choiceId = ui.eventPendingChoice;
      ui.eventAwaitingPlayer = false;
      ui.eventPendingChoice = null;
      commit(
        Nexus.applyEventChoice(state, choiceId, {
          playerId: button.getAttribute("data-target-player")
        })
      );
    });
  }


  var handFan = document.getElementById("hand-fan");
  if (handFan) {
    handFan.addEventListener("click", function (event) {
      var item = event.target.closest("[data-card-index]");
      if (!item || item.disabled) {
        return;
      }
      var index = Number(item.getAttribute("data-card-index"));
      var next = Nexus.playInnovationCard(state, index);
      if (next === state) {
        return;
      }
      commit(next);
    });
  }

  function closeHomeModal() {
    ui.homeOpen = false;
    ui.inspectedDevice = null;
    Nexus.closeModal(document.getElementById("home-modal"));
    Nexus.render(state, ui);
  }

  document.getElementById("btn-home-close").addEventListener("click", closeHomeModal);
  document.getElementById("home-modal").addEventListener("click", function (event) {
    if (event.target === event.currentTarget) {
      closeHomeModal();
    }
  });
  /* Geräte-Tab sitzt in .dock-tabs — Handler oben. */

  document.getElementById("btn-restart").addEventListener("click", function () {
    clearHarvestTimer();
    Nexus.closeModal(document.getElementById("end-screen"));
    state = Nexus.createSetupState();
    Nexus.openModal(document.getElementById("setup-screen"));
  });

  window.addEventListener("resize", function () {
    if (state.screen === "game") {
      Nexus.render(state, ui);
      fitMapToView(false);
    }
    if (tutorial.active) {
      requestAnimationFrame(placeCurrentTutorial);
    }
  });

  function refreshMapAfterChrome() {
    if (state.screen !== "game") {
      return;
    }
    requestAnimationFrame(function () {
      fitMapToView(!ui.map.userAdjusted);
    });
  }

  function setUiScale(value) {
    prefs.uiScale = Math.max(0.8, Math.min(1.25, Number(value) || 1));
    applyAppearance();
    refreshMapAfterChrome();
  }

  function setCamPitch(value) {
    prefs.camPitch = Math.max(0, Math.min(100, Number(value)));
    if (!Number.isFinite(prefs.camPitch)) {
      prefs.camPitch = 58;
    }
    applyAppearance();
    if (state.screen === "game") {
      Nexus.render(state, ui);
      fitMapToView(true);
    }
  }

  function setBoardQuality(value) {
    if (Nexus.Quality && Nexus.Quality.clampTier) {
      value = Nexus.Quality.clampTier(value);
    } else if (value !== "low" && value !== "medium" && value !== "high") {
      value = "medium";
    }
    prefs.boardQuality = value;
    applyAppearance();
    saveGfx();
    if (state.screen === "game") {
      Nexus.render(state, ui);
    }
  }

  function refreshGfx() {
    saveGfx();
    if (Nexus.Quality && Nexus.Quality.state) {
      document.documentElement.setAttribute("data-gfx", Nexus.Quality.state().tier);
      document.documentElement.setAttribute("data-blur", Nexus.Quality.snapshot().backdrop ? "on" : "off");
    }
    if (Nexus.Board3D && Nexus.Board3D.setQuality) {
      Nexus.Board3D.setQuality(prefs.boardQuality);
    }
    if (state.screen === "game") {
      Nexus.render(state, ui);
    }
  }

  function closeSettingsPanels(exceptWrap) {
    Array.prototype.forEach.call(document.querySelectorAll(".settings-wrap"), function (wrap) {
      var panel = wrap.querySelector(".settings-panel");
      if (panel && wrap !== exceptWrap) {
        panel.hidden = true;
      }
    });
  }

  Array.prototype.forEach.call(document.querySelectorAll(".js-settings-btn"), function (btn) {
    btn.addEventListener("click", function (event) {
      event.stopPropagation();
      var wrap = btn.closest(".settings-wrap");
      var panel = wrap && wrap.querySelector(".settings-panel");
      if (!panel) {
        return;
      }
      closeSettingsPanels(wrap);
      panel.hidden = !panel.hidden;
    });
  });

  Array.prototype.forEach.call(document.querySelectorAll(".js-theme-pick"), function (btn) {
    btn.addEventListener("click", function () {
      prefs.theme = btn.getAttribute("data-theme") === "dark" ? "dark" : "light";
      applyAppearance();
    });
  });

  Array.prototype.forEach.call(document.querySelectorAll(".js-theme-night"), function (box) {
    box.addEventListener("change", function () {
      prefs.theme = box.checked ? "dark" : "light";
      applyAppearance();
    });
  });

  Array.prototype.forEach.call(document.querySelectorAll(".js-ui-scale"), function (slider) {
    slider.addEventListener("input", function () {
      setUiScale(this.value);
    });
  });

  Array.prototype.forEach.call(document.querySelectorAll(".js-cam-pitch"), function (slider) {
    slider.addEventListener("input", function () {
      setCamPitch(this.value);
    });
  });

  Array.prototype.forEach.call(document.querySelectorAll(".scale-presets"), function (presets) {
    presets.addEventListener("click", function (event) {
      var qualityBtn = event.target.closest("[data-board-quality]");
      if (qualityBtn) {
        setBoardQuality(qualityBtn.getAttribute("data-board-quality"));
        return;
      }
      var btn = event.target.closest("[data-ui-scale]");
      if (!btn) {
        return;
      }
      setUiScale(btn.getAttribute("data-ui-scale"));
    });
  });

  /* Boden-Swatches liegen in .js-biome, nicht in .scale-presets. */
  Array.prototype.forEach.call(document.querySelectorAll(".js-biome"), function (swatches) {
    swatches.addEventListener("click", function (event) {
      var biomeBtn = event.target.closest("[data-biome]");
      if (!biomeBtn) {
        return;
      }
      setBiome(biomeBtn.getAttribute("data-biome"));
    });
  });

  document.addEventListener("click", function (event) {
    if (tutorial.active) {
      return;
    }
    var insideSettings = event.target.closest(".settings-wrap");
    if (!insideSettings) {
      closeSettingsPanels(null);
    }
  });

  /* ---------- Dock: Rail auf dem Desktop, Sheet auf schmalen Geräten ---------- */

  var dockSheetQuery = window.matchMedia("(max-width: 880px), (max-height: 560px)");

  function isDockSheet() {
    return dockSheetQuery.matches;
  }

  function setDockOpen(open) {
    if (open) {
      applyDockTab(ui.dockTab || "goals");
    } else {
      applyDockTab(null);
    }
  }

  if (document.getElementById("btn-dock-toggle")) {
    document.getElementById("btn-dock-toggle").addEventListener("click", function () {
      setDockOpen(true);
    });
  }
  applyDockTab(ui.dockTab || "goals");

  document.getElementById("btn-board-view").addEventListener("click", function () {
    ui.boardView = ui.boardView === "production" ? "board" : "production";
    try {
      localStorage.setItem("nexus-board-view", ui.boardView);
    } catch (err) {
      /* Pref optional */
    }
    if (Nexus.Board3D && Nexus.Board3D.setProductionMode) {
      Nexus.Board3D.setProductionMode(ui.boardView === "production");
    }
    if (state) {
      Nexus.render(state, ui);
    }
  });

  document.getElementById("btn-dock-close").addEventListener("click", function () {
    setDockOpen(false);
  });

  dockSheetQuery.addEventListener("change", function () {
    setDockOpen(false);
    refreshMapAfterChrome();
  });

  /* Verblassende Unterkante nur zeigen, wenn im Dock wirklich etwas unter der Kante liegt */
  var dockScroll = document.querySelector(".dock-scroll");

  function syncDockScrollHint() {
    var dock = document.getElementById("dock");
    if (!dock || !dockScroll) {
      return;
    }
    var hidden = dockScroll.scrollHeight - dockScroll.clientHeight;
    var atEnd = dockScroll.scrollTop + dockScroll.clientHeight >= dockScroll.scrollHeight - 4;
    dock.classList.toggle("is-scrollable", hidden > 6 && !atEnd);
  }

  if (dockScroll) {
    dockScroll.addEventListener("scroll", syncDockScrollHint, { passive: true });
    if (window.ResizeObserver) {
      new window.ResizeObserver(syncDockScrollHint).observe(dockScroll);
    } else {
      window.addEventListener("resize", syncDockScrollHint);
    }
  }
  Nexus.syncDockScrollHint = syncDockScrollHint;

  /* Legende ist Lernhilfe: auf flachen Fenstern zu, sonst offen — Wahl bleibt gespeichert */
  var legendEl = document.getElementById("board-legend");
  if (legendEl) {
    var storedLegend = localStorage.getItem("nexus-legend-open");
    legendEl.open =
      storedLegend === null ? window.innerHeight >= 860 || isDockSheet() : storedLegend === "1";
    legendEl.addEventListener("toggle", function () {
      localStorage.setItem("nexus-legend-open", legendEl.open ? "1" : "0");
      syncDockScrollHint();
    });
  }

  var TUTORIAL_MODALS = [
    "trade-modal",
    "home-modal",
    "expand-modal",
    "trade-respond-modal",
    "event-modal",
    "role-reveal-modal",
    "handoff-modal",
    "public-player-modal",
    "end-screen"
  ];

  function dismissTutorialModals() {
    TUTORIAL_MODALS.forEach(function (id) {
      if (Nexus.hideModalNow) {
        Nexus.hideModalNow(document.getElementById(id));
      }
    });
  }

  function tutorialStep() {
    return (Nexus.TUTORIAL_STEPS || [])[tutorial.index] || null;
  }

  function resetTutorialUi() {
    ui.expandSlot = null;
    ui.inspectedDevice = null;
    ui.inspectedPlayerId = null;
    ui.inspectedZoneId = null;
    ui.homeOpen = false;
    ui.tradeOpen = false;
    ui.investorAwaitingResource = false;
    ui.tutorialRedact = !!tutorial.active;
    ui.tradePick = { partnerId: null, giveKey: "energy", giveAmount: 1, wantKey: "money", wantAmount: 1 };
  }

  function openTutorialSettings(which) {
    closeSettingsPanels(null);
    var sel = which === "hud" ? "#app .settings-wrap--hud .settings-panel" : "#setup-screen .settings-panel";
    var panel = document.querySelector(sel);
    if (panel) {
      panel.hidden = false;
    }
  }

  function tutorialWantsDock(step) {
    if (!step || !isDockSheet()) {
      return false;
    }
    var sel = step.targetSheet || step.target || "";
    if (sel.indexOf("btn-dock-toggle") !== -1) {
      return false;
    }
    if (step.dock) {
      return true;
    }
    return /goal-panel|zone-inspect|board-legend|btn-dock-close/.test(sel);
  }

  function ensurePracticeBase() {
    var key = setupChoice.count + ":" + setupChoice.lengthId;
    if (!tutorial.practiceBase || tutorial.practiceKey !== key) {
      tutorial.practiceBase = Nexus.startGame(setupChoice.count, setupChoice.lengthId);
      tutorial.practiceKey = key;
      ui.map.userAdjusted = false;
    }
    return tutorial.practiceBase;
  }

  function firstExpandSlot(view) {
    var rec = Nexus.recommendExpandSlot(view);
    if (rec) {
      return rec;
    }
    var found = null;
    Nexus.boardSlots().forEach(function (slot) {
      if (found) {
        return;
      }
      if (Nexus.isExpandableSlot(view, slot.q, slot.r)) {
        found = slot;
      }
    });
    return found;
  }

  function applyTutorialScene(step) {
    resetTutorialUi();
    if (!step || step.scene === "setup") {
      dismissTutorialModals();
      Nexus.openModal(document.getElementById("setup-screen"));
      if (step && step.settings) {
        openTutorialSettings(step.settings);
      } else {
        closeSettingsPanels(null);
      }
      setDockOpen(false);
      return;
    }
    ensurePracticeBase();
    if (Nexus.hideModalNow) {
      Nexus.hideModalNow(document.getElementById("setup-screen"));
    }
    dismissTutorialModals();
    state = Nexus.tutorialView(tutorial.practiceBase, step.scene);
    var player = Nexus.currentPlayer(state);
    if (step.scene === "zone" && player) {
      var home = null;
      state.zones.forEach(function (zone) {
        if (!home && zone.type === "home" && zone.ownerId === player.id) {
          home = zone;
        }
      });
      if (home) {
        ui.inspectedZoneId = home.id;
      }
    }
    if (step.scene === "expand" || step.scene === "expand-variant") {
      var slot = firstExpandSlot(state);
      if (slot) {
        ui.expandSlot = { q: slot.q, r: slot.r };
        if (step.scene === "expand-variant") {
          ui.expandSlot.type = "energy";
        }
      }
    }
    if (step.scene === "home" || step.scene === "home-device") {
      ui.homeOpen = true;
    }
    if (step.scene === "home-device") {
      ui.inspectedDevice = "thermo";
    }
    if (step.scene === "trade" && player) {
      var partner = null;
      state.players.forEach(function (candidate) {
        if (!partner && candidate.id !== player.id) {
          partner = candidate;
        }
      });
      ui.tradeOpen = true;
      ui.tradePick = {
        partnerId: partner ? partner.id : null,
        giveKey: "energy",
        giveAmount: 1,
        wantKey: "money",
        wantAmount: 1
      };
    }
    if (step.scene === "public" && player) {
      var other = null;
      state.players.forEach(function (candidate) {
        if (!other && candidate.id !== player.id) {
          other = candidate;
        }
      });
      ui.inspectedPlayerId = other ? other.id : null;
    }
    if (step.legend) {
      var legend = document.getElementById("board-legend");
      if (legend) {
        legend.open = true;
      }
    }
    if (isDockSheet()) {
      setDockOpen(tutorialWantsDock(step));
    }
    if (step.settings) {
      openTutorialSettings(step.settings);
    } else {
      closeSettingsPanels(null);
    }
    Nexus.render(state, ui);
    if (Nexus.syncDockScrollHint) {
      Nexus.syncDockScrollHint();
    }
  }

  function tutorialMeta() {
    return {
      tocOpen: tutorial.tocOpen,
      pick: tutorial.pick,
      live: tutorial.mode === "live",
      skipSetup: tutorial.mode === "live" || !!tutorial.resumeState
    };
  }

  function firstPlayableTutorialIndex() {
    var steps = Nexus.TUTORIAL_STEPS || [];
    var i;
    for (i = 0; i < steps.length; i++) {
      if (steps[i].scene !== "setup") {
        return i;
      }
    }
    return 0;
  }

  function snapshotUiForResume() {
    return {
      expandSlot: ui.expandSlot,
      inspectedDevice: ui.inspectedDevice,
      inspectedPlayerId: ui.inspectedPlayerId,
      inspectedZoneId: ui.inspectedZoneId,
      investorAwaitingResource: ui.investorAwaitingResource,
      homeOpen: ui.homeOpen,
      tradeOpen: ui.tradeOpen,
      tradePick: {
        partnerId: ui.tradePick.partnerId,
        giveKey: ui.tradePick.giveKey,
        giveAmount: ui.tradePick.giveAmount,
        wantKey: ui.tradePick.wantKey,
        wantAmount: ui.tradePick.wantAmount
      },
      map: {
        scale: ui.map.scale,
        tx: ui.map.tx,
        ty: ui.map.ty,
        userAdjusted: ui.map.userAdjusted
      }
    };
  }

  function restoreUiFromResume(snap) {
    if (!snap) {
      return;
    }
    ui.expandSlot = snap.expandSlot;
    ui.inspectedDevice = snap.inspectedDevice;
    ui.inspectedPlayerId = snap.inspectedPlayerId;
    ui.inspectedZoneId = snap.inspectedZoneId;
    ui.investorAwaitingResource = snap.investorAwaitingResource;
    ui.homeOpen = snap.homeOpen;
    ui.tradeOpen = snap.tradeOpen;
    ui.tradePick = snap.tradePick || ui.tradePick;
    if (snap.map) {
      ui.map.scale = snap.map.scale;
      ui.map.tx = snap.map.tx;
      ui.map.ty = snap.map.ty;
      ui.map.userAdjusted = snap.map.userAdjusted;
    }
  }

  function placeCurrentTutorial() {
    if (!tutorial.active || !Nexus.placeTutorial) {
      return;
    }
    var step = tutorialStep();
    if (!tutorial.tocOpen && !tutorial.pick && !step) {
      return;
    }
    Nexus.placeTutorial(step, tutorial.index, Nexus.TUTORIAL_STEPS.length, tutorialMeta());
    var card = document.getElementById("tutorial-card");
    if (card && document.activeElement !== card && !tutorial.pick) {
      card.focus({ preventScroll: true });
    }
  }

  function showTutorialStep() {
    var step = tutorialStep();
    if (!step && !tutorial.tocOpen && !tutorial.pick) {
      return;
    }
    document.body.classList.add("is-tutorial");
    if (tutorial.mode === "live") {
      ui.tutorialRedact = false;
      if (tutorial.tocOpen || tutorial.pick) {
        placeCurrentTutorial();
        return;
      }
      if (step && tryRevealLiveChrome(step)) {
        Nexus.render(state, ui);
      }
      requestAnimationFrame(placeCurrentTutorial);
      return;
    }
    if (tutorial.tocOpen && !step) {
      placeCurrentTutorial();
      return;
    }
    applyTutorialScene(step);
    if (step.scene === "setup") {
      placeCurrentTutorial();
      return;
    }
    requestAnimationFrame(function () {
      fitMapToView(false);
      requestAnimationFrame(placeCurrentTutorial);
    });
  }

  function tryRevealLiveChrome(step) {
    var changed = false;
    var dockEl = document.getElementById("dock");
    if (step.dock && isDockSheet() && dockEl && !dockEl.classList.contains("is-open")) {
      setDockOpen(true);
      changed = true;
    }
    if (step.settings) {
      openTutorialSettings(step.settings);
      changed = true;
    }
    if (step.legend) {
      var legend = document.getElementById("board-legend");
      if (legend && !legend.open) {
        legend.open = true;
        changed = true;
      }
    }
    return changed;
  }

  function liveTargetVisible(step) {
    if (!step || !Nexus.resolveTutorialTarget) {
      return false;
    }
    tryRevealLiveChrome(step);
    var el = Nexus.resolveTutorialTarget(step);
    return !!(el && Nexus.tutorialElVisible(el));
  }

  function enterPracticeFromHelp(index) {
    if (!tutorial.resumeState) {
      tutorial.resumeState = state;
      tutorial.resumeUi = snapshotUiForResume();
    }
    tutorial.mode = "tour";
    tutorial.pick = false;
    tutorial.tocOpen = false;
    tutorial.index = index;
    tutorial.practiceBase = null;
    tutorial.practiceKey = "";
    ui.tutorialRedact = true;
    showTutorialStep();
  }

  function jumpToTutorial(index) {
    var steps = Nexus.TUTORIAL_STEPS || [];
    if (index < 0 || index >= steps.length) {
      return;
    }
    var step = steps[index];
    tutorial.tocOpen = false;
    tutorial.pick = false;
    tutorial.index = index;
    if (tutorial.mode === "live") {
      if (step.scene === "setup") {
        return;
      }
      if (liveTargetVisible(step)) {
        showTutorialStep();
        return;
      }
      /* Thema ist in der laufenden Partie nicht offen: kurze Übung, Partie bleibt gespeichert. */
      enterPracticeFromHelp(index);
      return;
    }
    showTutorialStep();
  }

  function toggleTutorialToc() {
    if (!tutorial.active || tutorial.pick) {
      return;
    }
    tutorial.tocOpen = !tutorial.tocOpen;
    placeCurrentTutorial();
  }

  function toggleTutorialPick() {
    if (!tutorial.active || tutorial.mode !== "live") {
      return;
    }
    tutorial.pick = !tutorial.pick;
    tutorial.tocOpen = false;
    placeCurrentTutorial();
  }

  function matchTutorialPick(event) {
    var steps = Nexus.TUTORIAL_STEPS || [];
    var stack = [];
    if (document.elementsFromPoint && event.clientX != null && event.clientY != null) {
      stack = document.elementsFromPoint(event.clientX, event.clientY) || [];
    } else if (event.target) {
      stack = [event.target];
    }
    var best = -1;
    var bestArea = Infinity;
    var i;
    for (i = 0; i < steps.length; i++) {
      var step = steps[i];
      if (step.scene === "setup") {
        continue;
      }
      var el = Nexus.resolveTutorialTarget ? Nexus.resolveTutorialTarget(step) : null;
      if (!el || !Nexus.tutorialElVisible(el)) {
        continue;
      }
      var hit = false;
      var s;
      for (s = 0; s < stack.length; s++) {
        var node = stack[s];
        if (!node || node.nodeType !== 1) {
          continue;
        }
        if (node.closest && node.closest("#tutorial-card")) {
          continue;
        }
        if (el === node || el.contains(node)) {
          hit = true;
          break;
        }
      }
      if (!hit) {
        continue;
      }
      var rect = el.getBoundingClientRect();
      var area = Math.max(1, rect.width * rect.height);
      if (area < bestArea) {
        bestArea = area;
        best = i;
      }
    }
    return best;
  }

  function startTutorial() {
    tutorial.active = true;
    tutorial.mode = "tour";
    tutorial.index = 0;
    tutorial.practiceBase = null;
    tutorial.practiceKey = "";
    tutorial.tocOpen = false;
    tutorial.pick = false;
    tutorial.resumeState = null;
    tutorial.resumeUi = null;
    ui.tutorialRedact = true;
    showTutorialStep();
  }

  function hideMoveTip() {
    var panel = document.getElementById("move-tip");
    if (panel) {
      panel.hidden = true;
    }
    ui.tipOpen = false;
    ui.tipFocus = null;
    if (state && state.screen === "game") {
      Nexus.render(state, ui);
    }
  }

  function showMoveTip() {
    if (tutorial.active) {
      return;
    }
    if (state.screen !== "game") {
      Nexus.pushToast("Tipp erst im Spiel.");
      return;
    }
    if (ui.tipOpen) {
      hideMoveTip();
      return;
    }
    if (!Nexus.Tip || !Nexus.Tip.advise) {
      Nexus.pushToast("Tipp nicht geladen.");
      return;
    }
    closeSettingsPanels(null);
    var advice = Nexus.Tip.advise(state);
    var panel = document.getElementById("move-tip");
    var titleEl = document.getElementById("move-tip-title");
    var bodyEl = document.getElementById("move-tip-body");
    var altsEl = document.getElementById("move-tip-alts");
    if (!panel || !titleEl || !bodyEl) {
      return;
    }
    titleEl.textContent = advice.title || "Tipp";
    bodyEl.textContent = advice.body || "";
    if (altsEl) {
      var seen = {};
      var altLines = [];
      (advice.alternatives || []).forEach(function (alt, idx) {
        if (!idx || !alt || !alt.title || seen[alt.title]) {
          return;
        }
        seen[alt.title] = true;
        altLines.push("<li>" + alt.title + "</li>");
      });
      if (altLines.length) {
        altsEl.hidden = false;
        altsEl.innerHTML = altLines.join("");
      } else {
        altsEl.hidden = true;
        altsEl.innerHTML = "";
      }
    }
    panel.hidden = false;
    ui.tipOpen = true;
    ui.tipFocus = advice.focus || null;
    if (advice.kind === "upgrade" && advice.payload && advice.payload.zoneId) {
      ui.inspectedZoneId = advice.payload.zoneId;
    }
    Nexus.render(state, ui);
  }

  Nexus.hideMoveTip = hideMoveTip;
  Nexus.showMoveTip = showMoveTip;

  document.addEventListener("keydown", function (event) {
    if (event.key !== "?" && !(event.key === "/" && event.shiftKey)) {
      return;
    }
    if (event.target && /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName)) {
      return;
    }
    event.preventDefault();
    showMoveTip();
  });

  function exitTutorial() {
    var resume = tutorial.resumeState;
    var resumeUi = tutorial.resumeUi;
    var wasLiveOnly = tutorial.mode === "live" && !resume;
    tutorial.active = false;
    tutorial.index = 0;
    tutorial.practiceBase = null;
    tutorial.practiceKey = "";
    tutorial.mode = "tour";
    tutorial.tocOpen = false;
    tutorial.pick = false;
    tutorial.resumeState = null;
    tutorial.resumeUi = null;
    clearHarvestTimer();
    ui.tutorialRedact = false;
    dismissTutorialModals();
    closeSettingsPanels(null);
    if (Nexus.clearTutorial) {
      Nexus.clearTutorial();
    }
    if (resume) {
      /* Hilfe aus der Partie: Übungsansicht weg, echte Partie wiederherstellen. */
      state = resume;
      restoreUiFromResume(resumeUi);
      Nexus.render(state, ui);
      if (Nexus.syncDockScrollHint) {
        Nexus.syncDockScrollHint();
      }
      requestAnimationFrame(function () {
        fitMapToView(false);
      });
      return;
    }
    if (wasLiveOnly) {
      /* Live-Hilfe ohne Übung: Partie und UI unverändert lassen. */
      Nexus.render(state, ui);
      return;
    }
    /* Tour vom Setup: Übungsdistrikt verwerfen. */
    resetTutorialUi();
    setDockOpen(false);
    state = Nexus.createSetupState();
    renderSetupScreen();
    Nexus.openModal(document.getElementById("setup-screen"));
  }

  function nextTutorial() {
    if (!tutorial.active || tutorial.tocOpen || tutorial.pick) {
      return;
    }
    if (tutorial.index >= Nexus.TUTORIAL_STEPS.length - 1) {
      exitTutorial();
      return;
    }
    tutorial.index += 1;
    if (tutorial.mode === "live") {
      jumpToTutorial(tutorial.index);
      return;
    }
    showTutorialStep();
  }

  function prevTutorial() {
    if (!tutorial.active || tutorial.tocOpen || tutorial.pick || tutorial.index <= 0) {
      return;
    }
    tutorial.index -= 1;
    if (tutorial.mode === "live") {
      jumpToTutorial(tutorial.index);
      return;
    }
    showTutorialStep();
  }

  function swallowTutorialPointer(event) {
    if (!tutorial.active) {
      return;
    }
    if (event.target && event.target.closest && event.target.closest("#tutorial-card")) {
      return;
    }
    if (tutorial.pick) {
      event.preventDefault();
      event.stopPropagation();
      if (event.type === "pointerdown") {
        var hit = matchTutorialPick(event);
        if (hit >= 0) {
          jumpToTutorial(hit);
        }
      }
      return;
    }
    event.preventDefault();
    event.stopPropagation();
  }

  document.addEventListener("pointerdown", swallowTutorialPointer, true);
  document.addEventListener("click", swallowTutorialPointer, true);

  document.addEventListener(
    "keydown",
    function (event) {
      if (!tutorial.active) {
        return;
      }
      if (event.key === "Escape") {
        event.preventDefault();
        if (tutorial.pick) {
          tutorial.pick = false;
          placeCurrentTutorial();
          return;
        }
        if (tutorial.tocOpen && tutorial.mode === "tour" && !tutorial.resumeState) {
          tutorial.tocOpen = false;
          placeCurrentTutorial();
          return;
        }
        exitTutorial();
      } else if (event.key === "ArrowRight" || event.key === "Enter") {
        if (tutorial.tocOpen || tutorial.pick) {
          return;
        }
        event.preventDefault();
        nextTutorial();
      } else if (event.key === "ArrowLeft") {
        if (tutorial.tocOpen || tutorial.pick) {
          return;
        }
        event.preventDefault();
        prevTutorial();
      }
    },
    true
  );

  document.getElementById("btn-tutorial").addEventListener("click", startTutorial);
  document.getElementById("btn-help").addEventListener("click", showMoveTip);
  var moveTipClose = document.getElementById("btn-move-tip-close");
  if (moveTipClose) {
    moveTipClose.addEventListener("click", hideMoveTip);
  }

  function openGoalHelp() {
    var shell = document.getElementById("goal-help-modal");
    var list = document.getElementById("goal-help-list");
    if (!shell || !list) {
      return;
    }
    var gloss = Nexus.GOAL_GLOSSARY || {};
    list.innerHTML = ["spur", "stufe", "prozent", "unterziel", "sieg"]
      .map(function (key) {
        var item = gloss[key];
        if (!item) {
          return "";
        }
        return "<li><strong>" + item.title + "</strong>" + item.text + "</li>";
      })
      .join("");
    Nexus.openModal(shell);
  }

  document.addEventListener("click", function (event) {
    if (event.target.closest("#btn-goal-help-open")) {
      openGoalHelp();
    }
  });
  var goalHelpClose = document.getElementById("btn-goal-help-close");
  if (goalHelpClose) {
    goalHelpClose.addEventListener("click", function () {
      Nexus.closeModal(document.getElementById("goal-help-modal"));
    });
  }

  document.getElementById("btn-tutorial-next").addEventListener("click", nextTutorial);
  document.getElementById("btn-tutorial-back").addEventListener("click", prevTutorial);
  document.getElementById("btn-tutorial-exit").addEventListener("click", exitTutorial);
  document.getElementById("btn-tutorial-toc").addEventListener("click", toggleTutorialToc);
  document.getElementById("btn-tutorial-pick").addEventListener("click", toggleTutorialPick);
  document.getElementById("tutorial-toc-list").addEventListener("click", function (event) {
    var btn = event.target.closest("[data-tutorial-index]");
    if (!btn) {
      return;
    }
    var index = Number(btn.getAttribute("data-tutorial-index"));
    if (Number.isNaN(index)) {
      return;
    }
    jumpToTutorial(index);
  });

  applyAppearance();
  fillIcons();
  renderSetupScreen();
  setupMapControls();
  Nexus.openModal(document.getElementById("setup-screen"));

  function fillCityDev() {
    var next = state;
    var existing = {};
    (next.zones || []).forEach(function (zone) {
      existing[zone.q + "," + zone.r] = true;
    });
    var tileIds = Nexus.BUILD_TILE_IDS || [];
    var extra = (next.zones || []).slice();
    Nexus.boardSlots().forEach(function (slot, index) {
      if (existing[slot.key]) {
        return;
      }
      var tileId = tileIds[index % tileIds.length];
      var def = (Nexus.BUILD_TILES && Nexus.BUILD_TILES[tileId]) || {};
      var owner = next.players[index % next.players.length];
      extra.push({
        id: "zone-" + slot.q + "-" + slot.r,
        q: slot.q,
        r: slot.r,
        type: def.type || "park",
        variant: def.variant || null,
        tileId: tileId,
        ownerId: owner.id,
        upgradeLevel: index % 2,
        harvested: true,
        lastYield: null
      });
    });
    next = Object.assign({}, next, {
      zones: extra,
      screen: "game",
      turnPhase: "build",
      players: next.players.map(function (p) {
        var devices = Object.assign({}, p.devices || {});
        devices.thermo = "cloud";
        devices.camera = "cloud";
        devices.lock = "local";
        devices.hems = "cloud";
        devices.ledger = "cloud";
        devices.lab = "cloud";
        devices.charger = "cloud";
        devices.edge = "local";
        devices.facade = "local";
        return Object.assign({}, p, { devices: devices });
      })
    });
    commit(next, { skipAutoHarvest: true });
  }

  if (/\bqa=1\b/.test(location.search || "")) {
    Nexus.__qa = {
      getState: function () {
        return state;
      },
      getUi: function () {
        return ui;
      },
      commit: commit,
      fillCity: fillCityDev
    };
  }
  if (Nexus.UIOverhaul) {
    Nexus.UIOverhaul.install({
      commit: commit,
      getState: function () {
        return state;
      },
      getUi: function () {
        return ui;
      },
      refreshGfx: refreshGfx,
      fillCity: fillCityDev
    });
  }
  if (Nexus.UI && Nexus.UI.PracticeTour && Nexus.UI.PracticeTour.mount) {
    Nexus.UI.PracticeTour.mount({
      commit: commit,
      getState: function () {
        return state;
      },
      getUi: function () {
        return ui;
      }
    });
  }

  document.addEventListener(
    "pointerdown",
    function () {
      notePlayerActivity();
    },
    true
  );
  document.addEventListener(
    "keydown",
    function () {
      notePlayerActivity();
    },
    true
  );
  notePlayerActivity();
})();
