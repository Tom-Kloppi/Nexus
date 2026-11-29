window.Nexus = window.Nexus || {};

/* Zentrales Overlay: ein Host, Queue, Escape/Backdrop nur wenn dismissible. */
(function (Nexus) {
  var host = null;
  var backdrop = null;
  var slot = null;
  var current = null;
  var queue = [];
  var escapeBound = false;

  function ensure() {
    if (host) {
      return host;
    }
    host = document.getElementById("nx-overlay");
    if (!host) {
      host = document.createElement("div");
      host.id = "nx-overlay";
      host.hidden = true;
      host.innerHTML =
        '<div id="nx-overlay-backdrop" aria-hidden="true"></div><div id="nx-overlay-slot" role="dialog" aria-modal="true"></div>';
      document.body.appendChild(host);
    }
    backdrop = host.querySelector("#nx-overlay-backdrop");
    slot = host.querySelector("#nx-overlay-slot");
    if (!escapeBound) {
      escapeBound = true;
      document.addEventListener("keydown", onKey);
      if (backdrop) {
        backdrop.addEventListener("click", function () {
          if (current && current.dismissible) {
            close();
          }
        });
      }
    }
    return host;
  }

  function onKey(event) {
    if (event.key !== "Escape") {
      return;
    }
    if (current && current.dismissible) {
      event.preventDefault();
      close();
    }
  }

  function setLock(on) {
    document.body.classList.toggle("is-overlay-lock", !!on);
  }

  function paintOpen(entry) {
    ensure();
    current = entry;
    slot.innerHTML = "";
    host.className = "is-open";
    if (entry.layer) {
      host.classList.add("is-" + entry.layer);
    }
    if (typeof entry.mount === "function") {
      entry.mount(slot);
    } else if (entry.content) {
      if (typeof entry.content === "string") {
        slot.innerHTML = entry.content;
      } else {
        slot.appendChild(entry.content);
      }
    }
    host.hidden = false;
    setLock(true);
    requestAnimationFrame(function () {
      host.classList.add("is-open");
    });
  }

  function flushNext() {
    if (current || !queue.length) {
      return;
    }
    paintOpen(queue.shift());
  }

  function open(options) {
    options = options || {};
    var entry = {
      id: options.id || "overlay",
      dismissible: !!options.dismissible,
      layer: options.layer || null,
      mount: options.mount || null,
      content: options.content || null,
      onClose: options.onClose || null
    };
    ensure();
    if (current) {
      if (options.queue === false) {
        var replaced = current;
        current = null;
        if (replaced.onClose) {
          replaced.onClose();
        }
        paintOpen(entry);
        return entry;
      }
      queue.push(entry);
      return entry;
    }
    paintOpen(entry);
    return entry;
  }

  function close(silent) {
    if (!current) {
      flushNext();
      return;
    }
    var closing = current;
    current = null;
    if (host) {
      host.classList.remove("is-open", "is-card-play", "is-event");
      host.hidden = true;
      if (slot) {
        slot.innerHTML = "";
      }
    }
    setLock(false);
    if (!silent && closing.onClose) {
      closing.onClose();
    }
    flushNext();
  }

  function isOpen(id) {
    if (!current) {
      return false;
    }
    if (id) {
      return current.id === id;
    }
    return true;
  }

  function getCurrent() {
    return current;
  }

  Nexus.Overlay = {
    open: open,
    close: close,
    isOpen: isOpen,
    getCurrent: getCurrent,
    ensure: ensure
  };
})(window.Nexus);
