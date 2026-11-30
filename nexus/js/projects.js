window.Nexus = window.Nexus || {};

/* Offene Karten: gemischte Stadtakten (Erlass / Auftrag / Skandal). Max. 1 Take/Zug. */
(function (Nexus) {
  var MARKET_KINDS = ["briefing", "mandate", "pressure"];

  function costFor(card, state) {
    var category = card && card.category;
    var cost = { money: 2 };
    if (category === "privacy") {
      cost = { bandwidth: 1, money: 1 };
    } else if (category === "mobility") {
      cost = { money: 1, bandwidth: 1 };
    } else if (category === "green") {
      cost = { money: 2 };
    }
    if (state && state.beginner && cost.money) {
      cost = Object.assign({}, cost, { money: Math.max(1, cost.money - 1) });
    }
    return cost;
  }

  function afford(resources, cost) {
    if (resources && resources.unlimited) {
      return true;
    }
    return (Nexus.RESOURCE_KEYS || []).every(function (key) {
      return (resources[key] || 0) >= (cost[key] || 0);
    });
  }

  function pay(resources, cost) {
    if (resources && resources.unlimited) {
      return Object.assign({}, resources);
    }
    var next = Object.assign({}, resources);
    (Nexus.RESOURCE_KEYS || []).forEach(function (key) {
      next[key] = (next[key] || 0) - (cost[key] || 0);
    });
    return next;
  }

  function asCard(entry) {
    if (!entry) {
      return null;
    }
    if (typeof entry === "string") {
      return (
        (Nexus.STADT_AKTEN_BY_ID && Nexus.STADT_AKTEN_BY_ID[entry]) ||
        (Nexus.INNOVATION_CARDS_BY_ID && Nexus.INNOVATION_CARDS_BY_ID[entry]) ||
        null
      );
    }
    return entry;
  }

  function cardKind(card) {
    return (card && card.kind) || "briefing";
  }

  function isBriefing(card) {
    return cardKind(card) === "briefing";
  }

  /* Preis-Ressource darf nicht in effects vorkommen (kein Refund). */
  function effectsRespectCost(card, cost) {
    var effects = (card && card.effects) || {};
    return (Nexus.RESOURCE_KEYS || []).every(function (key) {
      if (!(cost[key] > 0)) {
        return true;
      }
      return !(effects[key] > 0);
    });
  }

  function isMarketEligible(card, state) {
    if (!card) {
      return false;
    }
    var kind = cardKind(card);
    if (kind === "briefing") {
      return effectsRespectCost(card, costFor(card, state));
    }
    return kind === "mandate" || kind === "pressure";
  }

  function kindCounts(market) {
    var counts = { briefing: 0, mandate: 0, pressure: 0 };
    (market || []).forEach(function (card) {
      var kind = cardKind(card);
      if (counts[kind] != null) {
        counts[kind] += 1;
      }
    });
    return counts;
  }

  function preferredKind(market) {
    var counts = kindCounts(market);
    var missing = MARKET_KINDS.filter(function (kind) {
      return !counts[kind];
    });
    if (missing.length) {
      return missing[Math.floor(Math.random() * missing.length)];
    }
    var min = Math.min(counts.briefing, counts.mandate, counts.pressure);
    var tied = MARKET_KINDS.filter(function (kind) {
      return counts[kind] === min;
    });
    return tied[Math.floor(Math.random() * tied.length)];
  }

  function shuffleInPlace(list) {
    var i;
    for (i = list.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = list[i];
      list[i] = list[j];
      list[j] = tmp;
    }
    return list;
  }

  function drawOne(state, preferKind) {
    var deck = (state.innovationDeck || []).slice();
    var discard = (state.innovationDiscard || []).slice();
    if (!deck.length && discard.length) {
      deck = shuffleInPlace(discard.slice());
      discard = [];
    }
    if (!deck.length) {
      return { card: null, innovationDeck: deck, innovationDiscard: discard };
    }
    var skipped = [];
    var fallback = null;
    var fallbackId = null;
    var card = null;
    while (deck.length && !card) {
      var id = deck[0];
      deck = deck.slice(1);
      var cand = asCard(id);
      if (!isMarketEligible(cand, state)) {
        skipped.push(id);
        continue;
      }
      if (preferKind && cardKind(cand) !== preferKind) {
        if (!fallback) {
          fallback = cand;
          fallbackId = id;
        } else {
          skipped.push(id);
        }
        continue;
      }
      card = cand;
    }
    if (!card && fallback) {
      card = fallback;
    } else if (fallbackId) {
      skipped.push(fallbackId);
    }
    deck = deck.concat(skipped);
    return { card: card, innovationDeck: deck, innovationDiscard: discard };
  }

  function ensureMarket(state) {
    var market = (state.projectMarket || []).slice();
    var next = state;
    var guard = 0;
    while (market.length < 3 && guard < 24) {
      guard += 1;
      var prefer = preferredKind(market);
      var drawn = drawOne(next, prefer);
      next = Object.assign({}, next, {
        innovationDeck: drawn.innovationDeck,
        innovationDiscard: drawn.innovationDiscard
      });
      if (!drawn.card) {
        break;
      }
      market.push(drawn.card);
    }
    return Object.assign({}, next, { projectMarket: market });
  }

  function applyEffects(player, card) {
    var effects = card.effects || {};
    var resources = Object.assign({}, player.resources);
    (Nexus.RESOURCE_KEYS || []).forEach(function (key) {
      if (effects[key]) {
        resources[key] = (resources[key] || 0) + effects[key];
      }
    });
    var scores = Object.assign({}, player.scores || {});
    (Nexus.SCORE_KEYS || []).forEach(function (key) {
      if (effects[key]) {
        scores[key] = Math.max(0, (scores[key] || 0) + effects[key]);
      }
    });
    var shock = Math.max(0, (player.riskShock || 0) + (effects.risk || 0));
    var next = Object.assign({}, player, {
      resources: resources,
      scores: scores,
      riskShock: shock,
      greenInnovationCards: (player.greenInnovationCards || 0) + (card.category === "green" ? 1 : 0),
      innovationCardsTotal: (player.innovationCardsTotal || 0) + 1,
      playedCards: (player.playedCards || []).concat([
        {
          id: card.id,
          name: card.name,
          category: card.category,
          kind: "briefing",
          text: card.text
        }
      ])
    });
    if (effects.ownSp) {
      next.rolePoints = Math.max(0, (next.rolePoints || 0) + effects.ownSp);
    }
    if (effects.freeZoneClaim) {
      next.freeZoneClaims = (next.freeZoneClaims || 0) + effects.freeZoneClaim;
    }
    return next;
  }

  function makeHandCard(card) {
    return {
      id: card.id,
      kind: cardKind(card),
      name: card.name,
      category: card.category,
      text: card.text,
      effects: card.effects || {},
      mandate: card.mandate || null,
      pressure: card.pressure || null
    };
  }

  function take(state, index, opts) {
    opts = opts || {};
    if (!state || state.turnPhase !== "build") {
      return state;
    }
    if (state.pendingPressure) {
      return state;
    }
    var player = state.players[state.currentPlayerIndex];
    var market = state.projectMarket || [];
    if (!player || index < 0 || index >= market.length) {
      return state;
    }
    if (player.tookOpenCardThisTurn) {
      return state;
    }
    var card = market[index];
    if (!isMarketEligible(card, state)) {
      return state;
    }
    var cost = costFor(card, state);
    if (!afford(player.resources, cost)) {
      return state;
    }
    var kind = cardKind(card);
    var giftAmt = (card.effects && card.effects.giftSp) || 0;
    if (isBriefing(card) && giftAmt > 0) {
      if (!opts.targetId || opts.targetId === player.id) {
        return state;
      }
      var giftOk = (state.players || []).some(function (p) {
        return p.id === opts.targetId;
      });
      if (!giftOk) {
        return state;
      }
    }
    if (!isBriefing(card)) {
      var handLimit = (Nexus.CONSTANTS && Nexus.CONSTANTS.HAND_LIMIT) || 7;
      if ((player.handCards || []).length >= handLimit) {
        return state;
      }
    }
    var nextPlayer;
    var logText;
    if (isBriefing(card)) {
      if (!effectsRespectCost(card, cost)) {
        return state;
      }
      nextPlayer = applyEffects(player, card);
      nextPlayer = Object.assign({}, nextPlayer, {
        resources: pay(nextPlayer.resources, cost),
        tookOpenCardThisTurn: true
      });
      logText =
        giftAmt > 0
          ? "Ausschreibung: " + card.name + " — SP-Schenkung."
          : "Ausschreibung: " + card.name + ". " + (card.text || "");
    } else {
      nextPlayer = Object.assign({}, player, {
        resources: pay(player.resources, cost),
        handCards: (player.handCards || []).concat([makeHandCard(card)]),
        greenInnovationCards:
          (player.greenInnovationCards || 0) + (card.category === "green" ? 1 : 0),
        innovationCardsTotal: (player.innovationCardsTotal || 0) + 1,
        tookOpenCardThisTurn: true
      });
      logText =
        (kind === "mandate" ? "Auftrag genommen: " : "Skandal genommen: ") +
        card.name +
        ".";
    }
    var discard = (state.innovationDiscard || []).concat([card.id]);
    var remaining = market.slice(0, index).concat(market.slice(index + 1));
    var next = Object.assign({}, state, {
      projectMarket: remaining,
      innovationDiscard: discard,
      players: state.players.map(function (item) {
        return item.id === player.id ? nextPlayer : item;
      })
    });
    next = ensureMarket(next);
    if (isBriefing(card) && giftAmt > 0 && Nexus.awardRolePoints) {
      next = Nexus.awardRolePoints(
        next,
        opts.targetId,
        giftAmt,
        card.name || "Punkte-Schenkung"
      );
      var giftName = "";
      (next.players || []).forEach(function (p) {
        if (p.id === opts.targetId) {
          giftName = p.name;
        }
      });
      logText =
        "Ausschreibung: " +
        card.name +
        " — " +
        giftAmt +
        " SP an " +
        giftName +
        " (neu, nicht vom eigenen Konto).";
    }
    next.log = [
      {
        round: state.round,
        playerName: player.name,
        text: logText
      }
    ]
      .concat(next.log || [])
      .slice(0, 40);
    return next;
  }

  function offer(state, index) {
    var market = (state && state.projectMarket) || [];
    var card = market[index];
    if (!card) {
      return { allowed: false, reason: "Keine Karte.", cost: {} };
    }
    var cost = costFor(card, state);
    if (state.turnPhase !== "build") {
      return { allowed: false, reason: "Nur in der Bauphase.", cost: cost, card: card };
    }
    if (state.pendingPressure) {
      return { allowed: false, reason: "Zuerst Skandal klären.", cost: cost, card: card };
    }
    var player = state.players[state.currentPlayerIndex];
    if (!player || !afford(player.resources, cost)) {
      return { allowed: false, reason: "Ressourcen fehlen.", cost: cost, card: card };
    }
    if (player.tookOpenCardThisTurn) {
      return { allowed: false, reason: "Pro Zug nur eine offene Karte.", cost: cost, card: card };
    }
    if (!isBriefing(card)) {
      var handLimit = (Nexus.CONSTANTS && Nexus.CONSTANTS.HAND_LIMIT) || 7;
      if ((player.handCards || []).length >= handLimit) {
        return { allowed: false, reason: "Hand voll.", cost: cost, card: card };
      }
    } else if (!effectsRespectCost(card, cost)) {
      return { allowed: false, reason: "Ungültige Karte.", cost: cost, card: card };
    }
    return { allowed: true, reason: "", cost: cost, card: card };
  }

  Nexus.Projects = {
    costFor: costFor,
    ensureMarket: ensureMarket,
    take: take,
    offer: offer
  };
})(window.Nexus);
