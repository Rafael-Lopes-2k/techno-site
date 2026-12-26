// Techno: demos of the "In action" section (Launcher, Now playing, Voice commands and details)
(() => {
  const A = window.TechnoAudio;
  const $ = s => document.querySelector(s);
  const $$ = s => document.querySelectorAll(s);
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const fmt = s => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
  const I = window.I18N, T = I.t; // "t" here is the animations' time
  const comma = x => (I.lang === "pt" || I.lang === "es" ? x.replace(".", ",") : x);
  const NEON = [[62, 226, 236], [124, 108, 255], [236, 92, 200]];
  const neonAt = k => {
    k = Math.max(0, Math.min(1, k));
    const [a, b, t] = k < 0.5 ? [NEON[0], NEON[1], k * 2] : [NEON[1], NEON[2], (k - 0.5) * 2];
    return a.map((v, i) => Math.round(v + (b[i] - v) * t));
  };
  const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
  function fit(cv) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2), w = cv.clientWidth, h = cv.clientHeight;
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
    const ctx = cv.getContext("2d"); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h };
  }
  const seen = new Set();
  const seenIO = new IntersectionObserver(es => es.forEach(e => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target))));
  const watch = el => { seen.add(el); seenIO.observe(el); return el; };

  // =====================================================================
  // 01 · LAUNCHER
  // =====================================================================
  const lw = $("#lw"), lwFrame = $("#lwFrame");
  const scaleBox = document.createElement("div");
  scaleBox.className = "lw-scale";
  const inner = document.createElement("div");
  inner.className = "lw-scale-inner";
  lw.parentNode.insertBefore(scaleBox, lw); scaleBox.appendChild(inner); inner.appendChild(lw);
  const dragHint = document.createElement("p");
  dragHint.className = "lw-drag"; dragHint.dataset.i18n = "lw.drag"; dragHint.textContent = T("lw.drag");
  lwFrame.after(dragHint);
  // shrinks to fit; on a small screen, stops at 60% (readable) and can be dragged sideways
  function scaleLauncher() {
    const fitS = scaleBox.clientWidth / 1100, s = Math.min(1, Math.max(0.6, fitS));
    lw.style.transform = `scale(${s})`;
    inner.style.width = 1100 * s + "px"; inner.style.height = 620 * s + "px";
    scaleBox.style.height = 620 * s + "px";
    scaleBox.classList.toggle("scroll", fitS < 0.6);
    dragHint.hidden = fitS >= 0.6;
  }
  new ResizeObserver(scaleLauncher).observe(scaleBox); scaleLauncher();
  watch(lwFrame);

  const pages = [...$$(".lw-page")], navBtns = [...$$("#lwNav button")];
  let page = "home", userTouched = 0;
  const onEnter = {};
  function goPage(p) {
    page = p;
    pages.forEach(el => el.classList.toggle("on", el.dataset.page === p));
    navBtns.forEach(b => b.classList.toggle("on", b.dataset.page === (p === "perf" ? "settings" : p)));
    onEnter[p] && onEnter[p]();
  }
  navBtns.forEach(b => b.addEventListener("click", () => { userTouched = Date.now(); goPage(b.dataset.page); }));
  $$("[data-goto]").forEach(b => b.addEventListener("click", () => { userTouched = Date.now(); goPage(b.dataset.goto); }));
  lw.addEventListener("pointerdown", () => { userTouched = Date.now(); });
  // automatic tour of the pages while nobody interacts
  const TOUR = ["home", "conn", "roles", "playlists", "perf", "downloads", "logs", "settings", "bots"];
  let tourI = 0;
  setInterval(() => {
    if (!seen.has(lwFrame) || document.hidden || Date.now() - userTouched < 15000) return;
    tourI = (tourI + 1) % TOUR.length; goPage(TOUR[tourI]);
  }, 4200);

  const lwToast = $("#lwToast");
  let toastT;
  function lToast(msg) { lwToast.textContent = msg; lwToast.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => lwToast.classList.remove("show"), 2200); }

  // Home: Start / Stop
  // A single list of bots: Home, Bots and Connections always show the same ones
  const BOTS = [
    { name: "Techno", hue: 0, ch: "ch.games", up: 96, down: 1450 },
    { name: "Techno 2", hue: 110, ch: "ch.study", up: 88, down: 980 },
    { name: "Techno 3", hue: 220, ch: null },
  ];
  const MORE_BOTS = [
    { name: "Techno 4", hue: 300, ch: "ch.karaoke", up: 92, down: 1210 },
    { name: "Techno 5", hue: 40, ch: null },
  ];
  const av = b => `<img src="assets/icon.png" alt=""${b.hue ? ` style="filter:hue-rotate(${b.hue}deg)"` : ""}>`;
  const MASK = "••••••••••••••••••••.••••••.•••••••••••";
  function renderBots(fresh) {
    const homeBox = $("#lwHomeBots");
    homeBox.innerHTML = BOTS.map((b, i) => `<div class="lw-botrow${running ? " on" : ""}">${av(b)}<b>${b.name}</b>${i === 0 ? `<span class="lw-fixo">${T("lw.fixed")}</span>` : ""}<i class="lw-dot"></i></div>`).join("");
    $("#lwBotCount").textContent = BOTS.length === 1 ? T("lw.count_one") : T("lw.count_many", { n: BOTS.length });
    $("#lwTokens").innerHTML = BOTS.map((b, i) => `<div class="lw-token${fresh && i === BOTS.length - 1 ? "" : " still"}">${av(b)}<div><b>${b.name}</b><small>${i === 0 ? T("lw.bot_main") : T("lw.bot_n", { n: i + 1 })}</small></div><span class="lw-mask">${MASK}</span><span class="lw-fbtn">👁</span>${i ? '<span class="lw-fbtn">🗑</span>' : ""}</div>`).join("");
    $("#lwConnRows").innerHTML = BOTS.map(b => `<div class="lw-tr"><span>${av(b)}${b.name}</span>${b.ch ? `<span>🔊 ${T(b.ch)}</span><span class="lw-net" data-up="${b.up}" data-down="${b.down}">↑ ${b.up} kb/s · ↓ ${comma((b.down / 1000).toFixed(1))} Mb/s</span>` : '<span class="lw-dim">—</span><span class="lw-dim">—</span>'}<span class="lw-pill ok">${T("lw.online")}</span></div>`).join("");
  }
  const startBtn = $("#lwStart"), startTxt = $("#lwStartTxt"), status = $("#lwStatus");
  const botRows = () => [...$$("#lwHomeBots .lw-botrow")];
  let running = false, busy = false;
  let stKey = "lw.ready", btnKey = "lw.start";
  const setStatus = (cls, key) => { stKey = key; status.className = "lw-status " + cls; status.querySelector("span").textContent = T(key); };
  const setBtn = key => { btnKey = key; startTxt.textContent = T(key); };
  setStatus("", "lw.ready"); setBtn("lw.start");
  startBtn.addEventListener("click", async () => {
    if (busy) return;
    busy = true;
    if (!running) {
      setStatus("busy", "lw.starting");
      setBtn("lw.starting");
      for (const r of botRows()) { await wait(450); r.classList.add("on"); }
      running = true; startBtn.classList.add("running"); setBtn("lw.stop");
      setStatus("ok", "lw.online"); lToast(T("lw.toast_online"));
    } else {
      setStatus("busy", "lw.stopping");
      for (const r of botRows().reverse()) { await wait(250); r.classList.remove("on"); }
      running = false; startBtn.classList.remove("running"); setBtn("lw.start");
      setStatus("", "lw.ready");
    }
    busy = false;
  });
  // platforms: tested when the Home page opens
  const plats = [...$$("#lwPlats span")];
  async function testPlats() {
    plats.forEach(p => { p.classList.remove("done"); p.classList.add("testing"); });
    for (const p of plats) { await wait(350 + Math.random() * 500); p.classList.remove("testing"); p.classList.add("done"); }
  }
  plats.forEach(p => p.addEventListener("click", async () => { p.classList.remove("done"); p.classList.add("testing"); await wait(700); p.classList.remove("testing"); p.classList.add("done"); }));
  onEnter.home = testPlats;
  testPlats();

  // Bots: add
  $("#lwAddBot").addEventListener("click", () => {
    const n = MORE_BOTS.shift();
    if (!n) { lToast(T("lw.limit")); return; }
    BOTS.push(n); renderBots(true);
    const list = $("#lwTokens"); list.scrollTop = list.scrollHeight;
    lToast(T("lw.added", { name: n.name }));
  });
  renderBots(false);

  // Connections: live traffic
  let totalMB = 148;
  setInterval(() => {
    if (page !== "conn") return;
    $$(".lw-net[data-up]").forEach(el => {
      const up = +el.dataset.up + Math.round(Math.random() * 20 - 10), down = (+el.dataset.down + Math.random() * 600 - 300) / 1000;
      el.textContent = `↑ ${up} kb/s · ↓ ${comma(down.toFixed(1))} Mb/s`;
    });
    totalMB += 0.3 + Math.random() * 0.2;
    $("#lwTotal").textContent = comma(totalMB.toFixed(1)) + " MB";
  }, 1000);

  // Settings: switches
  $$(".lw-switch").forEach(s => s.addEventListener("click", () => { s.classList.toggle("on"); lToast(T("lw.saved")); }));

  // Performance: measures on entry
  onEnter.perf = async () => {
    const g = $("#lwGauge"), gt = $("#lwGaugeTxt"), v = $("#lwVerdict");
    g.style.strokeDashoffset = 157; gt.textContent = "…"; v.className = "lw-verdict"; v.dataset.i18n = "lw.measuring"; v.textContent = T("lw.measuring"); gt.removeAttribute("data-i18n");
    $$(".lw-meter .lw-bar i").forEach(i => (i.style.width = 0));
    await wait(250);
    $$(".lw-meter .lw-bar i").forEach((i, k) => setTimeout(() => (i.style.width = i.dataset.v + "%"), k * 350));
    await wait(1100);
    g.style.strokeDashoffset = 157 * (1 - 0.86); gt.dataset.i18n = "lw.gauge_good"; gt.textContent = T("lw.gauge_good");
    await wait(900);
    v.className = "lw-verdict ok"; v.dataset.i18n = "lw.verdict"; v.textContent = T("lw.verdict");
  };

  // Roles: clickable permission grid
  const PERMS = [["perm.sec_music", ["perm.play", "perm.pause", "perm.skip", "perm.back", "perm.filter"]], ["perm.sec_queue", ["perm.shuffle", "perm.remove", "perm.clear", "perm.save"]], ["perm.sec_mod", ["perm.ban", "perm.assign"]]];
  const NO_VOTE = ["perm.save", "perm.assign"]; // as in Techno: a moderator's decision does not go to a vote
  const ROLE_DEFAULT = {
    todos: ["allow", "allow", "vote", "vote", "deny", "allow", "deny", "deny", "deny", "deny", "deny"],
    admin: Array(11).fill("allow"),
    mod: Array(11).fill("allow"),
    membro: ["allow", "allow", "vote", "vote", "deny", "vote", "deny", "deny", "deny", "deny", "deny"],
  };
  const ROLE_EMOJI = { todos: "👥", admin: "👑", mod: "🛡️", membro: "🎵" };
  let role = "mod";
  function renderPerms() {
    const box = $("#lwPerms");
    if (role === "block") {
      box.innerHTML = `<div class="lw-perm-h">${T("perm.blocked_h")}</div><div class="lw-perm">🚫 Troll123 <small style="color:#8E8BB8">${T("perm.blocked_left")}</small></div><div class="lw-perm" style="color:#8E8BB8">${T("perm.blocked_info")}</div>`;
      $("#lwPreview").innerHTML = T("perm.blocked_prev");
      return;
    }
    let k = 0, html = "";
    for (const [sec, items] of PERMS) {
      html += `<div class="lw-perm-h">${T(sec)}</div>`;
      for (const it of items) {
        const v = ROLE_DEFAULT[role][k];
        html += `<div class="lw-perm"><span>${T(it)}</span><div class="lw-seg" data-k="${k}">${["allow", "vote", "deny"].filter(o => o !== "vote" || !NO_VOTE.includes(it)).map(o => `<button data-v="${o}" class="${o === v ? "on" : ""}">${T("perm." + o)}</button>`).join("")}</div></div>`;
        k++;
      }
    }
    box.innerHTML = html;
    $("#lwPreview").innerHTML = T("perm.preview", { who: ROLE_EMOJI[role] });
    box.querySelectorAll(".lw-seg button").forEach(b => b.addEventListener("click", () => {
      const seg = b.parentNode; ROLE_DEFAULT[role][+seg.dataset.k] = b.dataset.v;
      seg.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
      lToast(T("perm.saved"));
    }));
  }
  $$("#lwRoleList li").forEach(li => li.addEventListener("click", () => {
    role = li.dataset.role; $$("#lwRoleList li").forEach(x => x.classList.toggle("on", x === li)); renderPerms();
  }));
  renderPerms();

  // Playlists: the ones saved in the server
  const SAVED = [{ n: 24, kind: "lw.pl_queue", who: "Ana" }, { n: 58, kind: "lw.pl_link", who: "Leo" }, { n: 31, kind: "lw.pl_queue", who: "Bia" }];
  const renderPlaylists = () => {
    $("#lwPlList").innerHTML = SAVED.map((p, i) => `<div class="lw-pl"><span class="lw-pl-ico">🎶</span><div><b>${T("det.pl_names")[i]}</b><small>${T(p.kind)} · ${T("lw.pl_by", { who: p.who })}</small></div><small>${T("np.songs_many", { n: p.n })}</small><span class="lw-fbtn">🗑</span></div>`).join("");
  };
  renderPlaylists();

  // Downloads: moving bar
  let dl = 18;
  setInterval(() => {
    if (page !== "downloads") return;
    dl = dl >= 100 ? 0 : Math.min(100, dl + 3 + Math.random() * 3);
    $("#lwDl1").style.width = dl + "%";
    const left = Math.max(0, Math.round((100 - dl) / 2.2));
    $("#lwDl1s").textContent = dl >= 100 ? T("dl.ready") : T("dl.speed", { s: comma((10 + Math.random() * 5).toFixed(1)), n: left });
    $("#lwDl1s").classList.toggle("ok", dl >= 100);
  }, 600);

  // Logs: lines arriving
  const LOG_KIND = ["i", "i", "ok", "i", "i", "i", "w", "ok", "i", "i", "ok", "i"];
  let logI = 0;
  const logBox = $("#lwLog");
  const logHTML = (n, time) => { const k = LOG_KIND[n]; return `<span class="t">${time}</span> <span class="${k}">${T(k === "w" ? "log.warnTag" : "log.info")}</span> ${T("log.lines")[n]}`; };
  function addLog() {
    const n = logI++ % LOG_KIND.length, time = new Date().toTimeString().slice(0, 8);
    const line = document.createElement("div");
    line.dataset.n = n; line.dataset.time = time;
    line.innerHTML = logHTML(n, time);
    logBox.appendChild(line);
    while (logBox.children.length > 22) logBox.firstChild.remove();
  }
  for (let i = 0; i < 12; i++) addLog();
  setInterval(() => { if (page === "logs") addLog(); }, 900);

  // =====================================================================
  // 02 · NOW PLAYING
  // =====================================================================
  const SONGS = [
    { t: "Noite de Neon", a: "Synth Wave Club", d: 228, c: ["#2A1F6B", "#E25BC6"] },
    { t: "Pista Infinita", a: "DJ Aurora", d: 201, c: ["#6C3FD1", "#3EE2EC"] },
    { t: "Batida do Norte", a: "Os Graves", d: 245, c: ["#C2410C", "#FBBF24"] },
    { t: "Luz da Cidade", a: "Lo-Fi Kids", d: 187, c: ["#1D8FB8", "#3EE2EC"] },
    { t: "Maré Alta", a: "Costa Sul", d: 213, c: ["#15803D", "#4ADE80"] },
  ];
  const WHO = ["🛡️ @Ana", "👑 @Leo", "🎵 @Bia", "🎵 @Rui"];
  const LOOP_NEXT = { off: "faixa", faixa: "fila", fila: "off" }, LOOP_KEY = { off: "np.loop_off", faixa: "np.loop_track", fila: "np.loop_queue" };
  const spaced = s => s.split(" ").map(w => [...w].join(" ")).join("   ");
  const N = { i: 0, pos: 84, paused: false, vol: 80, loop: "off", auto: true, q: 12, stopped: false, as: "admin" };
  const el = id => document.getElementById(id);
  const np2 = el("np2");
  function flash(id) { const s = el(id); s.classList.remove("flash"); void s.offsetWidth; s.classList.add("flash"); setTimeout(() => s.classList.remove("flash"), 600); }
  function renderNP() {
    const s = SONGS[N.i];
    el("npTitle").textContent = s.t; el("npArtist").textContent = s.a; el("npDur").textContent = fmt(s.d);
    el("npWho").textContent = WHO[N.i % WHO.length];
    el("npThumb").style.setProperty("--c1", s.c[0]); el("npThumb").style.setProperty("--c2", s.c[1]);
    el("npQ").textContent = N.q ? (N.q === 1 ? T("np.songs_one") : T("np.songs_many", { n: N.q })) : T("np.empty");
    el("npVol").textContent = N.vol + "%"; el("npLoop").textContent = T(LOOP_KEY[N.loop]); el("npAuto").textContent = T(N.auto ? "np.on" : "np.off");
    np2.classList.toggle("paused", N.paused);
    el("npHeader").textContent = N.paused ? "⏸️ " + spaced(T("np.paused")) : "🎧 " + spaced(T("np.playing"));
    renderProg();
  }
  function renderProg() {
    const s = SONGS[N.i], f = Math.round(12 * N.pos / s.d);
    el("npBar").textContent = "▰".repeat(f) + "▱".repeat(12 - f);
    el("npTime").textContent = `${fmt(N.pos)} / ${fmt(s.d)}`;
  }
  function nextSong(d = 1) { N.i = (N.i + d + SONGS.length) % SONGS.length; N.pos = 0; renderNP(); }
  setInterval(() => {
    if (N.paused || N.stopped) return;
    N.pos++;
    if (N.pos >= SONGS[N.i].d) { if (N.loop === "faixa") N.pos = 0; else nextSong(); }
    renderProg();
  }, 1000);
  const reply = el("npReply"), replyTxt = el("npReplyTxt");
  let replyT;
  function say(html, keep) {
    reply.hidden = false; replyTxt.innerHTML = html;
    reply.style.animation = "none"; void reply.offsetWidth; reply.style.animation = "";
    clearTimeout(replyT); if (!keep) replyT = setTimeout(() => (reply.hidden = true), 3200);
  }
  // voting (when whoever clicks is a Member and the action is "by vote")
  let voting = false;
  async function vote(action, run) {
    if (voting) { say(T("vote.busy")); return; }
    voting = true;
    const need = 3; let yes = 1;
    const draw = () => {
      replyTxt.innerHTML = `<div class="vote"><b>${T("vote.title", { action: T("vote." + action) })}</b><div>${T("vote.body", { action: T("vote." + action + "_v"), song: SONGS[N.i].t, need })}</div><div class="vote-bar"><i style="width:${yes / need * 100}%"></i></div><div>✅ ${yes}/${need}</div><div class="vote-btns"><button class="y">${T("vote.yes")}</button><button class="n">${T("vote.no")}</button></div></div>`;
      replyTxt.querySelector(".y").onclick = () => say(T("vote.already"), true);
      replyTxt.querySelector(".n").onclick = () => say(T("vote.opener"), true);
    };
    reply.hidden = false; clearTimeout(replyT); draw();
    for (const who of ["Ana", "Leo"]) { await wait(1100); yes++; draw(); replyTxt.querySelector(".vote div").insertAdjacentHTML("afterend", `<div style="color:#3DDC97;font-size:.8rem">${T("vote.voted", { who })}</div>`); }
    await wait(700);
    say(T("vote.ok", { yes, need }));
    run(); voting = false;
  }
  const ACTIONS = {
    prev: () => { N.stopped = false; if (N.pos > 3) { N.pos = 0; renderProg(); say(T("np.r_start")); } else { nextSong(-1); say(T("np.r_back", { song: SONGS[N.i].t })); } },
    pause: () => { N.paused = !N.paused; N.stopped = false; renderNP(); say(T(N.paused ? "np.r_pause" : "np.r_resume")); },
    stop: () => { N.stopped = true; N.pos = 0; renderProg(); say(T("np.r_stop")); N.q = 0; renderNP(); },
    next: () => { N.stopped = false; nextSong(); N.q = Math.max(0, N.q - 1); renderNP(); say(T("np.r_next", { song: SONGS[N.i].t })); },
    loop: () => { N.loop = LOOP_NEXT[N.loop]; renderNP(); flash("npLoop"); say(T("np.r_loop", { mode: T(LOOP_KEY[N.loop]).toLowerCase() })); },
    voldown: () => { N.vol = Math.max(0, N.vol - 10); renderNP(); flash("npVol"); },
    volup: () => { N.vol = Math.min(100, N.vol + 10); renderNP(); flash("npVol"); },
    shuffle: () => say(T("np.r_shuffle")),
    auto: () => { N.auto = !N.auto; renderNP(); flash("npAuto"); say(T(N.auto ? "np.r_auto_on" : "np.r_auto_off")); },
    queue: () => say(`<b>${T("np.r_queue")}</b><br>${SONGS.map((s, k) => `<code>${k + 1}.</code> ${s.t} <code>[${fmt(s.d)}]</code>`).slice(1).join("<br>")}`),
  };
  const VOTE_FOR_MEMBER = { next: "skip", prev: "back", shuffle: "shuffle" };
  const DENY_FOR_MEMBER = { stop: true };
  $$(".np2-btns button").forEach(b => b.addEventListener("click", () => {
    const a = b.dataset.a;
    if (N.as === "membro" && DENY_FOR_MEMBER[a]) { say(T("np.r_deny")); return; }
    if (N.as === "membro" && VOTE_FOR_MEMBER[a]) { vote(VOTE_FOR_MEMBER[a], ACTIONS[a]); return; }
    ACTIONS[a]();
  }));
  $$("#roleSwitch button").forEach(b => b.addEventListener("click", () => {
    N.as = b.dataset.as; $$("#roleSwitch button").forEach(x => x.classList.toggle("on", x === b));
  }));
  // highlight parts of the card when hovering over the explanations
  $$("#callouts li").forEach(li => {
    const z = $(`[data-zone="${li.dataset.hl}"]`);
    li.addEventListener("mouseenter", () => z && z.classList.add("hl"));
    li.addEventListener("mouseleave", () => z && z.classList.remove("hl"));
  });
  renderNP();

  // the song's "GIF": an animated scene that dances to the beat
  const gif = watch(el("npGif"));
  function drawGif(t, beat) {
    const { ctx, w, h } = fit(gif);
    const s = SONGS[N.i];
    const g = ctx.createLinearGradient(0, 0, w, h); g.addColorStop(0, s.c[0]); g.addColorStop(1, "#0B0D16");
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    const spec = A.spectrum(32), paused = N.paused || N.stopped;
    // stage lights
    for (let k = 0; k < 3; k++) {
      const x = w * (0.2 + k * 0.3) + Math.sin(t * (1 + k * 0.3)) * 40;
      const lg = ctx.createRadialGradient(x, 0, 0, x, 0, h * 1.2);
      lg.addColorStop(0, rgba(neonAt(k / 2), paused ? 0.12 : 0.28 + beat * 0.3)); lg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = lg; ctx.fillRect(0, 0, w, h);
    }
    // dance floor: bars
    const n = 32, bw = w / n;
    for (let i = 0; i < n; i++) {
      const v = paused ? 0.05 : spec[Math.abs(i - n / 2) * 2 % 32];
      const bh = v * h * 0.7;
      ctx.fillStyle = rgba(neonAt(i / n), 0.85);
      ctx.fillRect(i * bw + 2, h - bh, bw - 4, bh);
    }
    // mascot jumping in the middle
    const img = gifImg;
    if (img.complete) {
      const size = h * 0.55 * (1 + (paused ? 0 : beat * 0.12));
      const y = h * 0.42 - (paused ? 0 : Math.abs(Math.sin(t * Math.PI * (A.BPM / 60))) * 10);
      ctx.drawImage(img, w / 2 - size / 2, y - size / 2, size, size);
    }
  }
  const gifImg = new Image(); gifImg.src = "assets/icon.png";

  // =====================================================================
  // 03 · VOICE COMMANDS
  // =====================================================================
  // the text comes from the current language; only each phrase's details live here
  const PHRASES = [{}, {}, {}, {}, { list: true }, { pick: 1 }, {}, {}, {}];
  const phrase = i => { const [say, act] = T("vs.phrases")[i]; return { ...PHRASES[i], say, act: act.replace("{pick}", T("vs.results")[1]) }; };
  const phrasesBox = $("#phrases"), sayBox = $("#vsSay"), pipe = [...$$("#vsPipe li")], result = $("#vsResult");
  const youU = $('.vs-user[data-u="you"]'), botU = $('.vs-user[data-u="bot"]');
  let vBusy = false, vPhase = "idle", vAuto = true;
  const btns = PHRASES.map((_, i) => {
    const b = document.createElement("button"); b.textContent = "“" + phrase(i).say + "”";
    b.addEventListener("click", () => { vAuto = false; runPhrase(i); });
    phrasesBox.appendChild(b); return b;
  });
  async function runPhrase(i) {
    if (vBusy) return;
    vBusy = true;
    const p = phrase(i);
    btns.forEach((b, k) => { b.classList.toggle("on", k === i); b.disabled = true; });
    pipe.forEach(li => li.classList.remove("on", "done"));
    if (!p.pick) result.innerHTML = "";
    // 1. listening: you speak
    vPhase = "listen"; youU.classList.add("talk"); pipe[0].classList.add("on");
    sayBox.innerHTML = '“<span id="vsTxt"></span>”<span class="caret2"></span>';
    const txt = $("#vsTxt");
    for (const ch of p.say) { txt.textContent += ch; await wait(48); }
    youU.classList.remove("talk"); pipe[0].classList.replace("on", "done");
    // 2. understanding
    pipe[1].classList.add("on"); await wait(650); pipe[1].classList.replace("on", "done");
    sayBox.querySelector(".caret2")?.remove();
    // 3. doing
    pipe[2].classList.add("on"); await wait(350);
    if (p.pick !== undefined && result.querySelector("ol")) {
      result.querySelectorAll("ol li").forEach((li, k) => li.classList.toggle("pick", k === p.pick));
      await wait(500);
    }
    result.innerHTML = `<div class="res">${p.act}${p.list ? `<ol>${T("vs.results").map(r => `<li>${r}</li>`).join("")}</ol>` : ""}</div>`;
    pipe[2].classList.replace("on", "done");
    // 4. answering out loud (the music gets quieter)
    vPhase = "speak"; pipe[3].classList.add("on"); botU.classList.add("talk");
    await wait(Math.max(1200, p.act.replace(/<[^>]+>/g, "").length * 45));
    botU.classList.remove("talk"); pipe[3].classList.replace("on", "done");
    vPhase = "idle";
    btns.forEach(b => (b.disabled = false));
    vBusy = false;
  }
  const vcFrame = watch($(".vc-frame"));
  let autoI = 0;
  setInterval(() => { if (vAuto && seen.has(vcFrame) && !vBusy && !document.hidden) runPhrase(autoI++ % PHRASES.length); }, 5200);

  // mixer: music (gets quieter when the bot speaks) and the bot voice
  const mxMusic = watch($("#mxMusic")), mxBot = watch($("#mxBot"));
  let duck = 1;
  const botLv = new Array(36).fill(0);
  function drawMixer(t, beat) {
    duck += ((vPhase === "speak" ? 0.3 : 1) - duck) * 0.08;
    const spec = A.spectrum(36);
    const draw = (cv, vals, color) => {
      const { ctx, w, h } = fit(cv); ctx.clearRect(0, 0, w, h);
      const n = vals.length, bw = w / n;
      for (let i = 0; i < n; i++) {
        const bh = Math.max(2, vals[i] * h);
        ctx.fillStyle = typeof color === "function" ? color(i / n) : color;
        ctx.fillRect(i * bw + 1, (h - bh) / 2, bw - 2, bh);
      }
    };
    draw(mxMusic, spec.map(v => Math.min(1, v * 1.3) * duck), k => rgba(neonAt(k), 0.9));
    for (let i = 0; i < botLv.length; i++) {
      const target = vPhase === "speak" ? 0.2 + Math.random() * 0.8 * Math.sin((i / botLv.length) * Math.PI) : 0.04;
      botLv[i] += (target - botLv[i]) * 0.3;
    }
    draw(mxBot, botLv, "rgba(35,165,90,.9)");
  }

  // =====================================================================
  // NEW DETAILS: sharing and takes care of itself
  // =====================================================================
  const shareBtn = $("#shareBtn"), shareCode = $("#shareCode");
  shareBtn.addEventListener("click", async () => {
    if (shareBtn.disabled) return;
    shareBtn.disabled = true; shareCode.classList.remove("ok"); shareCode.textContent = "";
    const code = "TECHNO-CONFIG-" + btoa(JSON.stringify({ g: "servidor", b: 3, v: 1, x: Math.random().toString(36).slice(2) })).slice(0, 54) + "…";
    for (const ch of code) { shareCode.textContent += ch; await wait(14); }
    shareCode.classList.add("ok");
    shareBtn.dataset.i18n = "det.copied"; shareBtn.textContent = T("det.copied");
    await wait(2200); shareBtn.dataset.i18n = "det.copy"; shareBtn.textContent = T("det.copy"); shareBtn.disabled = false;
  });
  const heal = [...$$("#heal li")];
  let hI = 0;
  setInterval(() => {
    if (document.hidden) return;
    heal.forEach((li, k) => { li.classList.toggle("on", k === hI); li.classList.toggle("done", k < hI); });
    hI = (hI + 1) % (heal.length + 1);
  }, 1100);

  // =====================================================================
  // DETAILS: lyrics, filters, saved playlists and songs from the PC
  // =====================================================================
  let lyPage = 0;
  function renderLyrics() {
    const all = T("det.lyrics_pages");
    $("#lyTxt").innerHTML = all[lyPage]; $("#lyNum").textContent = `${lyPage + 1}/${all.length}`;
    $("#lyPrev").disabled = lyPage === 0; $("#lyNext").disabled = lyPage === all.length - 1;
  }
  $("#lyPrev").addEventListener("click", () => { lyPage--; renderLyrics(); });
  $("#lyNext").addEventListener("click", () => { lyPage++; renderLyrics(); });

  const flat = i => 55 + 25 * Math.sin(i * 1.3);
  const FILTER_BARS = { off: flat, "8d": flat, bass: i => 90 - i * 5 + 8 * Math.sin(i * 1.3), treble: i => 15 + i * 5 + 8 * Math.sin(i * 1.3) };
  let filter = "bass";
  const fxBars = $("#fxBars");
  fxBars.innerHTML = "<i></i>".repeat(16);
  function renderFilter() {
    [...fxBars.children].forEach((b, i) => { b.style.height = FILTER_BARS[filter](i) + "%"; });
    fxBars.classList.toggle("spin", filter === "8d");
    $("#fxTxt").textContent = T(`det.f_${filter}_d`);
    $$("#fxBtns button").forEach(b => { b.classList.toggle("on", b.dataset.f === filter); b.setAttribute("aria-pressed", b.dataset.f === filter); });
  }
  $$("#fxBtns button").forEach(b => b.addEventListener("click", () => { filter = b.dataset.f; renderFilter(); }));

  // pick lists (saved playlists and songs from the folder): clicking shows the bot's reply
  const LOCAL = [["Trilha da Madrugada", "3:12"], ["Ensaio na Garagem", "4:40"], ["Vinil do Vovô", "2:58"]];
  function picker(list, ok, icon, rows, answer) {
    let sel = 0;
    const render = () => {
      list.innerHTML = rows().map(([name, note], i) => `<button class="${i === sel ? "on" : ""}">${icon} <b>${name}</b><small>${note}</small></button>`).join("");
      ok.innerHTML = answer(rows()[sel]);
      [...list.children].forEach((b, i) => b.addEventListener("click", () => { sel = i; render(); }));
    };
    return render;
  }
  const renderPl = picker($("#plList"), $("#plOk"), "🎶", () => T("det.pl_names").map((n, i) => [n, SAVED[i].n]), ([name, n]) => T("det.pl_ok", { name, n }));
  const renderLocal = picker($("#localList"), $("#localOk"), "📁", () => LOCAL, ([name]) => T("det.local_ok", { name }));
  const renderDetails = () => { renderLyrics(); renderFilter(); renderPl(); renderLocal(); };

  // =====================================================================
  // language change: redoes what the JS wrote, without reloading (the music keeps playing)
  // =====================================================================
  function relang() {
    $("#lwLangSel").textContent = I.NAMES[I.lang] + " ⌄";
    renderBots(false);
    setStatus(status.className.replace("lw-status", "").trim(), stKey); setBtn(btnKey);
    renderPerms(); renderPlaylists(); renderDetails();
    logBox.querySelectorAll("div[data-n]").forEach(d => { d.innerHTML = logHTML(+d.dataset.n, d.dataset.time); });
    if (!$("#lwDl1s").classList.contains("ok")) $("#lwDl1s").textContent = T("dl.speed", { s: comma("12.4"), n: 40 });
    $("#lwTotal").textContent = comma(totalMB.toFixed(1)) + " MB";
    renderNP();
    if (!reply.hidden) reply.hidden = true;
    btns.forEach((b, i) => { b.textContent = "“" + phrase(i).say + "”"; });
    if (!vBusy) { sayBox.innerHTML = `<span class="vs-q">${T("vs.pick")}</span>`; result.innerHTML = ""; }
  }
  I.onChange(relang);
  relang();

  // =====================================================================
  // frame by frame (only what is on screen)
  // =====================================================================
  function frame(now) {
    const t = now / 1000, beat = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--beat")) || 0;
    if (seen.has(gif)) drawGif(t, beat);
    if (seen.has(mxMusic) || seen.has(mxBot)) drawMixer(t, beat);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
