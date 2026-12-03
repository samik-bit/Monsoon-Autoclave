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
    },
    playSteamVent() {
      const ctx = ensureContext();
      if (!ctx) return;
      const duration = 0.22;
      const bufferSize = Math.floor(ctx.sampleRate * duration);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = "highpass";
      filter.frequency.value = 1800;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.09, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start();
    },
    playSurgeWarning() {
      playTone(540, 420, 0.14, "sine", 0.08);
    },
    playRunoffHit() {
      playTone(190, 75, 0.2, "sawtooth", 0.13);
    },
    playTraySterilized() {
      playTone(523.25, 659.25, 0.16, "sine", 0.13);
      setTimeout(() => playTone(783.99, 1046.5, 0.24, "sine", 0.12), 90);
    },
    playLevelWin() {
      const notes = [440, 554.37, 659.25, 880];
      notes.forEach((n, idx) => {
        setTimeout(() => playTone(n, n, 0.22, "triangle", 0.12), idx * 85);
      });
    },
    playLevelFail() {
      const notes = [320, 260, 195];
      notes.forEach((n, idx) => {
        setTimeout(() => playTone(n, n * 0.9, 0.24, "sawtooth", 0.1), idx * 110);
      });
    }
  };
})(window);
