// Techno: the page's sound.
// If assets/Midnight_Overpass.mp3 exists, plays the song (looped). If not, generates a techno beat in the browser (Web Audio).
// Either way, exposes the spectrum and the "beat" so that the animations dance along.
window.TechnoAudio = (() => {
  const BPM = 124;
  const MUSIC_FILE = "assets/Midnight_Overpass.mp3";
  let ctx = null, master, out, analyser, freq, timer = null, playing = false;
  let step = 0, nextTime = 0, noiseBuf = null, delay;
  let musicEl = null, musicOk = null; // null = not tested yet
  let mode = "synth";                  // "synth" (generated beat) or "file" (assets/Midnight_Overpass.mp3)
  let kicks = [];                      // times of the scheduled kicks (generated beat)
  let beatAn, beatBuf, binMax, avgLo = 0, prevLo = 0, lastOnset = -1;
  const listeners = new Set();

  function setup() {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    analyser = ctx.createAnalyser();
    analyser.fftSize = 256;
    analyser.smoothingTimeConstant = 0.55;
    freq = new Uint8Array(analyser.frequencyBinCount);
    binMax = new Float32Array(analyser.frequencyBinCount).fill(60);
    beatAn = ctx.createAnalyser();          // no smoothing: to catch the attack of the kick
    beatAn.fftSize = 512; beatAn.smoothingTimeConstant = 0.1;
    beatBuf = new Uint8Array(beatAn.frequencyBinCount);
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14; comp.ratio.value = 4;
    // master: where all the sound goes in (always at full volume). The animations read from here, so they do not depend
    // on the volume or the fade. out: volume and fade of what comes out of the speakers.
    master = ctx.createGain();
    out = ctx.createGain();
    out.gain.value = 0.0;
    master.connect(out); out.connect(comp); comp.connect(ctx.destination);
    master.connect(analyser); master.connect(beatAn);
    // Chrome only processes the analyser if it reaches the output: connects it through a silent path
    const mute = ctx.createGain(); mute.gain.value = 0;
    analyser.connect(mute); beatAn.connect(mute); mute.connect(ctx.destination);
    // light echo for the arpeggios
    delay = ctx.createDelay(); delay.delayTime.value = 60 / BPM * 0.75;
    const fb = ctx.createGain(); fb.gain.value = 0.32;
    const dl = ctx.createGain(); dl.gain.value = 0.35;
    delay.connect(fb); fb.connect(delay); delay.connect(dl); dl.connect(master);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }

  // ---------- music file (optional) ----------
  let musicPromise = null; // a single load, even if the preload and play ask at the same time
  function tryMusic() {
    if (musicPromise) return musicPromise;
    musicPromise = new Promise(resolve => {
      if (location.protocol === "file:") { musicOk = false; return resolve(false); } // without a server, the analyser cannot read the file
      const el = new Audio();
      el.loop = true; el.preload = "auto"; el.crossOrigin = "anonymous";
      el.addEventListener("canplay", () => { musicEl = el; musicOk = true; resolve(true); }, { once: true });
      el.addEventListener("error", () => { musicOk = false; resolve(false); }, { once: true });
      el.src = MUSIC_FILE;
    });
    return musicPromise;
  }

  // random point of the song (far from the end). If the browser cannot jump there yet
  // (file not downloaded), jumps as soon as it can, still during the fade-in.
  function seekRandom(el) {
    if (!isFinite(el.duration) || el.duration <= 40) return;
    const target = Math.random() * (el.duration - 30);
    const canSeek = () => { for (let i = 0; i < el.seekable.length; i++) if (el.seekable.start(i) <= target && el.seekable.end(i) >= target) return true; return false; };
    if (canSeek()) { el.currentTime = target; return; }
    const retry = () => { if (canSeek()) { el.removeEventListener("progress", retry); el.removeEventListener("canplaythrough", retry); el.currentTime = target; } };
    el.addEventListener("progress", retry); el.addEventListener("canplaythrough", retry);
  }

  // ---------- instruments ----------
  function kick(t) {
    kicks.push(t); if (kicks.length > 16) kicks.shift();
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.setValueAtTime(160, t);
    o.frequency.exponentialRampToValueAtTime(42, t + 0.13);
    g.gain.setValueAtTime(1.0, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.38);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.4);
  }
  function noise(t, type, f, q, vol, dur) {
    const s = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noiseBuf; fl.type = type; fl.frequency.value = f; fl.Q.value = q;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    s.connect(fl); fl.connect(g); g.connect(master); s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.02);
  }
  function bass(t, f) {
    const o = ctx.createOscillator(), fl = ctx.createBiquadFilter(), g = ctx.createGain();
    o.type = "sawtooth"; o.frequency.value = f;
    fl.type = "lowpass"; fl.Q.value = 9;
    fl.frequency.setValueAtTime(1400, t); fl.frequency.exponentialRampToValueAtTime(220, t + 0.16);
    g.gain.setValueAtTime(0.32, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
    o.connect(fl); fl.connect(g); g.connect(master); o.start(t); o.stop(t + 0.22);
  }
  function arp(t, f) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "square"; o.frequency.value = f;
    const fl = ctx.createBiquadFilter(); fl.type = "lowpass"; fl.frequency.value = 2600;
    g.gain.setValueAtTime(0.06, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
    o.connect(fl); fl.connect(g); g.connect(master); g.connect(delay); o.start(t); o.stop(t + 0.25);
  }

  const hz = n => 440 * Math.pow(2, (n - 69) / 12);
  const ROOTS = [45, 45, 41, 43];               // A, A, F, G (MIDI)
  const ARP = [0, 7, 12, 15, 12, 7, 3, 7];      // minor, going up and down

  function schedule(t, s) {
    const bar = Math.floor(s / 16) % 4, pos = s % 16, root = ROOTS[bar];
    if (pos % 4 === 0) kick(t);
    if (pos % 4 === 2) noise(t, "highpass", 7500, 0.7, 0.22, 0.09);   // open hi-hat on the offbeat
    else if (pos % 2 === 1) noise(t, "highpass", 9000, 0.7, 0.07, 0.03);
    if (pos === 4 || pos === 12) noise(t, "bandpass", 1600, 0.9, 0.45, 0.16); // clap
    if (pos % 4 !== 0) bass(t, hz(root - 12 + (pos % 4 === 3 ? 12 : 0)));
    if (pos % 2 === 0) arp(t, hz(root + 24 + ARP[(pos / 2) % 8]));
  }

  function tick() {
    const sixteenth = 60 / BPM / 4;
    while (nextTime < ctx.currentTime + 0.12) {
      schedule(nextTime, step);
      nextTime += sixteenth; step++;
    }
  }

  // ---------- control ----------
  let started = false;      // has already played during this visit
  let userStopped = false;  // the person stopped it: does not come back by itself
  const FADE_FIRST = 5;     // seconds of the opening fade-in
  const FADE_AGAIN = 0.8;   // fade when playing again
  const VOLUME = 0.385;     // 30% quieter than the previous 0.55

  async function start() {
    if (!ctx) setup();
    if (ctx.state === "suspended") await ctx.resume();
    const first = !started; started = true; userStopped = false;
    playing = true; emit();
    const now = ctx.currentTime, fade = first ? FADE_FIRST : FADE_AGAIN;
    out.gain.cancelScheduledValues(now);
    out.gain.setValueAtTime(out.gain.value, now);
    out.gain.linearRampToValueAtTime(VOLUME, now + fade);
    if (await tryMusic()) {
      mode = "file";
      if (!musicEl._wired) { ctx.createMediaElementSource(musicEl).connect(master); musicEl._wired = true; }
      // on entry, starts at a random point (far from the end, so that it does not finish soon); afterwards, goes on from where it stopped
      if (first) seekRandom(musicEl);
      musicEl.play().catch(() => { stop(false); started = false; arm(); }); // blocked: waits for a click
    } else {
      mode = "synth"; kicks = [];
      step = first ? Math.floor(Math.random() * 4) * 16 : step; // random bar
      nextTime = ctx.currentTime + 0.05;
      timer = setInterval(tick, 25); tick();
    }
  }
  function stop(byUser = true) {
    if (byUser) userStopped = true;
    playing = false; emit();
    if (!ctx) return;
    const now = ctx.currentTime;
    out.gain.cancelScheduledValues(now);
    out.gain.setValueAtTime(out.gain.value, now);
    out.gain.linearRampToValueAtTime(0, now + 0.3);
    clearInterval(timer); timer = null;
    if (musicEl) setTimeout(() => !playing && musicEl.pause(), 350);
  }
  const toggle = () => { disarm(); return playing ? stop() : start(); };

  // ---------- play when entering the site ----------
  // Browsers only allow sound after a click, tap or key press. We try to play right away;
  // if it is blocked, the music comes in on the first click anywhere on the page.
  const GESTURES = ["pointerdown", "keydown", "touchend"];
  let armed = false;
  function onGesture(e) {
    disarm();
    if (e.target.closest && e.target.closest(".js-sound")) return; // the sound button itself takes care of it
    if (!playing && !userStopped) start();
  }
  function disarm() {
    if (!armed) return;
    armed = false;
    GESTURES.forEach(ev => window.removeEventListener(ev, onGesture, true));
    window.dispatchEvent(new CustomEvent("techno:waiting", { detail: false }));
  }
  async function autoStart() {
    tryMusic(); // starts downloading the song already
    if (!ctx) setup();
    try { await Promise.race([ctx.resume(), new Promise(r => setTimeout(r, 400))]); } catch (_) {}
    if (ctx.state === "running") return start();
    arm();
  }
  function arm() {
    if (armed || playing || userStopped) return;
    armed = true;
    GESTURES.forEach(ev => window.addEventListener(ev, onGesture, true));
    window.dispatchEvent(new CustomEvent("techno:waiting", { detail: true }));
  }

  function emit() { listeners.forEach(fn => fn(playing)); }

  // ---------- reading for the animations ----------
  const t0 = performance.now();
  // values from 0 to 1; without sound, a simulated movement at the same tempo
  function spectrum(n) {
    const out = new Array(n);
    if (playing && analyser) {
      analyser.getByteFrequencyData(freq);
      const usable = Math.floor(freq.length * 0.8), b = beat();
      for (let i = 0; i < n; i++) {
        const idx = Math.floor(Math.pow(i / n, 1.6) * usable);
        // each band is compared to its own recent maximum: highs and lows move equally
        binMax[idx] = Math.max(freq[idx], binMax[idx] * 0.995, 40);
        const v = freq[idx] / binMax[idx];
        out[i] = Math.min(1, Math.pow(v, 1.8) * 0.85 + b * 0.25 * (1 - i / n));
      }
      return out;
    }
    const t = (performance.now() - t0) / 1000, b = idleBeat();
    for (let i = 0; i < n; i++) {
      const k = i / n;
      out[i] = 0.12 + 0.18 * (0.5 + 0.5 * Math.sin(t * 2.1 + i * 0.55)) * (1 - k * 0.5)
        + 0.22 * b * (1 - k) + 0.06 * Math.sin(t * 5.3 + i * 1.7);
    }
    return out;
  }
  function idleBeat() {
    const ph = (((performance.now() - t0) / 1000) * BPM / 60) % 1;
    return Math.exp(-ph * 6) * 0.55;
  }
  const env = dt => (dt < 0 ? 0 : Math.exp(-dt * 7));
  let memoT = -1, memoV = 0;
  function beat() {
    if (!playing || !ctx) return idleBeat();
    const now = ctx.currentTime;
    if (now === memoT) return memoV;      // one reading per instant (the page asks several times per frame)
    memoT = now; return (memoV = readBeat(now));
  }
  function readBeat(now) {
    if (mode === "synth") { // we know exactly when each kick plays
      let last = -1;
      for (const k of kicks) if (k <= now) last = k;
      return last < 0 ? 0 : env(now - last);
    }
    // song: a bass attack above the recent average = beat
    beatAn.getByteFrequencyData(beatBuf);
    let lo = 0; for (let i = 1; i <= 6; i++) lo += beatBuf[i]; lo /= 6 * 255;
    avgLo = avgLo * 0.96 + lo * 0.04;
    if (lo > avgLo * 1.18 && lo - prevLo > 0.015 && lo > 0.15 && now - lastOnset > 0.28) lastOnset = now;
    prevLo = lo;
    return lastOnset < 0 ? 0 : env(now - lastOnset);
  }

  return { start, stop, toggle, autoStart, spectrum, beat, isPlaying: () => playing, onChange: fn => listeners.add(fn), BPM };
})();
