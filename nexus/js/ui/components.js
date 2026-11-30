window.Nexus = window.Nexus || {};

/* Wiederverwendbare UI-Bausteine. Keine Regeln. */
(function (Nexus) {
  var UI = (Nexus.UI = Nexus.UI || {});

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function resourceIcon(key) {
    if (key === "sp") {
      return '<span class="nx-res-chip is-sp" aria-hidden="true">SP</span>';
    }
    var icons = Nexus.RESOURCE_ICONS || {};
    var svg = icons[key] || "";
    return (
      '<span class="nx-res-chip is-' +
      escapeHtml(key) +
      '">' +
      svg +
      "</span>"
    );
  }

  function resourceChip(key, amount) {
    if (key === "sp") {
      return (
        '<span class="nx-res-chip is-sp">' +
        '<span aria-hidden="true">SP</span><b>' +
        escapeHtml(amount) +
        "</b></span>"
      );
    }
    var icons = Nexus.RESOURCE_ICONS || {};
    return (
      '<span class="nx-res-chip is-' +
      escapeHtml(key) +
      '">' +
      (icons[key] || "") +
      "<b>" +
      escapeHtml(amount) +
      "</b></span>"
    );
  }

  function stallSideChips(side) {
    if (!side) {
      return "";
    }
    if (side.kind === "sp") {
      return resourceChip("sp", side.amount || 1);
    }
    return resourceChip(side.resource || "money", side.amount || 0);
  }

  function kindLabel(kind) {
    var labels =
      Nexus.STADT_AKTE_KIND_LABELS || {
        briefing: "Erlass",
        mandate: "Auftrag",
        pressure: "Skandal"
      };
    return labels[kind] || kind || "Akte";
  }

  function categoryLabel(category) {
    var labels = Nexus.INNOVATION_CATEGORY_LABELS || {};
    return labels[category] || "";
  }

  function pushBit(bits, key, amount) {
    if (!amount) {
      return;
    }
    bits.push({ key: key, amount: amount });
  }

  function effectBits(card) {
    var bits = [];
    if (!card) {
      return bits;
    }
    if (card.kind === "pressure" && card.pressure) {
      Object.keys(card.pressure.pay || {}).forEach(function (key) {
        pushBit(bits, key, -(card.pressure.pay[key] || 0));
      });
      /* Alternative als ein Chip — kein zweites Karma +/− nebeneinander (wirkte wie Bug). */
      if (card.pressure.orKarma) {
        bits.push({ key: "karmaOr", amount: -card.pressure.orKarma });
      }
      if (card.pressure.orRisk) {
        pushBit(bits, "risk", card.pressure.orRisk);
      }
      return bits;
    }
    if (card.kind === "mandate" && card.mandate && card.mandate.reward) {
      Object.keys(card.mandate.reward).forEach(function (key) {
        pushBit(bits, key, card.mandate.reward[key]);
      });
      return bits;
    }
    var effects = card.effects || {};
    Object.keys(effects).forEach(function (key) {
      pushBit(bits, key, effects[key]);
    });
    return bits;
  }

  var SCORE_BIT_KEYS = {
    eco: 1,
    trust: 1,
    finance: 1,
    innovation: 1,
    image: 1,
    comfort: 1,
    environment: 1,
    security: 1,
    ownSp: 1,
    giftSp: 1
  };

  function fxChip(classes, inner) {
    return '<span class="nx-res-chip ' + classes + '">' + inner + "</span>";
  }

  function fxAmountLabel(amount) {
    if (amount > 0) {
      return "+" + amount;
    }
    return String(amount);
  }

  function fxRow(bits) {
    var icons = Nexus.RESOURCE_ICONS || {};
    return (bits || [])
      .map(function (bit) {
        var key = bit.key;
        var amount = bit.amount;
        var dir = amount < 0 ? "is-down" : amount > 0 ? "is-up" : "";
        var label = fxAmountLabel(amount);
        if (key === "energy" || key === "money" || key === "bandwidth") {
          return fxChip(
            "is-" + key + (dir ? " " + dir : ""),
            (icons[key] || "") + "<b>" + escapeHtml(label) + "</b>"
          );
        }
        if (key === "karma") {
          return fxChip("is-karma" + (dir ? " " + dir : ""), "<b>" + escapeHtml(label) + "</b><span>K</span>");
        }
        if (key === "karmaOr") {
          return fxChip(
            "is-karma is-down is-or",
            "<span>oder</span><b>" + escapeHtml(label) + "</b><span>K</span>"
          );
        }
        if (key === "giftSp") {
          return fxChip(
            "is-sp is-up",
            "<b>+" +
              escapeHtml(String(Math.abs(amount))) +
              "</b><span>SP schenken</span>"
          );
        }
        if (SCORE_BIT_KEYS[key]) {
          return fxChip("is-sp" + (dir ? " " + dir : ""), "<b>" + escapeHtml(label) + "</b><span>SP</span>");
        }
        if (key === "freeZoneClaim") {
          return fxChip("is-up", "<b>+" + escapeHtml(amount) + "</b><span>Feld</span>");
        }
        if (key === "risk") {
          return fxChip("is-risk" + (dir ? " " + dir : ""), "<b>" + escapeHtml(label) + "</b><span>R</span>");
        }
        return fxChip(dir, "<b>" + escapeHtml(label) + "</b><span>" + escapeHtml(key) + "</span>");
      })
      .join("");
  }

  function cardShellHtml(card, options) {
    options = options || {};
    var kind = options.kind || card.kind || "briefing";
    var variant = options.variant || kind;
    var title = options.title || card.name || card.title || "Karte";
    var text = options.text != null ? options.text : card.text || "";
    var bits = options.fx != null ? options.fx : effectBits(card);
    var dimmed = options.dimmed ? " is-dimmed" : "";
    var phone = options.phone ? " is-phone" : "";
    var extraClass = options.className ? " " + options.className : "";
    return (
      '<article class="nx-card is-' +
      escapeHtml(variant) +
      dimmed +
      phone +
      extraClass +
      '" data-kind="' +
      escapeHtml(kind) +
      '">' +
      '<span class="nx-card-corner" aria-hidden="true"></span>' +
      '<span class="nx-card-kind"><span class="nx-card-kind-icon is-' +
      escapeHtml(kind === "event" ? "event" : kind) +
      '"></span>' +
      escapeHtml(options.kindLabel || kindLabel(kind)) +
      "</span>" +
      '<h3 class="nx-card-title">' +
      escapeHtml(title) +
      "</h3>" +
      (text ? '<p class="nx-card-text">' + escapeHtml(text) + "</p>" : "") +
      (bits && bits.length ? '<div class="nx-card-fx">' + fxRow(bits) + "</div>" : "") +
      (options.bodyHtml || "") +
      "</article>"
    );
  }

  /**
   * Ressourcen-Auswahl mit Plus/Minus.
   * selections: { energy?: number, money?: number, bandwidth?: number }
   * opts: { maxKeys, owned, minAmount, onChange }
   */
  function mountResourcePicker(host, selections, opts) {
    opts = opts || {};
    var maxKeys = opts.maxKeys != null ? opts.maxKeys : 3;
    var owned = opts.owned || null;
    var minAmount = opts.minAmount != null ? opts.minAmount : 1;
    var keys = Nexus.RESOURCE_KEYS || ["energy", "money", "bandwidth"];
    var state = Object.assign({}, selections || {});

    function selectedCount() {
      return keys.filter(function (k) {
        return state[k] > 0;
      }).length;
    }

    function paint() {
      host.innerHTML = "";
      host.className = "nx-res-picker";
      keys.forEach(function (key) {
        var on = state[key] > 0;
        var maxAmt =
          owned && owned[key] != null ? Math.max(minAmount, owned[key]) : opts.maxAmount || 20;
        var row = document.createElement("div");
        row.className = "nx-res-picker-row";
        var toggle = document.createElement("button");
        toggle.type = "button";
        toggle.className = "nx-res-picker-toggle" + (on ? " is-on" : "");
        var label =
          (Nexus.RESOURCE_SHORT && Nexus.RESOURCE_SHORT[key]) ||
          (Nexus.RESOURCE_LABELS && Nexus.RESOURCE_LABELS[key]) ||
          key;
        toggle.innerHTML =
          (Nexus.RESOURCE_ICONS && Nexus.RESOURCE_ICONS[key] ? Nexus.RESOURCE_ICONS[key] : "") +
          "<span>" +
          escapeHtml(label) +
          "</span>";
        if (!on && selectedCount() >= maxKeys) {
          toggle.disabled = true;
        }
        toggle.addEventListener("click", function () {
          if (on) {
            delete state[key];
          } else if (selectedCount() < maxKeys) {
            state[key] = minAmount;
          }
          paint();
          if (opts.onChange) {
            opts.onChange(Object.assign({}, state));
          }
        });
        row.appendChild(toggle);
        /* Stepper-Spalte immer reservieren — sonst springt die Zeilenbreite. */
        var step = document.createElement("div");
        step.className = "nx-stepper" + (on ? "" : " is-idle");
        step.setAttribute("aria-hidden", on ? "false" : "true");
        var minus = document.createElement("button");
        minus.type = "button";
        minus.setAttribute("aria-label", "Weniger");
        minus.textContent = "−";
        minus.tabIndex = on ? 0 : -1;
        minus.disabled = !on || state[key] <= minAmount;
        minus.addEventListener("click", function () {
          if (!on) {
            return;
          }
          state[key] = Math.max(minAmount, (state[key] || minAmount) - 1);
          paint();
          if (opts.onChange) {
            opts.onChange(Object.assign({}, state));
          }
        });
        var val = document.createElement("strong");
        val.textContent = on ? String(state[key]) : "·";
        var plus = document.createElement("button");
        plus.type = "button";
        plus.setAttribute("aria-label", "Mehr");
        plus.textContent = "+";
        plus.tabIndex = on ? 0 : -1;
        plus.disabled = !on || state[key] >= maxAmt;
        plus.addEventListener("click", function () {
          if (!on) {
            return;
          }
          state[key] = Math.min(maxAmt, (state[key] || minAmount) + 1);
          paint();
          if (opts.onChange) {
            opts.onChange(Object.assign({}, state));
          }
        });
        step.appendChild(minus);
        step.appendChild(val);
        step.appendChild(plus);
        row.appendChild(step);
        host.appendChild(row);
      });
    }

    paint();
    return {
      get: function () {
        return Object.assign({}, state);
      },
      set: function (next) {
        state = Object.assign({}, next || {});
        paint();
      }
    };
  }

  function selectionsToSides(selections) {
    return Object.keys(selections || {})
      .filter(function (k) {
        return selections[k] > 0;
      })
      .map(function (k) {
        return { kind: "resource", resource: k, amount: selections[k] };
      });
  }

  /* Stall-Angebot: aktuell ein Give + ein Want (State-Modell). UI wählt bis 3, nimmt erste gewählte als Seite. */
  function primarySideFromSelections(selections) {
    var sides = selectionsToSides(selections);
    if (!sides.length) {
      return null;
    }
    if (sides.length === 1) {
      return sides[0];
    }
    /* Mehrere Ressourcen → erste; State akzeptiert eine Seite. Summe als eine Ressource nicht möglich. */
    return sides[0];
  }

  UI.escapeHtml = escapeHtml;
  UI.resourceIcon = resourceIcon;
  UI.resourceChip = resourceChip;
  UI.stallSideChips = stallSideChips;
  UI.kindLabel = kindLabel;
  UI.categoryLabel = categoryLabel;
  UI.effectBits = effectBits;
  UI.fxRow = fxRow;
  UI.cardShellHtml = cardShellHtml;
  UI.mountResourcePicker = mountResourcePicker;
  UI.selectionsToSides = selectionsToSides;
  UI.primarySideFromSelections = primarySideFromSelections;
})(window.Nexus);
