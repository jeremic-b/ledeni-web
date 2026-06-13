/* =========================================================
   LEDOMANIJA — interactions
   Lenis + GSAP ScrollTrigger, takeover map, counters,
   countdown, magnetic UI, custom cursor, order form.
   ========================================================= */
document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const hasGSAP = typeof window.gsap !== "undefined";

  if (hasGSAP) gsap.registerPlugin(ScrollTrigger);

  /* ---------------- Lenis smooth scroll ---------------- */
  let lenis = null;
  if (!reduce && typeof window.Lenis !== "undefined") {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true, wheelMultiplier: 1 });
    window.__lenis = lenis;
    if (hasGSAP) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }

  const scrollTo = (target) => {
    const el = typeof target === "string" ? document.querySelector(target) : target;
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -70, duration: 1.2 });
    else el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (id.length < 2) return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      closeMenu();
      scrollTo(el);
    });
  });

  /* ---------------- Loader (guaranteed reveal) ----------------
     Never gate the site on the rAF ticker alone: a backgrounded tab
     throttles requestAnimationFrame and would leave the loader stuck.
     We reveal on the earliest of: count finished · window load ·
     hard timeout · reduced-motion. */
  const loader = document.getElementById("loader");
  const loaderPct = document.getElementById("loaderPct");
  let revealed = false;
  function revealSite() {
    if (revealed) return;
    revealed = true;
    if (loaderPct) loaderPct.textContent = "100";
    if (loader) loader.classList.add("is-done");
    document.body.classList.add("is-ready");
    if (hasGSAP) { heroIntro(); ScrollTrigger.refresh(); }
  }

  if (hasGSAP && loader && !reduce) {
    const o = { v: 0 };
    gsap.to(o, {
      v: 100, duration: 1.2, ease: "power2.inOut",
      onUpdate: () => { if (loaderPct && !revealed) loaderPct.textContent = Math.round(o.v); },
      onComplete: revealSite,
    });
  }
  // Fallback gates (these fire even when rAF is throttled):
  if (reduce) setTimeout(revealSite, 200);
  if (document.readyState === "complete") setTimeout(revealSite, 400);
  else window.addEventListener("load", () => setTimeout(revealSite, hasGSAP ? 650 : 0));
  setTimeout(revealSite, 3200); // hard ceiling — site always appears

  /* ---------------- Hero intro ---------------- */
  function heroIntro() {
    const hero = document.getElementById("hero");
    if (!hero) return;
    gsap.set(hero.querySelectorAll(".line__in"), { yPercent: 110 });
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.to(hero.querySelectorAll(".hero__title .line__in"), { yPercent: 0, duration: 1.2, stagger: 0.1 }, 0.1)
      .from(".hero__eyebrow", { opacity: 0, y: 18, duration: 0.8 }, 0.2)
      .to(".hero__eyebrow", { opacity: 1, onStart() { this.targets()[0].classList.add("in"); } }, 0.2)
      .to(".hero__sub", { duration: 0.8, onStart() { mark(".hero__sub"); } }, 0.5)
      .to(".hero__cta", { duration: 0.8, onStart() { mark(".hero__cta"); } }, 0.65)
      .to(".hero__stats .reveal", { duration: 0.6, stagger: 0.08, onStart() { document.querySelectorAll(".hero__stats .reveal").forEach((e) => e.classList.add("in")); } }, 0.8);
    function mark(sel) { document.querySelectorAll(sel).forEach((e) => e.classList.add("in")); }
  }

  /* ---------------- Generic reveals ---------------- */
  const hero = document.getElementById("hero");
  if (hasGSAP) {
    gsap.utils.toArray(".reveal").forEach((el) => {
      if (hero && hero.contains(el)) return;
      ScrollTrigger.create({ trigger: el, start: "top 88%", once: true, onEnter: () => el.classList.add("in") });
    });

    // line-mask reveals (non-hero)
    gsap.utils.toArray(".line__in").forEach((el) => {
      if (hero && hero.contains(el)) return;
      gsap.set(el, { yPercent: 110 });
      ScrollTrigger.create({
        trigger: el.closest(".line") || el, start: "top 92%", once: true,
        onEnter: () => gsap.to(el, { yPercent: 0, duration: 1.1, ease: "expo.out" }),
      });
    });
  } else {
    document.querySelectorAll(".reveal").forEach((e) => e.classList.add("in"));
    document.querySelectorAll(".line__in").forEach((e) => (e.style.transform = "none"));
  }

  /* ---------------- Counters ---------------- */
  function runCounter(el) {
    const target = parseFloat(el.getAttribute("data-count"));
    const prefix = el.getAttribute("data-prefix") || "";
    const suffix = el.getAttribute("data-suffix") || "";
    if (isNaN(target)) return;
    if (reduce || !hasGSAP) { el.textContent = prefix + target + suffix; return; }
    const o = { v: 0 };
    gsap.to(o, {
      v: target, duration: 1.6, ease: "power2.out",
      onUpdate: () => { el.textContent = prefix + Math.round(o.v) + suffix; },
    });
  }
  document.querySelectorAll("[data-count]").forEach((el) => {
    if (hasGSAP) ScrollTrigger.create({ trigger: el, start: "top 90%", once: true, onEnter: () => runCounter(el) });
    else runCounter(el);
  });

  /* ---------------- Comparison + thermo bars ---------------- */
  function fillBar(el, pct, glow) {
    if (reduce || !hasGSAP) { el.style.width = pct + "%"; return; }
    gsap.to(el, { width: pct + "%", duration: 1.4, ease: "power3.out" });
  }
  document.querySelectorAll(".cmp__fill").forEach((el) => {
    const w = el.getAttribute("data-w");
    if (hasGSAP) ScrollTrigger.create({ trigger: el, start: "top 92%", once: true, onEnter: () => fillBar(el, w) });
    else el.style.width = w + "%";
  });
  const thermo = document.getElementById("thermoFill");
  if (thermo) {
    if (hasGSAP) ScrollTrigger.create({ trigger: thermo, start: "top 92%", once: true, onEnter: () => fillBar(thermo, 78) });
    else thermo.style.width = "78%";
  }

  /* ---------------- Scroll choreography (subtle parallax) ---------------- */
  if (hasGSAP && !reduce) {
    const heroEl = document.getElementById("hero");
    if (heroEl) {
      const hp = { trigger: heroEl, start: "top top", end: "bottom top", scrub: true };
      gsap.to(".hero__content", { yPercent: -16, opacity: 0.25, ease: "none", scrollTrigger: hp });
      gsap.to("#ice", { yPercent: 14, ease: "none", scrollTrigger: hp });
      gsap.to(".hero__glow", { yPercent: 36, ease: "none", scrollTrigger: hp });
    }

    // campaign giant type drifts apart as it passes
    const campTitle = document.querySelector(".camp__title");
    if (campTitle) {
      const lines = campTitle.querySelectorAll(".line");
      const ct = { trigger: campTitle, start: "top bottom", end: "bottom top", scrub: true };
      if (lines[0]) gsap.fromTo(lines[0], { xPercent: 6 }, { xPercent: -8, ease: "none", scrollTrigger: ct });
      if (lines[1]) gsap.fromTo(lines[1], { xPercent: -6 }, { xPercent: 14, ease: "none", scrollTrigger: ct });
    }

    // section eyebrows float
    gsap.utils.toArray(".eyebrow").forEach((el) => {
      gsap.fromTo(el, { y: 14 }, { y: -14, ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    });

    // footer statement drifts
    const fbig = document.querySelector(".footer__big .line__in");
    if (fbig) gsap.fromTo(fbig, { xPercent: -3 }, { xPercent: 3, ease: "none",
      scrollTrigger: { trigger: ".footer", start: "top bottom", end: "bottom bottom", scrub: true } });
  }

  /* ---------------- Takeover map ---------------- */
  buildMap();
  function buildMap() {
    const grid = document.getElementById("mapGrid");
    if (!grid) return;
    const COLS = 12, ROWS = 8, total = COLS * ROWS;
    // deterministic pseudo-random
    let seed = 7;
    const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    // carve an organic footprint: a few empty cells, scattered hubs
    const emptyIdx = new Set();
    const hubIdx = new Set([14, 42, 69]); // delivery HQs
    while (emptyIdx.size < 12) {
      const i = Math.floor(rnd() * total);
      if (!hubIdx.has(i)) emptyIdx.add(i);
    }
    const bloks = ["1","2","3","4","5","6","7","8","11","11a","19","20","21","22","23","24","25","26","28","29","30","31","32","33","34","37","38","44","45","61","62","63","64","65","70","70a","71","72","8a","13","16","18","43","45a","9","10","12"];
    let bi = 0;
    const cells = [];
    for (let i = 0; i < total; i++) {
      const c = document.createElement("span");
      c.className = "blok";
      if (emptyIdx.has(i)) {
        c.classList.add("is-empty");
      } else if (hubIdx.has(i)) {
        c.dataset.hub = "1";
        c.dataset.blok = bloks[bi++ % bloks.length];
      } else {
        c.dataset.on = "1";
        c.dataset.blok = bloks[bi++ % bloks.length];
      }
      grid.appendChild(c);
      cells.push(c);
    }

    const hint = document.getElementById("mapHint");
    const defaultHint = () => (window.LEDO_I18N ? window.LEDO_I18N.t("cov.hint") : "");
    grid.addEventListener("pointerover", (e) => {
      const c = e.target.closest(".blok");
      if (!c || !hint) return;
      if (c.dataset.hub) hint.textContent = "Blok " + c.dataset.blok + " · " + window.LEDO_I18N.t("cov.hub");
      else if (c.dataset.on) hint.textContent = "Blok " + c.dataset.blok + " · " + window.LEDO_I18N.t("cov.active");
    });
    grid.addEventListener("pointerleave", () => { if (hint) hint.textContent = defaultHint(); });

    // light-up animation on scroll
    const lit = cells.filter((c) => c.dataset.on || c.dataset.hub);
    const covPct = document.getElementById("covPct");
    const covFill = document.getElementById("covFill");
    function ignite() {
      lit.forEach((c, i) => {
        const delay = reduce ? 0 : (i / lit.length) * 1.1;
        setTimeout(() => c.classList.add(c.dataset.hub ? "is-hub" : "is-on"), delay * 1000);
      });
      if (hasGSAP && !reduce) {
        const o = { v: 0 };
        gsap.to(o, { v: 100, duration: 1.5, ease: "power2.out",
          onUpdate: () => { if (covPct) covPct.textContent = Math.round(o.v); if (covFill) covFill.style.width = o.v + "%"; } });
      } else {
        if (covPct) covPct.textContent = "100";
        if (covFill) covFill.style.width = "100%";
      }
    }
    if (hasGSAP) ScrollTrigger.create({ trigger: grid, start: "top 80%", once: true, onEnter: ignite });
    else ignite();
  }

  /* ---------------- Countdown to summer ---------------- */
  const target = new Date(2026, 5, 21, 0, 0, 0).getTime(); // 21 Jun 2026
  const cd = { d: document.getElementById("cd-d"), h: document.getElementById("cd-h"), m: document.getElementById("cd-m"), s: document.getElementById("cd-s") };
  function pad(n) { return String(n).padStart(2, "0"); }
  function tick() {
    let diff = Math.max(0, target - Date.now());
    const d = Math.floor(diff / 86400000); diff -= d * 86400000;
    const h = Math.floor(diff / 3600000); diff -= h * 3600000;
    const m = Math.floor(diff / 60000); diff -= m * 60000;
    const s = Math.floor(diff / 1000);
    if (cd.d) cd.d.textContent = pad(d);
    if (cd.h) cd.h.textContent = pad(h);
    if (cd.m) cd.m.textContent = pad(m);
    if (cd.s) cd.s.textContent = pad(s);
  }
  tick(); setInterval(tick, 1000);

  /* ---------------- Nav scrolled state + progress ---------------- */
  const nav = document.getElementById("nav");
  const progressBar = document.querySelector(".progress__bar");
  function onScroll() {
    const y = window.scrollY || document.documentElement.scrollTop;
    if (nav) nav.classList.toggle("is-scrolled", y > 40);
    if (progressBar) {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    }
  }
  if (lenis) lenis.on("scroll", onScroll);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------------- Active nav link ---------------- */
  if (hasGSAP) {
    ["akcija", "zasto", "pokrivenost", "proizvodi"].forEach((id) => {
      const sec = document.getElementById(id);
      const link = document.querySelector('.nav__links a[href="#' + id + '"]');
      if (!sec || !link) return;
      ScrollTrigger.create({ trigger: sec, start: "top 50%", end: "bottom 50%",
        onToggle: (self) => link.classList.toggle("is-current", self.isActive) });
    });
  }

  /* ---------------- Mobile menu ---------------- */
  const burger = document.getElementById("burger");
  function closeMenu() {
    document.body.classList.remove("menu-open");
    if (lenis) lenis.start();
  }
  if (burger) burger.addEventListener("click", () => {
    const open = document.body.classList.toggle("menu-open");
    if (lenis) open ? lenis.stop() : lenis.start();
  });

  /* ---------------- Marquee ---------------- */
  const marquee = document.getElementById("marquee");
  if (marquee && hasGSAP && !reduce) {
    marquee.innerHTML += marquee.innerHTML; // seamless loop
    gsap.to(marquee, { xPercent: -50, duration: 26, ease: "none", repeat: -1 });
  }

  /* ---------------- Custom cursor ---------------- */
  if (!coarse) {
    const ring = document.querySelector(".cursor");
    const dot = document.querySelector(".cursor-dot");
    const label = document.querySelector(".cursor__label");
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    window.addEventListener("mousemove", (e) => {
      mx = e.clientX; my = e.clientY;
      if (dot) { dot.style.left = mx + "px"; dot.style.top = my + "px"; }
      if (!document.body.classList.contains("cursor-ready")) document.body.classList.add("cursor-ready");
    });
    const loop = () => {
      rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
      if (ring) { ring.style.left = rx + "px"; ring.style.top = ry + "px"; }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
    document.querySelectorAll('a, button, .magnetic, [data-cursor]').forEach((el) => {
      el.addEventListener("mouseenter", () => {
        document.body.classList.add("cursor-hover");
        if (label) label.textContent = el.getAttribute("data-cursor") || "";
      });
      el.addEventListener("mouseleave", () => document.body.classList.remove("cursor-hover"));
    });
  }

  /* ---------------- Magnetic buttons ---------------- */
  if (!coarse && hasGSAP) {
    document.querySelectorAll(".magnetic").forEach((el) => {
      const strength = 0.4;
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * strength;
        const y = (e.clientY - r.top - r.height / 2) * strength;
        gsap.to(el, { x, y, duration: 0.5, ease: "power3.out" });
      });
      el.addEventListener("mouseleave", () => gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1,0.4)" }));
    });
  }

  /* ---------------- Order form ---------------- */
  const form = document.getElementById("orderForm");
  const toast = document.getElementById("toast");
  let toastTimer;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-show"), 4200);
  }
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = (data.get("name") || "").toString().trim();
      const phone = (data.get("phone") || "").toString().trim();
      const block = (data.get("block") || "").toString().trim();
      const T = window.LEDO_I18N ? window.LEDO_I18N.t.bind(window.LEDO_I18N) : (k) => k;
      if (!name || !phone) { showToast(T("order.invalid")); return; }
      const product = (data.get("product") || "").toString();
      const qty = (data.get("qty") || "").toString();
      const message = (data.get("message") || "").toString();
      const subject = encodeURIComponent("Porudžbina leda — " + name + " (" + block + ")");
      const body = encodeURIComponent(
        "Ime: " + name + "\nTelefon: " + phone + "\nBlok / adresa: " + block +
        "\nProizvod: " + product + "\nKoličina: " + qty + " kg\n\n" + message
      );
      showToast(T("order.toast"));
      window.location.href = "mailto:info@ledomanija.rs?subject=" + subject + "&body=" + body;
    });
  }

  /* ---------------- Refresh on full load + lang change ---------------- */
  window.addEventListener("load", () => { if (hasGSAP) ScrollTrigger.refresh(); });
  document.addEventListener("langchange", () => { if (hasGSAP) ScrollTrigger.refresh(); });
});
