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

    function toCanvasCoords(clientX, clientY) {
      const rect = canvas.getBoundingClientRect();
      const scaleX = MA.CANVAS.WIDTH / Math.max(1, rect.width);
      const scaleY = MA.CANVAS.HEIGHT / Math.max(1, rect.height);
      return {
        x: (clientX - rect.left) * scaleX,
        y: (clientY - rect.top) * scaleY
      };
    }

    function onMouseMove(e) {
      const pos = toCanvasCoords(e.clientX, e.clientY);
      mouse.x = pos.x;
      mouse.y = pos.y;
      mouse.inside = true;
    }

    function onMouseLeave() {
      mouse.inside = false;
    }

    function onMouseDown(e) {
      MA.Sound.unlock();
      const pos = toCanvasCoords(e.clientX, e.clientY);
      mouse.x = pos.x;
      mouse.y = pos.y;
      mouse.clicks.push({
        x: pos.x,
        y: pos.y,
        button: e.button
      });
    }

    function onContextMenu(e) {
      e.preventDefault();
    }

    root.addEventListener("keydown", onKeyDown);
    root.addEventListener("keyup", onKeyUp);
    root.addEventListener("blur", onBlur);
    canvas.addEventListener("mousemove", onMouseMove);
    canvas.addEventListener("mouseleave", onMouseLeave);
    canvas.addEventListener("mousedown", onMouseDown);
    canvas.addEventListener("contextmenu", onContextMenu);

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
        canvas.removeEventListener("mousemove", onMouseMove);
        canvas.removeEventListener("mouseleave", onMouseLeave);
        canvas.removeEventListener("mousedown", onMouseDown);
        canvas.removeEventListener("contextmenu", onContextMenu);
      }
    };
  };
})(window);
