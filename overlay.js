// Techno: the overlay's screenshots, one at a time: arrows, dots, keyboard, swipe, or by themselves
(() => {
  const box = document.querySelector("#ovShow"), dotsBox = document.querySelector("#ovDots");
  const slides = [...box.querySelectorAll(".ov-slide")];
  const EVERY = 5000, AFTER_CLICK = 12000, SWIPE = 40;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  const I = window.I18N;
  let at = 0, next = 0, onScreen = false, startX = null;

  const dots = slides.map((_, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "ov-dot";
    b.addEventListener("click", () => go(i, AFTER_CLICK));
    dotsBox.appendChild(b); return b;
  });
  function names() {
    dots.forEach((b, i) => b.setAttribute("aria-label", `${i + 1}/${slides.length}: ${slides[i].querySelector("b").textContent}`));
  }

  function go(i, pause = EVERY) {
    at = (i + slides.length) % slides.length;
    next = Date.now() + pause;
    slides.forEach((s, k) => { s.classList.toggle("on", k === at); s.setAttribute("aria-hidden", String(k !== at)); });
    dots.forEach((d, k) => { d.classList.toggle("on", k === at); d.setAttribute("aria-current", String(k === at)); });
  }

  document.querySelector("#ovPrev").addEventListener("click", () => go(at - 1, AFTER_CLICK));
  document.querySelector("#ovNext").addEventListener("click", () => go(at + 1, AFTER_CLICK));
  box.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") go(at - 1, AFTER_CLICK);
    if (e.key === "ArrowRight") go(at + 1, AFTER_CLICK);
  });
  box.addEventListener("pointerdown", e => { startX = e.pointerType === "mouse" ? null : e.clientX; });
  box.addEventListener("pointercancel", () => { startX = null; });
  box.addEventListener("pointerup", e => {
    const moved = startX === null ? 0 : e.clientX - startX;
    startX = null;
    if (Math.abs(moved) > SWIPE) go(at + (moved < 0 ? 1 : -1), AFTER_CLICK);
  });

  new IntersectionObserver(es => { onScreen = es[0].isIntersecting; next = Date.now() + EVERY; }, { threshold: 0.4 }).observe(box);
  setInterval(() => {
    const held = box.matches(":hover") || box.querySelector(":focus-visible");
    // like the rest of the page: with "reduced motion" it only moves by itself while the music plays
    if (held || !onScreen || document.hidden || (still.matches && !window.TechnoAudio.isPlaying())) next = Math.max(next, Date.now() + 1500);
    else if (Date.now() >= next) go(at + 1);
  }, 250);

  I.onChange(names); names(); go(0);
})();
