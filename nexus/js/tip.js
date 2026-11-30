window.Nexus = window.Nexus || {};

/* Zug-Tipp: bewertet sinnvolle Züge (Ziele, Felder, Ressourcen). Kein DOM. */
(function (Nexus) {
  var RES = ["energy", "money", "bandwidth"];
  var RES_LABEL = { energy: "Energie", money: "Geld", bandwidth: "Daten" };
  var METRIC_LABEL = {
    eco: "Öko",
    trust: "Verlässlichkeit",
    finance: "Finanz",
    innovation: "Innovation",
    image: "Sozial",
    comfort: "Komfort"
  };

  function currentPlayer(state) {
    return Nexus.currentPlayer ? Nexus.currentPlayer(state) : null;
  }

  function metricOf(player) {
    return Nexus.Goals && Nexus.Goals.metricOf ? Nexus.Goals.metricOf(player) : null;
  }

  function expectedMap(state) {
    return Nexus.expectedByResource ? Nexus.expectedByResource(state) : { energy: 0, money: 0, bandwidth: 0 };
  }

  function lowestResource(expected) {
    var low = RES[0];
    RES.forEach(function (key) {
      if ((expected[key] || 0) < (expected[low] || 0)) {
        low = key;
      }
    });
    return low;
  }

  function tileDef(tileId) {
    return (Nexus.BUILD_TILES && Nexus.BUILD_TILES[tileId]) || null;
  }

  /* Anzeige-Namen wie in HUD / Menüs — keine internen IDs. */
  function tileDisplayName(tile) {
    if (!tile) {
      return "Feld";
    }
    return tile.shortLabel || tile.label || tile.id || "Feld";
  }

  function deviceDisplayName(device) {
    if (!device) {
      return "Gerät";
    }
    return device.name || device.shortName || device.id || "Gerät";
  }

  function cardDisplayName(card, fallback) {
    if (card && card.name) {
      return card.name;
    }
    return fallback || "Akte";
  }

  function zoneDisplayName(zone) {
    if (!zone) {
      return "Feld";
    }
    if (zone.isHome || zone.type === "home") {
      return "Startfeld";
    }
    var tileId =
      zone.tileId || (Nexus.tileIdFromZone ? Nexus.tileIdFromZone(zone) : null);
    var tile = tileId ? tileDef(tileId) : null;
    if (tile) {
      return tileDisplayName(tile);
    }
    var typeDef = Nexus.ZONE_TYPES && Nexus.ZONE_TYPES[zone.type];
    return (typeDef && (typeDef.shortLabel || typeDef.label)) || zone.type || "Feld";
  }

  function allTiles() {
    var tiles = Nexus.BUILD_TILES || {};
    return Object.keys(tiles).map(function (id) {
      return tiles[id];
    });
  }

  function pushCand(list, cand) {
    if (!cand || cand.score == null) {
      return;
    }
    list.push(cand);
  }

  function scoreBuild(state, player, metric, expected, lowRes, q, r, tile) {
    if (!tile || !Nexus.getExpandOffer) {
      return null;
    }
    var offer = Nexus.getExpandOffer(state, q, r, tile.type, tile.variant, tile.id);
    if (!offer || !offer.allowed) {
      return null;
    }
    var score = 0;
    var reasons = [];
    var own =
      metric && Nexus.tileMatchesMetric && Nexus.tileMatchesMetric(tile.id, metric);
    var pts =
      own && Nexus.Goals && Nexus.Goals.previewBuildPoints
        ? Nexus.Goals.previewBuildPoints(state, player, tile.id, {
            q: q,
            r: r,
            ownerId: player.id
          }) || 0
        : 0;

    if (pts > 0) {
      score += pts * 120;
      reasons.push("+" + pts + " Siegpunkt" + (pts > 1 ? "e" : "") + " für dein Ziel");
    }
    if (own) {
      score += 48;
      reasons.push("passt zu " + (METRIC_LABEL[metric] || metric));
    }

    if (tile.primary === lowRes) {
      score += 22 + Math.min(8, tile.primaryBase || 1) * 4;
      reasons.push("stärkt knappe " + (RES_LABEL[lowRes] || lowRes));
    } else if (tile.primary && (expected[tile.primary] || 0) <= (expected[lowRes] || 0) + 1) {
      score += 10;
    }

    if (tile.secondary === lowRes) {
      score += 8;
    }

    if (tile.karmaOnBuild) {
      score += tile.karmaOnBuild * 14;
      if (tile.karmaOnBuild > 0 && (player.karma || 0) < 4) {
        score += 12;
        reasons.push("Karma +");
      }
    }

    var cost = offer.cost || {};
    var heavy = 0;
    RES.forEach(function (key) {
      heavy += cost[key] || 0;
    });
    score -= Math.min(18, heavy * 2);

    if (!reasons.length) {
      reasons.push(tileDisplayName(tile) + " bauen");
    }

    return {
      kind: "build",
      score: score,
      title: "Bau: " + tileDisplayName(tile),
      body: reasons.slice(0, 3).join(" · "),
      focus: { q: q, r: r },
      payload: {
        q: q,
        r: r,
        type: tile.type,
        variant: tile.variant,
        tileId: tile.id
      }
    };
  }

  function collectBuilds(state, player, metric, expected, lowRes, out) {
    if (!Nexus.boardSlots || !Nexus.canAffordExpandSlot) {
      return;
    }
    var slots = [];
    Nexus.boardSlots().forEach(function (slot) {
      if (Nexus.canAffordExpandSlot(state, slot.q, slot.r)) {
        slots.push(slot);
      }
    });
    if (!slots.length) {
      return;
    }
    /* Begrenzen: zuerst Metrik-Tiles, dann Primär-Ressource, dann Rest. */
    var tiles = allTiles();
    var preferred = tiles.filter(function (tile) {
      return metric && Nexus.tileMatchesMetric && Nexus.tileMatchesMetric(tile.id, metric);
    });
    var economy = tiles.filter(function (tile) {
      return tile.primary === lowRes && preferred.indexOf(tile) < 0;
    });
    var pool = preferred.concat(economy);
    if (pool.length < 6) {
      tiles.forEach(function (tile) {
        if (pool.indexOf(tile) < 0) {
          pool.push(tile);
        }
      });
    }
    pool = pool.slice(0, 14);
    var slotCap = Math.min(slots.length, 10);
    var si;
    for (si = 0; si < slotCap; si++) {
      var slot = slots[si];
      var ti;
      for (ti = 0; ti < pool.length; ti++) {
        pushCand(out, scoreBuild(state, player, metric, expected, lowRes, slot.q, slot.r, pool[ti]));
      }
    }
  }

  function collectUpgrades(state, player, metric, out) {
    if (!Nexus.describeZoneUpgrade || !player) {
      return;
    }
    (state.zones || []).forEach(function (zone) {
      if (!zone || zone.ownerId !== player.id || zone.isHome) {
        return;
      }
      var preview = Nexus.describeZoneUpgrade(state, zone.id);
      if (!preview || !preview.allowed) {
        return;
      }
      var tileId =
        zone.tileId ||
        (Nexus.tileIdFromZone ? Nexus.tileIdFromZone(zone) : null) ||
        zone.type;
      var score = 18;
      var reasons = ["Feld ausbauen"];
      var pts = 0;
      if (
        metric &&
        tileId &&
        Nexus.tileMatchesMetric &&
        Nexus.tileMatchesMetric(tileId, metric) &&
        Nexus.Goals &&
        Nexus.Goals.ensureProgress
      ) {
        var progress = Nexus.Goals.ensureProgress(player);
        if ((progress.upgradeMetric || 0) + 1 >= 3) {
          pts += 1;
        }
        if ((progress.sameType[tileId] || 0) + 1 >= 3) {
          pts += 1;
        }
        score += 36;
        reasons.push("passt zu deinem Ziel");
      }
      if (pts > 0) {
        score += pts * 110;
        reasons.unshift("+" + pts + " Siegpunkt" + (pts > 1 ? "e" : ""));
      }
      pushCand(out, {
        kind: "upgrade",
        score: score,
        title: "Ausbau: " + zoneDisplayName(zone),
        body: reasons.slice(0, 3).join(" · "),
        focus: { q: zone.q, r: zone.r },
        payload: { zoneId: zone.id }
      });
    });
  }

  function collectOpenCards(state, player, expected, lowRes, out) {
    if (!Nexus.Projects || player.tookOpenCardThisTurn) {
      return;
    }
    var market = state.projectMarket || [];
    market.forEach(function (card, index) {
      var offer = Nexus.Projects.offer(state, index);
      if (!offer || !offer.allowed) {
        return;
      }
      var kind = card.kind || "briefing";
      var score = kind === "briefing" ? 28 : kind === "mandate" ? 34 : 22;
      var reasons = [];
      if (kind === "briefing" && card.effects) {
        RES.forEach(function (key) {
          var amt = card.effects[key] || 0;
          if (amt > 0) {
            score += amt * (key === lowRes ? 16 : 8);
            reasons.push("+" + amt + " " + (RES_LABEL[key] || key));
          }
          if (amt < 0) {
            score += amt * 4;
          }
        });
        if (card.effects.karma) {
          score += card.effects.karma * 12;
          reasons.push("Karma " + (card.effects.karma > 0 ? "+" : "") + card.effects.karma);
        }
      }
      if (kind === "mandate") {
        reasons.push("Auftrag auf die Hand");
        score += 8;
      }
      if (kind === "pressure") {
        reasons.push("Skandal für später");
      }
      if (!reasons.length) {
        reasons.push(card.text || "Offene Karte nehmen");
      }
      pushCand(out, {
        kind: "open-card",
        score: score,
        title: "Offene Karte: " + cardDisplayName(card, "Akte"),
        body: reasons.slice(0, 3).join(" · "),
        focus: null,
        payload: { index: index }
      });
    });
  }

  function collectHand(state, player, lowRes, out) {
    var hand = player.handCards || [];
    hand.forEach(function (card, index) {
      var kind = card.kind || "briefing";
      if (kind === "pressure") {
        pushCand(out, {
          kind: "hand-pressure",
          score: 26,
          title: "Skandal spielen: " + cardDisplayName(card, "Akte"),
          body: "Ziel wählen — Antwort nach deren Produktion",
          focus: null,
          payload: { index: index }
        });
        return;
      }
      if (kind === "mandate") {
        pushCand(out, {
          kind: "hand-mandate",
          score: 24,
          title: "Auftrag annehmen: " + cardDisplayName(card, "Akte"),
          body: card.text || "Bauziel aktivieren",
          focus: null,
          payload: { index: index }
        });
        return;
      }
      var score = 20;
      var reasons = [];
      var effects = card.effects || {};
      RES.forEach(function (key) {
        var amt = effects[key] || 0;
        if (amt > 0) {
          score += amt * (key === lowRes ? 14 : 7);
          reasons.push("+" + amt + " " + (RES_LABEL[key] || key));
        }
      });
      if (effects.karma) {
        score += effects.karma * 12;
      }
      if (effects.freeZoneClaim) {
        score += 40;
        reasons.push("Freifeld");
      }
      if (effects.giftSp) {
        score += 18;
        reasons.push("SP schenken");
      }
      pushCand(out, {
        kind: "hand-briefing",
        score: score,
        title: "Handkarte: " + cardDisplayName(card, "Erlass"),
        body: reasons.slice(0, 3).join(" · ") || card.text || "Erlass ausspielen",
        focus: null,
        payload: { index: index }
      });
    });
  }

  function collectDevices(state, player, metric, out) {
    if (!Nexus.DEVICES || !player || !player.devices) {
      return;
    }
    var home = null;
    (state.zones || []).forEach(function (zone) {
      if (zone && zone.ownerId === player.id && zone.isHome) {
        home = zone;
      }
    });
    Nexus.DEVICES.forEach(function (device) {
      if (player.devices[device.id]) {
        return;
      }
      var matches =
        metric &&
        device.metrics &&
        device.metrics.indexOf(metric) >= 0;
      if (!matches) {
        return;
      }
      var unlocked = Nexus.isDevicePathUnlocked
        ? Nexus.isDevicePathUnlocked(player, device.id)
        : true;
      var body =
        "passt zu " + (METRIC_LABEL[metric] || metric) + " — Geräte-Tab";
      if (!unlocked) {
        var prereq = null;
        if (Nexus.DEVICES_BY_ID && Nexus.DEVICE_PATHS) {
          Nexus.DEVICE_PATHS.forEach(function (path) {
            var steps = path.steps || [];
            var idx = steps.indexOf(device.id);
            if (idx > 0) {
              prereq = Nexus.DEVICES_BY_ID[steps[idx - 1]] || null;
            }
          });
        }
        if (prereq) {
          body = "braucht zuerst " + deviceDisplayName(prereq);
        }
      }
      pushCand(out, {
        kind: "device",
        score: unlocked ? 30 : 12,
        title: "Gerät: " + deviceDisplayName(device),
        body: body,
        focus: home ? { q: home.q, r: home.r } : null,
        payload: { deviceId: device.id }
      });
    });
  }

  function collectEndTurn(out, hasStrong) {
    pushCand(out, {
      kind: "end-turn",
      score: hasStrong ? 2 : 12,
      title: "Zug beenden",
      body: hasStrong
        ? "Nur wenn du nichts Besseres mehr tun willst"
        : "Kein starker Zug frei — weitergeben",
      focus: null,
      payload: null
    });
  }

  function advise(state) {
    if (!state || state.screen !== "game") {
      return {
        score: 0,
        title: "Tipp",
        body: "Erst das Spiel starten.",
        focus: null,
        kind: "idle"
      };
    }
    if (Nexus.isHotSeatShield && Nexus.isHotSeatShield(state)) {
      return {
        score: 0,
        title: "Tipp",
        body: "Nach der Übergabe tippen — sonst sieht jemand mit.",
        focus: null,
        kind: "shield"
      };
    }
    if (state.turnPhase === "role_reveal") {
      return {
        score: 0,
        title: "Tipp",
        body: "Rollen lesen, dann Weiter.",
        focus: null,
        kind: "role"
      };
    }
    if (state.turnPhase === "event") {
      return {
        score: 0,
        title: "Tipp",
        body: "Ereignis wählen — oft die Option mit weniger Karma-Schaden.",
        focus: null,
        kind: "event"
      };
    }
    if (state.turnPhase === "handoff") {
      return {
        score: 0,
        title: "Tipp",
        body: "Zug an die nächste Person weitergeben.",
        focus: null,
        kind: "handoff"
      };
    }
    if (state.pendingPressure) {
      return {
        score: 0,
        title: "Tipp",
        body: "Zuerst den Skandal beantworten (zahlen oder Karma).",
        focus: null,
        kind: "pressure"
      };
    }
    if (state.turnPhase !== "build") {
      return {
        score: 0,
        title: "Tipp",
        body: "Warte auf die Bauphase.",
        focus: null,
        kind: "wait"
      };
    }

    var player = currentPlayer(state);
    if (!player) {
      return {
        score: 0,
        title: "Tipp",
        body: "Kein aktiver Spieler.",
        focus: null,
        kind: "idle"
      };
    }

    var metric = metricOf(player);
    var expected = expectedMap(state);
    var lowRes = lowestResource(expected);
    var cands = [];

    collectBuilds(state, player, metric, expected, lowRes, cands);
    collectUpgrades(state, player, metric, cands);
    collectOpenCards(state, player, expected, lowRes, cands);
    collectHand(state, player, lowRes, cands);
    collectDevices(state, player, metric, cands);

    var strong = cands.some(function (c) {
      return c.score >= 40;
    });
    collectEndTurn(cands, strong);

    cands.sort(function (a, b) {
      return b.score - a.score;
    });
    var best = cands[0];
    if (!best) {
      return {
        score: 0,
        title: "Tipp",
        body: "Schau aufs Brett — oft hilft ein Nachbarfeld zu deinem Ziel.",
        focus: null,
        kind: "fallback"
      };
    }

    var alts = [];
    var seenTitle = {};
    cands.forEach(function (c) {
      if (!c || !c.title || seenTitle[c.title]) {
        return;
      }
      seenTitle[c.title] = true;
      alts.push({ title: c.title, score: c.score, kind: c.kind });
    });

    return {
      score: best.score,
      title: best.title,
      body: best.body,
      focus: best.focus || null,
      kind: best.kind,
      payload: best.payload || null,
      alternatives: alts.slice(0, 3)
    };
  }

  Nexus.Tip = {
    advise: advise
  };
})(window.Nexus);
