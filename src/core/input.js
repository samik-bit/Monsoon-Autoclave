(function (root) {
  const MA = (root.MonsoonAutoclave = root.MonsoonAutoclave || {});

  MA.createInputManager = function (canvas) {
    const keys = new Set();
    const pressedQueue = [];
    const mouse = {
      x: 0,
      y: 0,
      inside: false,
      clicks: []
    };

    const PREVENT_KEYS = new Set([
      "ArrowUp",
      "ArrowDown",
      "ArrowLeft",
      "ArrowRight",
      "Space"
    ]);

    function onKeyDown(e) {
      if (PREVENT_KEYS.has(e.code)) {
        e.preventDefault();
      }
      if (!e.repeat) {
        pressedQueue.push({ type: "key", code: e.code, key: e.key.toLowerCase() });
      }
      keys.add(e.code);
      MA.Sound.unlock();
    }

    function onKeyUp(e) {
      keys.delete(e.code);
    }

    function onBlur() {
      keys.clear();
    }

    root.addEventListener("keydown", onKeyDown);
    root.addEventListener("keyup", onKeyUp);
    root.addEventListener("blur", onBlur);

    return {
      isDown(code) {
        return keys.has(code);
      },
      getAxes() {
        const left = keys.has("KeyA") || keys.has("ArrowLeft");
        const right = keys.has("KeyD") || keys.has("ArrowRight");
        const up = keys.has("KeyW") || keys.has("ArrowUp");
        const down = keys.has("KeyS") || keys.has("ArrowDown");
        return {
          x: (right ? 1 : 0) - (left ? 1 : 0),
          y: (down ? 1 : 0) - (up ? 1 : 0)
        };
      },
      consumePressed() {
        return pressedQueue.splice(0, pressedQueue.length);
      },
      getMouse() {
        return mouse;
      },
      consumeClicks() {
        return mouse.clicks.splice(0, mouse.clicks.length);
      },
      destroy() {
        root.removeEventListener("keydown", onKeyDown);
        root.removeEventListener("keyup", onKeyUp);
        root.removeEventListener("blur", onBlur);
      }
    };
  };
})(window);
