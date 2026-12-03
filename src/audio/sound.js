(function (root) {
  const MA = (root.MonsoonAutoclave = root.MonsoonAutoclave || {});

  let audioCtx = null;
  let muted = false;

  function ensureContext() {
    if (muted) return null;
    if (!audioCtx && (root.AudioContext || root.webkitAudioContext)) {
      const Ctx = root.AudioContext || root.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freqStart, freqEnd, duration, type, volume) {
    const ctx = ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || "triangle";
    osc.frequency.setValueAtTime(freqStart, now);
    if (freqEnd && freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);
    }

    gain.gain.setValueAtTime(volume || 0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  MA.Sound = {
    setMuted(nextMuted) {
      muted = Boolean(nextMuted);
    },
    isMuted() {
      return muted;
    },
    unlock() {
      ensureContext();
    },
    playValveCycle(stateIndex) {
      const freqs = [240, 340, 480, 190];
      const base = freqs[stateIndex % freqs.length];
      playTone(base, base * 1.18, 0.09, "triangle", 0.12);
    },
    playLeverFlip(active) {
      playTone(active ? 210 : 170, active ? 320 : 130, 0.11, "square", 0.08);
    },
    playBlocked() {
      playTone(130, 95, 0.14, "sawtooth", 0.08);
    }
  };
})(window);
