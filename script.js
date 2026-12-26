// Techno: the page's animations and interactive demos
(() => {
  const A = window.TechnoAudio;
  // With "reduced motion" requested by the system (e.g. Windows animations turned off), the page stays calm,
  // but pressing play is an explicit request for motion: then everything animates along with the music.
  const reduceMQ = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const calm = () => reduceMQ && !A.isPlaying();
  const root = document.documentElement;
  const $ = s => document.querySelector(s);
  const $$ = s => document.querySelectorAll(s);
  const NEON = [[62, 226, 236], [124, 108, 255], [236, 92, 200]];
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const fmt = s => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
  const I = window.I18N, t = I.t;

  function neonAt(k) { // k from 0 to 1 → color of the cyan → purple → pink gradient
    k = Math.max(0, Math.min(1, k));
    const [a, b, t] = k < 0.5 ? [NEON[0], NEON[1], k * 2] : [NEON[1], NEON[2], (k - 0.5) * 2];
    return a.map((v, i) => Math.round(v + (b[i] - v) * t));
  }
  const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

  // sharp canvas on high-density screens
  function fit(cv) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = cv.clientWidth, h = cv.clientHeight;
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) {
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    }
    const ctx = cv.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h };
  }

  // only draws what is on screen
  const visible = new Set();
  const visIO0 = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
  const visIO = { observe: el => { visible.add(el); visIO0.observe(el); } }; // draws from the 1st frame; the observer removes whatever is off screen

  // =============== sound: buttons ===============
  $$(".js-sound").forEach(b => b.addEventListener("click", () => A.toggle()));
  function soundUI() {
    const on = A.isPlaying();
    root.classList.toggle("sound-on", on);
    $$(".js-sound").forEach(b => {
      b.setAttribute("aria-pressed", String(on));
      const l = b.querySelector(".sound-label");
      if (l && b.classList.contains("btn-play")) l.textContent = t(on ? "hero.stop" : "hero.play");
    });
  }
  A.onChange(soundUI);
  I.onChange(soundUI);

  // =============== language ===============
  const langBtn = $("#langBtn"), langMenu = $("#langMenu"), langCode = $("#langCode");
  I.LANGS.forEach(l => {
    const li = document.createElement("li");
    li.setAttribute("role", "option"); li.dataset.lang = l; li.tabIndex = 0;
    li.innerHTML = `<b>${I.SHORT[l]}</b><span>${I.NAMES[l]}</span>`;
    li.addEventListener("click", () => { I.set(l); closeLang(); langBtn.focus(); });
    li.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); li.click(); } });
    langMenu.appendChild(li);
  });
  function markLang() {
    langCode.textContent = I.SHORT[I.lang];
    langMenu.querySelectorAll("li").forEach(li => li.setAttribute("aria-selected", String(li.dataset.lang === I.lang)));
  }
  function closeLang() { langMenu.hidden = true; langBtn.setAttribute("aria-expanded", "false"); }
  langBtn.addEventListener("click", e => {
    e.stopPropagation();
    const open = langMenu.hidden;
    langMenu.hidden = !open; langBtn.setAttribute("aria-expanded", String(open));
    if (open) (langMenu.querySelector('[aria-selected="true"]') || langMenu.firstChild).focus();
  });
  document.addEventListener("click", e => { if (!e.target.closest("#langSel")) closeLang(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !langMenu.hidden) { closeLang(); langBtn.focus(); } });
  langMenu.addEventListener("keydown", e => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const items = [...langMenu.children], i = items.indexOf(document.activeElement);
    items[(i + (e.key === "ArrowDown" ? 1 : items.length - 1)) % items.length].focus();
  });
  I.onChange(markLang);
  I.apply(); markLang(); soundUI();

  // =============== background: sound waves ===============
  const waves = $("#waves");
  let mouseX = -9999, mouseY = -9999;
  window.addEventListener("pointermove", e => { mouseX = e.clientX; mouseY = e.clientY; }, { passive: true });
  const WAVES = [
    { c: NEON[0], amp: 26, len: 0.0042, sp: 0.9, y: 0.32, a: 0.20 },
    { c: NEON[1], amp: 40, len: 0.0030, sp: 0.6, y: 0.36, a: 0.24 },
    { c: NEON[2], amp: 20, len: 0.0055, sp: 1.2, y: 0.40, a: 0.16 },
  ];
  function drawWaves(t, beat) {
    const { ctx, w, h } = fit(waves);
    ctx.clearRect(0, 0, w, h);
    const boost = 0.7 + beat * 1.3;
    for (const wv of WAVES) {
      ctx.beginPath();
      const baseY = h * wv.y;
      for (let x = 0; x <= w; x += 6) {
        const env = Math.sin((x / w) * Math.PI);
        const near = Math.exp(-((x - mouseX) ** 2) / 22000) * Math.exp(-((baseY - mouseY) ** 2) / 60000);
        const amp = wv.amp * boost * env + near * 55;
        const y = baseY + Math.sin(x * wv.len + t * wv.sp) * amp + Math.sin(x * wv.len * 2.3 - t * wv.sp * 1.4) * amp * 0.35;
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.strokeStyle = rgba(wv.c, wv.a + beat * 0.15);
      ctx.lineWidth = 2; ctx.shadowColor = rgba(wv.c, 0.7); ctx.shadowBlur = 14;
      ctx.stroke();
    }
  }

  // =============== orb: circular visualizer ===============
  const orb = $("#orb");
  visIO.observe(orb);
  function drawOrb(t, beat, spec) {
    const { ctx, w } = fit(orb);
    const S = w, c = S / 2, R = S * 0.25;
    ctx.clearRect(0, 0, S, S);
    // inner glow
    const g = ctx.createRadialGradient(c, c, R * 0.6, c, c, R * 1.9);
    g.addColorStop(0, `rgba(124,108,255,${0.28 + beat * 0.35})`);
    g.addColorStop(1, "rgba(124,108,255,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(c, c, R * 1.9, 0, Math.PI * 2); ctx.fill();
    // bars around it (mirrored, symmetrical)
    const N = 96, half = N / 2;
    ctx.lineCap = "round"; ctx.lineWidth = Math.max(2, S * 0.011);
    for (let i = 0; i < N; i++) {
      const k = i < half ? i / half : (N - i) / half;
      const v = spec[Math.floor(k * (spec.length - 1))];
      const ang = (i / N) * Math.PI * 2 - Math.PI / 2 + t * 0.08;
      const len = S * 0.03 + v * S * 0.17;
      const r0 = R + S * 0.02;
      const col = neonAt(k);
      ctx.strokeStyle = rgba(col, 0.9);
      ctx.shadowColor = rgba(col, 0.9); ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.moveTo(c + Math.cos(ang) * r0, c + Math.sin(ang) * r0);
      ctx.lineTo(c + Math.cos(ang) * (r0 + len), c + Math.sin(ang) * (r0 + len));
      ctx.stroke();
    }
    ctx.shadowBlur = 0;
    // spinning rings
    ctx.setLineDash([2, 10]); ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(197,201,214,.25)";
    ctx.beginPath(); ctx.arc(c, c, S * 0.47, t * 0.2, t * 0.2 + Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = `rgba(236,92,200,${0.15 + beat * 0.5})`; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(c, c, R * (1 + beat * 0.08), 0, Math.PI * 2); ctx.stroke();
  }

  // =============== bars: hero strip and final CTA ===============
  const strip = $("#strip"), finalEq = $("#finalEq");
  visIO.observe(strip); visIO.observe(finalEq);
  function drawBars(cv, spec, mirror) {
    const { ctx, w, h } = fit(cv);
    ctx.clearRect(0, 0, w, h);
    const N = Math.max(24, Math.floor(w / 14)), bw = w / N;
    for (let i = 0; i < N; i++) {
      const k = Math.abs(i - N / 2) / (N / 2);
      const v = Math.min(1, spec[Math.floor(k * (spec.length - 1))] * 1.7);
      const bh = Math.max(3, v * h * (mirror ? 0.48 : 0.95));
      const col = neonAt(i / N);
      ctx.fillStyle = rgba(col, 0.85);
      const x = i * bw + bw * 0.2, ww = bw * 0.6;
      if (mirror) {
        ctx.fillRect(x, h / 2 - bh, ww, bh);
        ctx.fillStyle = rgba(col, 0.25);
        ctx.fillRect(x, h / 2 + 2, ww, bh * 0.6);
      } else {
        ctx.fillRect(x, h - bh, ww, bh);
      }
    }
  }

  // =============== musical notes ===============
  const notesBox = $("#notes"), hero = $("#hero");
  const SYMS = ["♪", "♫", "♬", "♩"], COLS = ["#3EE2EC", "#7C6CFF", "#EC5CC8", "#F2F4F8"];
  let heroVisible = true;
  new IntersectionObserver(es => { heroVisible = es[0].isIntersecting; }).observe(hero);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  function spawnNote(xPct) {
    if (calm()) return;
    const n = document.createElement("span");
    n.className = "note"; n.textContent = pick(SYMS);
    n.style.left = (xPct ?? Math.random() * 100) + "%";
    n.style.setProperty("--s", 16 + Math.random() * 22 + "px");
    n.style.setProperty("--c", pick(COLS));
    n.style.setProperty("--d", 5 + Math.random() * 4 + "s");
    n.style.setProperty("--dx", (Math.random() * 120 - 60) + "px");
    n.style.setProperty("--r", (Math.random() * 80 - 40) + "deg");
    n.addEventListener("animationend", () => n.remove());
    notesBox.appendChild(n);
  }
  function burst(x, y, count = 9) {
    if (calm()) return;
    const r = notesBox.getBoundingClientRect();
    for (let i = 0; i < count; i++) {
      const n = document.createElement("span");
      n.className = "note burst"; n.textContent = pick(SYMS);
      n.style.left = (x - r.left) + "px"; n.style.top = (y - r.top) + "px";
      const ang = Math.random() * Math.PI * 2, dist = 60 + Math.random() * 90;
      n.style.setProperty("--dx", Math.cos(ang) * dist + "px");
      n.style.setProperty("--dy", Math.sin(ang) * dist - 40 + "px");
      n.style.setProperty("--r", (Math.random() * 120 - 60) + "deg");
      n.style.setProperty("--s", 18 + Math.random() * 16 + "px");
      n.style.setProperty("--c", pick(COLS));
      n.addEventListener("animationend", () => n.remove());
      notesBox.appendChild(n);
    }
  }
  setInterval(() => { if (heroVisible && !document.hidden && !A.isPlaying()) spawnNote(); }, 900);
  hero.addEventListener("pointerdown", e => { if (!e.target.closest("a")) burst(e.clientX, e.clientY); });

  // =============== frame by frame ===============
  let smooth = 0, lastPeak = 0;
  function frame(now) {
    const t = now / 1000;
    const raw = calm() ? 0 : A.beat();
    smooth += (raw - smooth) * (raw > smooth ? 0.6 : 0.12);
    root.style.setProperty("--beat", smooth.toFixed(3));
    const spec = A.spectrum(48);
    drawWaves(t, smooth);
    if (visible.has(orb)) drawOrb(t, smooth, spec);
    if (visible.has(strip)) drawBars(strip, spec, true);
    if (visible.has(finalEq)) drawBars(finalEq, spec, false);
    if (A.isPlaying() && raw > 0.55 && now - lastPeak > 230 && heroVisible) { spawnNote(); lastPeak = now; }
    drawXfade(t);
    requestAnimationFrame(frame);
  }

  // =============== carousels without gaps ===============
  // Each row moves its own length; with enough copies to cover the screen, the end joins the start.
  $$(".marquee-track").forEach(track => {
    const row = track.querySelector(".marquee-row");
    const copies = Math.ceil(Math.max(window.innerWidth, 1920) / Math.max(row.offsetWidth, 1)) + 1;
    for (let i = 0; i < copies; i++) {
      const c = row.cloneNode(true);
      c.setAttribute("aria-hidden", "true");
      track.appendChild(c);
    }
  });

  // =============== navigation ===============
  const nav = $(".nav");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  const menuBtn = $("#menuBtn"), links = $("#navLinks");
  menuBtn.addEventListener("click", () => menuBtn.setAttribute("aria-expanded", String(links.classList.toggle("open"))));
  links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { links.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }));

  // =============== demo: crossfade ===============
  const xf = $("#xfade"), xfRange = $("#xfRange"), xfVal = $("#xfVal");
  visIO.observe(xf);
  const xfText = () => { xfVal.textContent = xfRange.value === "0" ? t("det.hardcut") : xfRange.value + "s"; };
  xfRange.addEventListener("input", xfText);
  I.onChange(xfText);
  const pseudo = x => 0.55 + 0.25 * Math.sin(x * 0.9) + 0.2 * Math.sin(x * 2.7 + 1.3) * Math.sin(x * 0.31);
  function drawXfade(t) {
    if (!visible.has(xf)) return;
    const { ctx, w, h } = fit(xf);
    ctx.clearRect(0, 0, w, h);
    const span = 30, sec = +xfRange.value, ts = 15 - sec / 2, te = 15 + sec / 2;
    const envA = s => sec === 0 ? (s < 15 ? 1 : 0) : s < ts ? 1 : s > te ? 0 : 1 - (s - ts) / sec;
    const envB = s => sec === 0 ? (s < 15 ? 0 : 1) : s < ts ? 0 : s > te ? 1 : (s - ts) / sec;
    if (sec > 0) { // mixing area
      ctx.fillStyle = "rgba(124,108,255,.12)";
      ctx.fillRect(ts / span * w, 0, sec / span * w, h);
    }
    ctx.globalCompositeOperation = "lighter";
    const step = 4, mid = h / 2;
    for (let x = 0; x < w; x += step) {
      const s = x / w * span;
      const a = envA(s) * pseudo(x * 0.15) * mid * 0.85, b = envB(s) * pseudo(x * 0.15 + 50) * mid * 0.85;
      ctx.fillStyle = "rgba(62,226,236,.75)"; ctx.fillRect(x, mid - a, step - 1.5, a * 2);
      ctx.fillStyle = "rgba(236,92,200,.75)"; ctx.fillRect(x, mid - b, step - 1.5, b * 2);
    }
    ctx.globalCompositeOperation = "source-over";
    const px = ((t * 5) % span) / span * w; // moving needle
    ctx.fillStyle = "#fff"; ctx.shadowColor = "#fff"; ctx.shadowBlur = 10;
    ctx.fillRect(px - 1, 0, 2, h); ctx.shadowBlur = 0;
  }

  // =============== demo: several bots ===============
  const EXTRA = [
    { ch: "ch.karaoke", song: "Maré Alta", hue: 220 },
    { ch: "ch.lofi", song: "Céu de Vinil", hue: 300 },
  ];
  const addBot = $("#addBot"), vcList = $("#vcList");
  addBot.addEventListener("click", () => {
    const b = EXTRA.shift();
    if (!b) return;
    const li = document.createElement("li");
    li.className = "vc";
    li.innerHTML = `<span class="vc-name">🔊 <span data-i18n="${b.ch}">${t(b.ch)}</span></span><div class="vc-bot"><img src="assets/icon.png" alt="" style="filter:hue-rotate(${b.hue}deg)"><span>${b.song}</span><span class="mini-eq on"><i></i><i></i><i></i><i></i></span></div>`;
    vcList.appendChild(li);
    vcList.scrollTop = vcList.scrollHeight; // shows the new channel
    if (!EXTRA.length) { addBot.disabled = true; addBot.dataset.i18n = "det.more"; addBot.innerHTML = t("det.more"); }
  });

  // =============== demo: resumes where it left off ===============
  const R = { pos: 134, d: 245, on: true };
  const rTile = $("#resumeTile"), rFill = $("#rFill"), rTime = $("#rTime"), rToast = $("#rToast"), powerTxt = $("#powerTxt"), powerBtn = $("#powerBtn");
  let powerKey = "det.off", rToastPos = 0;
  const setPower = k => { powerKey = k; powerTxt.textContent = t(k); };
  const rToastText = () => { rToast.textContent = t("det.back_at", { t: fmt(rToastPos) }); };
  I.onChange(() => { setPower(powerKey); rToastText(); });
  rToastText(); setPower(powerKey);
  const rRender = () => { rFill.style.width = (R.pos / R.d * 100) + "%"; rTime.textContent = fmt(R.pos); };
  setInterval(() => { if (R.on) { R.pos = (R.pos + 1) % R.d; rRender(); } }, 1000);
  rRender();
  powerBtn.addEventListener("click", async () => {
    if (powerBtn.disabled) return;
    if (R.on) {
      R.on = false; rTile.classList.add("off"); setPower("det.on"); rToast.classList.remove("show");
    } else {
      powerBtn.disabled = true; setPower("det.booting");
      await wait(800);
      rTile.classList.remove("off"); R.on = true; setPower("det.off"); powerBtn.disabled = false;
      rToastPos = R.pos; rToastText();
      rToast.classList.add("show"); setTimeout(() => rToast.classList.remove("show"), 2600);
    }
  });

  // =============== demo: languages ===============
  const WORDS = ["Tocando agora", "Now playing", "Sonando ahora", "正在播放"];
  const langWord = $("#langWord"), langPills = [...$$("#langPills span")];
  let li = 0;
  function setLang(i) {
    li = i;
    langWord.textContent = WORDS[i];
    langWord.classList.remove("flip"); void langWord.offsetWidth; langWord.classList.add("flip");
    langPills.forEach((p, k) => p.classList.toggle("on", k === i));
  }
  let langAuto = setInterval(() => setLang((li + 1) % WORDS.length), 2000);
  I.onChange(l => { clearInterval(langAuto); setLang(I.LANGS.indexOf(l)); langAuto = setInterval(() => setLang((li + 1) % WORDS.length), 4000); });
  langPills.forEach((p, k) => { p.style.cursor = "pointer"; p.addEventListener("click", () => { clearInterval(langAuto); setLang(k); langAuto = setInterval(() => setLang((li + 1) % WORDS.length), 4000); }); });

  // =============== commands: typing on Discord ===============
  // [button, what is typed]; the reply comes from I18N (cmd.r), in the same order
  const CMDS = [
    ["/play", "/play noite de neon"],
    ["/playskip", "/playskip maré alta"],
    ["/pause", "/pause"],
    ["/resume", "/resume"],
    ["/skip", "/skip"],
    ["/back", "/back"],
    ["/time", "/time 2:30"],
    ["/queue", "/queue"],
    ["/nowplaying", "/nowplaying"],
    ["/lyrics", "/lyrics"],
    ["/shuffle", "/shuffle"],
    ["/remove", "/remove 3"],
    ["/clear", "/clear"],
    ["/playlist", "/playlist save festa"],
    ["/volume", "/volume 80"],
    ["/loop", "/loop"],
    ["/autoplay", "/autoplay"],
    ["/crossfade", "/crossfade 5"],
    ["/filter", "/filter 8D"],
    ["/stop", "/stop"],
    ["/leave", "/leave"],
    ["/ban", "/ban {who}"],
    ["/unban", "/unban {who}"],
    ["/bans", "/bans"],
    ["/role", "/role"],
    ["/addrole", "/addrole {who} DJ"],
    ["/removerole", "/removerole {who} DJ"],
    ["/help", "/help"],
    ["/voice", "/voice off"],
    ["/voicehelp", "/voicehelp"],
  ];
  const chipsBox = $("#cmdChips"), typed = $("#cmdTyped"), replyTxt = $("#cmdReplyTxt"), replyBox = $("#cmdReply");
  const chips = CMDS.map(([label], i) => {
    const b = document.createElement("button");
    b.className = "cmd-chip"; b.textContent = label;
    b.addEventListener("click", () => { pauseAuto = Date.now(); runCmd(i); });
    chipsBox.appendChild(b); return b;
  });
  let cmdToken = 0, cmdI = 0, pauseAuto = 0, cmdVisible = false;
  new IntersectionObserver(es => { cmdVisible = es[0].isIntersecting; }).observe($(".cmd-demo"));
  async function runCmd(i) {
    const my = ++cmdToken;
    cmdI = i;
    chips.forEach((c, k) => c.classList.toggle("on", k === i));
    const text = CMDS[i][1].replace("{who}", t("cmd.someone")), reply = t("cmd.r")[i];
    typed.textContent = "";
    for (const ch of text) { if (my !== cmdToken) return; typed.textContent += ch; await wait(calm() ? 0 : 45); }
    await wait(300); if (my !== cmdToken) return;
    typed.textContent = "";
    replyTxt.innerHTML = reply;
    replyBox.classList.remove("pop"); void replyBox.offsetWidth; replyBox.classList.add("pop");
  }
  setInterval(() => { if (cmdVisible && Date.now() - pauseAuto > 7000 && !document.hidden) runCmd((cmdI + 1) % CMDS.length); }, 2600);
  chips[0].classList.add("on");
  replyTxt.innerHTML = t("cmd.r")[0];
  I.onChange(() => { replyTxt.innerHTML = t("cmd.r")[cmdI]; });

  // =============== appear on scroll ===============
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    io.unobserve(e.target);
  }), { threshold: 0.15 });
  $$(".reveal").forEach(el => io.observe(el));

  // =============== music when entering the site ===============
  const hint = $(".hint");
  let waiting = false;
  const pill = document.createElement("button");
  pill.className = "listen-pill"; pill.type = "button";
  const pillText = () => {
    pill.innerHTML = '<span class="mini-eq on"><i></i><i></i><i></i><i></i></span> ' + t("hero.pill_wait");
    hint.dataset.i18n = waiting ? "hero.hint_wait" : "hero.hint";
    hint.textContent = t(hint.dataset.i18n);
  };
  pillText();
  document.body.appendChild(pill);
  I.onChange(pillText);
  window.addEventListener("techno:waiting", e => {
    waiting = e.detail;
    pill.classList.toggle("show", e.detail);
    pillText();
  });
  A.autoStart();

  requestAnimationFrame(frame);
})();
