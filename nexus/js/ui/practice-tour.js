window.Nexus = window.Nexus || {};
window.Nexus.UI = window.Nexus.UI || {};

/* Optionale Spotlight-Tour der Oberfläche. Keine Regeln — nur DOM. */
(function (Nexus) {
  var resizeBound = false;
  var lastPaintKey = "";

  function elVisible(node) {
    var cur = node;
    while (cur && cur !== document.documentElement) {
      if (cur.nodeType === 1 && cur.hasAttribute("hidden")) {
        return false;
      }
      if (cur.nodeType === 1) {
        var style = window.getComputedStyle(cur);
        if (style.display === "none" || style.visibility === "hidden") {
          return false;
        }
      }
      cur = cur.parentElement;
    }
    var rect = node.getBoundingClientRect();
    return rect.width > 2 && rect.height > 2;
  }

  function resolveTarget(step) {
    if (!step) {
      return null;
    }
    var selectors = [];
    if (step.target) {
      selectors.push(step.target);
    }
    if (step.fallback) {
      selectors.push(step.fallback);
    }
    selectors.push("#app");
    var i;
    var fallback = null;
    for (i = 0; i < selectors.length; i++) {
      var node = document.querySelector(selectors[i]);
      if (!node) {
        continue;
      }
      if (!fallback) {
        fallback = node;
      }
      if (elVisible(node)) {
        return node;
      }
    }
    return fallback;
  }

  function liveLabel(selector, attr) {
    var node = document.querySelector(selector);
    if (!node) {
      return "";
    }
    if (attr === "title") {
      return (node.getAttribute("title") || "").trim();
    }
    if (attr === "data") {
      return (node.getAttribute("data-tour-label") || "").trim();
    }
    return (node.textContent || "").replace(/\s+/g, " ").trim();
  }

  function metricInfo(state) {
    var player = Nexus.currentPlayer ? Nexus.currentPlayer(state) : null;
    var key = null;
    if (Nexus.Goals && Nexus.Goals.metricOf && player) {
      key = Nexus.Goals.metricOf(player);
    } else if (player && Nexus.ROLES_BY_ID && Nexus.ROLES_BY_ID[player.roleId]) {
      key = Nexus.ROLES_BY_ID[player.roleId].pointKey;
    }
    var pt = key && Nexus.ROLE_POINT_TYPES ? Nexus.ROLE_POINT_TYPES[key] : null;
    return {
      key: key || "eco",
      label: (pt && pt.label) || "Punkte",
      color: (pt && pt.color) || "#2f9a62"
    };
  }

  function tabLabel(id, fallback) {
    var tabs = Nexus.BUILD_TABS || [];
    var i;
    for (i = 0; i < tabs.length; i++) {
      if (tabs[i].id === id) {
        return tabs[i].label || fallback;
      }
    }
    return fallback;
  }

  function buildTokens(state) {
    var metric = metricInfo(state);
    var resEnergy =
      liveLabel('.wallet-item[data-res="energy"]', "title") ||
      liveLabel('.wallet-item.chip-energy', "title") ||
      "Energie";
    var resMoney =
      liveLabel('.wallet-item[data-res="money"]', "title") ||
      liveLabel('.wallet-item.chip-money', "title") ||
      "Geld";
    var resBandwidth =
      liveLabel('.wallet-item[data-res="bandwidth"]', "title") ||
      liveLabel('.wallet-item.chip-bandwidth', "title") ||
      "Daten";
    return {
      metricLabel: metric.label,
      metricKey: metric.key,
      metricColor: metric.color,
      metricSwatch: "●",
      resEnergy: resEnergy,
      resMoney: resMoney,
      resBandwidth: resBandwidth,
      dockGoals: liveLabel("#btn-dock-goals") || "Ziele",
      dockDevices: liveLabel("#btn-devices") || "Geräte",
      dockMarket: liveLabel("#btn-trade") || "Markt",
      tabEnergy: tabLabel("energy", "Strom"),
      tabCommerce: tabLabel("commerce", "Geld"),
      tabData: tabLabel("data", "Daten"),
      tabMisc: tabLabel("misc", "Sonstiges"),
      endTurnLabel: liveLabel("#btn-end-round") || "Zug beenden",
      boardViewLabel: liveLabel("#board-view-label") || "Brett"
    };
  }

  function fillTokens(text, tokens) {
    if (!text) {
      return "";
    }
    return String(text).replace(/\{\{(\w+)\}\}/g, function (_, key) {
      return tokens[key] != null ? String(tokens[key]) : "";
    });
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatBody(lines, tokens) {
    var html = "";
    (lines || []).forEach(function (line) {
      var filled = fillTokens(line, tokens);
      var withBold = escapeHtml(filled).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
      html += "<p>" + withBold + "</p>";
    });
    return html;
  }

  function padRect(rect, pad) {
    var top = Math.max(4, rect.top - pad);
    var left = Math.max(4, rect.left - pad);
    var right = Math.min(window.innerWidth - 4, rect.right + pad);
    var bottom = Math.min(window.innerHeight - 4, rect.bottom + pad);
    return {
      top: top,
      left: left,
      right: right,
      bottom: bottom,
      width: Math.max(12, right - left),
      height: Math.max(12, bottom - top)
    };
  }

  function anchorPoint(anchor, hole, cardRect) {
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var map = {
      "dim-tl": { x: 24, y: 88 },
      "dim-tr": { x: vw - 24, y: 88 },
      "dim-bl": { x: 24, y: vh - 120 },
      "dim-br": { x: vw - 24, y: vh - 120 },
      target: hole
        ? { x: hole.left + hole.width / 2, y: hole.top + hole.height / 2 }
        : { x: vw / 2, y: vh / 2 },
      card: cardRect
        ? { x: cardRect.left + cardRect.width / 2, y: cardRect.top + cardRect.height / 2 }
        : { x: 120, y: 120 }
    };
    return map[anchor] || map["dim-br"];
  }

  function paintMask(mask, hole) {
    if (!mask) {
      return;
    }
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    if (!hole) {
      mask.innerHTML =
        '<rect x="0" y="0" width="' + vw + '" height="' + vh + '" fill="rgba(12,16,20,0.62)"></rect>';
      return;
    }
    mask.innerHTML =
      '<path fill-rule="evenodd" fill="rgba(12,16,20,0.62)" d="' +
      "M0,0H" +
      vw +
      "V" +
      vh +
      "H0Z" +
      "M" +
      hole.left +
      "," +
      hole.top +
      "H" +
      hole.right +
      "V" +
      hole.bottom +
      "H" +
      hole.left +
      'Z"></path>';
  }

  function paintCanvas(svg, step, tokens, hole, cardRect) {
    if (!svg) {
      return;
    }
    var parts = [];
    var items = (step && step.canvas) || [];
    items.forEach(function (item, index) {
      var delay = 0.08 * index;
      if (item.kind === "arrow") {
        var from = anchorPoint(item.from || "card", hole, cardRect);
        var to = anchorPoint(item.to || "target", hole, cardRect);
        var mx = (from.x + to.x) / 2;
        var my = Math.min(from.y, to.y) - 40;
        parts.push(
          '<path class="practice-tour-arrow" style="animation-delay:' +
            delay +
            's" d="M' +
            from.x +
            "," +
            from.y +
            " Q" +
            mx +
            "," +
            my +
            " " +
            to.x +
            "," +
            to.y +
            '" fill="none" stroke="rgba(244,234,215,0.92)" stroke-width="2.5" marker-end="url(#pt-arrowhead)"></path>'
        );
        return;
      }
      if (item.kind === "chip" || item.kind === "callout") {
        var pos = anchorPoint(item.anchor || "dim-br", hole, cardRect);
        var label = escapeHtml(fillTokens(item.text || "", tokens));
        var tone = item.tone || "neutral";
        var fill =
          tone === "metric"
            ? tokens.metricColor || "#2f9a62"
            : tone === "ok"
              ? "#2f9a62"
              : tone === "warn"
                ? "#c47b2b"
                : "rgba(28,36,48,0.92)";
        var x = Math.max(12, Math.min(window.innerWidth - 200, pos.x - 90));
        var y = Math.max(12, Math.min(window.innerHeight - 48, pos.y - 18));
        parts.push(
          '<g class="practice-tour-chip" style="animation-delay:' +
            delay +
            's" transform="translate(' +
            x +
            "," +
            y +
            ')">' +
            '<rect rx="12" ry="12" width="180" height="36" fill="' +
            fill +
            '" opacity="0.95"></rect>' +
            '<text x="90" y="23" text-anchor="middle" fill="#f7f1e6" font-size="13" font-weight="700">' +
            label +
            "</text></g>"
        );
        return;
      }
      if (item.kind === "example") {
        var ex = anchorPoint(item.anchor || "dim-bl", hole, cardRect);
        var exX = Math.max(12, Math.min(window.innerWidth - 240, ex.x - (item.anchor === "dim-br" ? 220 : 10)));
        var exY = Math.max(12, Math.min(window.innerHeight - 110, ex.y - 40));
        parts.push(
          '<g class="practice-tour-example" style="animation-delay:' +
            delay +
            's" transform="translate(' +
            exX +
            "," +
            exY +
            ')">' +
            '<rect rx="14" ry="14" width="220" height="88" fill="rgba(247,241,230,0.96)" stroke="rgba(28,36,48,0.18)"></rect>' +
            '<text x="16" y="28" fill="#1c2430" font-size="14" font-weight="800">' +
            escapeHtml(fillTokens(item.title || "Beispiel", tokens)) +
            "</text>" +
            '<foreignObject x="14" y="36" width="192" height="44">' +
            '<div xmlns="http://www.w3.org/1999/xhtml" style="font:12px/1.35 system-ui,sans-serif;color:#31404f">' +
            escapeHtml(fillTokens(item.body || "", tokens)) +
            "</div></foreignObject></g>"
        );
      }
    });
    svg.innerHTML =
      '<defs><marker id="pt-arrowhead" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">' +
      '<path d="M0,0 L6,3 L0,6 Z" fill="rgba(244,234,215,0.95)"></path></marker></defs>' +
      parts.join("");
  }

  function placeCard(card, hole) {
    if (!card) {
      return null;
    }
    var margin = 14;
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var cw = card.offsetWidth || 320;
    var ch = card.offsetHeight || 220;
    function clamp(v, min, max) {
      return Math.max(min, Math.min(max, v));
    }
    var top = margin + 8;
    var left = margin;
    if (hole) {
      var options = [
        { top: hole.bottom + margin, left: clamp(hole.left, margin, vw - cw - margin) },
        { top: clamp(hole.top - ch - margin, margin, vh - ch - margin), left: clamp(hole.left, margin, vw - cw - margin) },
        { top: clamp(hole.top, margin, vh - ch - margin), left: clamp(hole.right + margin, margin, vw - cw - margin) },
        { top: clamp(vh - ch - margin, margin, vh - ch - margin), left: margin }
      ];
      var pick = options[0];
      var i;
      for (i = 0; i < options.length; i++) {
        var o = options[i];
        if (o.top >= margin && o.left >= margin && o.top + ch <= vh - 4 && o.left + cw <= vw - 4) {
          pick = o;
          break;
        }
      }
      top = pick.top;
      left = pick.left;
    }
    card.style.top = top + "px";
    card.style.left = left + "px";
    return card.getBoundingClientRect();
  }

  function ensureOpenDock(step, api) {
    if (!step || !step.openDock || !api) {
      return;
    }
    if (typeof api.applyDockTab === "function") {
      var ui = api.getUi ? api.getUi() : null;
      if (!ui || ui.dockTab !== step.openDock) {
        api.applyDockTab(step.openDock);
      }
      return;
    }
    if (api.getUi) {
      var ui2 = api.getUi();
      if (ui2) {
        ui2.dockTab = step.openDock;
      }
    }
  }

  function hideTour() {
    var root = document.getElementById("practice-tour");
    var offer = document.getElementById("practice-tour-offer");
    var card = document.getElementById("practice-tour-card");
    if (root) {
      root.hidden = true;
    }
    if (offer) {
      offer.hidden = true;
    }
    if (card) {
      card.hidden = true;
    }
    document.body.classList.remove("is-practice-tour");
    lastPaintKey = "";
  }

  function paintOffer(state) {
    var root = document.getElementById("practice-tour");
    var mask = document.getElementById("practice-tour-mask");
    var frame = document.getElementById("practice-tour-frame");
    var canvas = document.getElementById("practice-tour-canvas");
    var offer = document.getElementById("practice-tour-offer");
    var card = document.getElementById("practice-tour-card");
    if (!root || !offer) {
      return;
    }
    root.hidden = false;
    document.body.classList.add("is-practice-tour");
    if (card) {
      card.hidden = true;
    }
    if (frame) {
      frame.hidden = true;
    }
    if (canvas) {
      canvas.innerHTML = "";
    }
    offer.hidden = false;
    paintMask(mask, null);
    if (lastPaintKey !== "offer") {
      offer.classList.remove("is-enter");
      void offer.offsetWidth;
      offer.classList.add("is-enter");
      lastPaintKey = "offer";
    }
  }

  function paint(state, api) {
    var root = document.getElementById("practice-tour");
    var mask = document.getElementById("practice-tour-mask");
    var frame = document.getElementById("practice-tour-frame");
    var canvas = document.getElementById("practice-tour-canvas");
    var card = document.getElementById("practice-tour-card");
    var offer = document.getElementById("practice-tour-offer");
    if (!root || !card) {
      return;
    }
    var tour = state && state.practiceTour;
    if (!tour || (!tour.active && !tour.offer)) {
      hideTour();
      return;
    }
    if (tour.offer && !tour.active) {
      paintOffer(state);
      return;
    }
    if (offer) {
      offer.hidden = true;
    }
    var steps = Nexus.PRACTICE_TOUR_STEPS || [];
    var index = Math.max(0, Math.min(steps.length - 1, tour.stepIndex || 0));
    var step = steps[index];
    if (!step) {
      hideTour();
      return;
    }

    ensureOpenDock(step, api);
    var tokens = buildTokens(state);
    var target = resolveTarget(step);
    var hole = null;
    if (target) {
      hole = padRect(target.getBoundingClientRect(), 10);
    }

    root.hidden = false;
    card.hidden = false;
    document.body.classList.add("is-practice-tour");

    var title = fillTokens(step.title || "", tokens);
    var bodyHtml = formatBody(step.body || [], tokens);
    if (step.tips && step.tips.length) {
      bodyHtml += '<ul class="practice-tour-tips">';
      step.tips.forEach(function (tip) {
        bodyHtml += "<li>" + escapeHtml(fillTokens(tip, tokens)).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>") + "</li>";
      });
      bodyHtml += "</ul>";
    }

    document.getElementById("practice-tour-kicker").textContent =
      "Tour · " + (index + 1) + " / " + steps.length;
    document.getElementById("practice-tour-title").textContent = title;
    document.getElementById("practice-tour-body").innerHTML = bodyHtml;

    var swatch = document.getElementById("practice-tour-swatch");
    if (swatch) {
      swatch.style.background = tokens.metricColor;
      swatch.hidden = step.id !== "goal";
    }

    var back = document.getElementById("btn-practice-tour-back");
    var next = document.getElementById("btn-practice-tour-next");
    if (back) {
      back.disabled = index <= 0;
    }
    if (next) {
      next.textContent = index >= steps.length - 1 ? "Fertig" : "Weiter";
    }

    paintMask(mask, hole);
    if (frame) {
      if (hole) {
        frame.hidden = false;
        frame.style.top = hole.top + "px";
        frame.style.left = hole.left + "px";
        frame.style.width = hole.width + "px";
        frame.style.height = hole.height + "px";
        frame.style.setProperty("--pt-accent", tokens.metricColor || "#2f9a62");
      } else {
        frame.hidden = true;
      }
    }

    var cardRect = placeCard(card, hole);
    paintCanvas(canvas, step, tokens, hole, cardRect);

    var key = index + ":" + (hole ? hole.left + "," + hole.top : "x");
    if (key !== lastPaintKey) {
      card.classList.remove("is-enter");
      void card.offsetWidth;
      card.classList.add("is-enter");
      if (frame && !frame.hidden) {
        frame.classList.remove("is-pulse");
        void frame.offsetWidth;
        frame.classList.add("is-pulse");
      }
      lastPaintKey = key;
    }
  }

  function bindResize(api) {
    if (resizeBound) {
      return;
    }
    resizeBound = true;
    window.addEventListener("resize", function () {
      var state = api && api.getState ? api.getState() : null;
      if (state && state.practiceTour && (state.practiceTour.active || state.practiceTour.offer)) {
        paint(state, api);
      }
    });
  }

  function mount(api) {
    bindResize(api);
    var next = document.getElementById("btn-practice-tour-next");
    var back = document.getElementById("btn-practice-tour-back");
    var skip = document.getElementById("btn-practice-tour-skip");
    var accept = document.getElementById("btn-practice-tour-accept");
    var decline = document.getElementById("btn-practice-tour-decline");
    if (accept && !accept._ptBound) {
      accept._ptBound = true;
      accept.addEventListener("click", function () {
        var state = api.getState();
        if (!state || !Nexus.startPracticeTour) {
          return;
        }
        api.commit(Nexus.startPracticeTour(state), { skipAutoHarvest: true });
      });
    }
    if (decline && !decline._ptBound) {
      decline._ptBound = true;
      decline.addEventListener("click", function () {
        var state = api.getState();
        if (!state || !Nexus.declinePracticeTour) {
          return;
        }
        api.commit(Nexus.declinePracticeTour(state));
      });
    }
    if (next && !next._ptBound) {
      next._ptBound = true;
      next.addEventListener("click", function () {
        var state = api.getState();
        if (!state || !Nexus.advancePracticeTour) {
          return;
        }
        var nextState = Nexus.advancePracticeTour(state);
        var still =
          nextState.practiceTour &&
          (nextState.practiceTour.active || nextState.practiceTour.offer);
        api.commit(nextState, still ? { skipAutoHarvest: true } : undefined);
      });
    }
    if (back && !back._ptBound) {
      back._ptBound = true;
      back.addEventListener("click", function () {
        var state = api.getState();
        if (!state || !Nexus.retreatPracticeTour) {
          return;
        }
        api.commit(Nexus.retreatPracticeTour(state), { skipAutoHarvest: true });
      });
    }
    if (skip && !skip._ptBound) {
      skip._ptBound = true;
      skip.addEventListener("click", function () {
        var state = api.getState();
        if (!state || !Nexus.skipPracticeTour) {
          return;
        }
        api.commit(Nexus.skipPracticeTour(state));
      });
    }
  }

  Nexus.UI.PracticeTour = {
    mount: mount,
    paint: paint,
    hide: hideTour
  };
})(window.Nexus);
