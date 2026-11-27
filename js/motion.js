/* =========================================================
   ALBERTO — motion & interaction
   GSAP + ScrollTrigger + Lenis smooth scrolling.
   Everything degrades gracefully: if the libraries fail to load
   or the visitor prefers reduced motion, content is shown as-is.
   ========================================================= */
$(function () {
  const q = s => document.querySelector(s);
  const qa = s => Array.from(document.querySelectorAll(s));
  const body = document.body;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const G = !!(window.gsap && window.ScrollTrigger) && !reduce;
  if (G) gsap.registerPlugin(ScrollTrigger);
  else document.documentElement.classList.add("no-gsap");

  /* =====================================================
     1. HERO — giant roman-numeral clock (live time) + slider
     ===================================================== */
  const NS = "http://www.w3.org/2000/svg";
  const bigTicks = q("#bigTicks");
  if (bigTicks) for (let i = 0; i < 60; i++) {
    const l = document.createElementNS(NS, "line"), quarter = i % 5 === 0;
    l.setAttribute("x1", 500); l.setAttribute("x2", 500);
    l.setAttribute("y1", 52); l.setAttribute("y2", quarter ? 86 : 70);
    l.setAttribute("class", "big-tick" + (quarter ? " q" : ""));
    l.setAttribute("transform", `rotate(${i * 6} 500 500)`);
    bigTicks.appendChild(l);
  }
  const bH = q("#bigHour"), bM = q("#bigMin"), bS = q("#bigSec");
  const handSet = { p: G ? 0 : 1 }; // 0 → 1 during the intro: hands sweep to the real time
  if (bH) (function drawClock() {
    const d = new Date();
    const s = d.getSeconds() + d.getMilliseconds() / 1000, mi = d.getMinutes() + s / 60, h = (d.getHours() % 12) + mi / 60, p = handSet.p;
    bS.setAttribute("transform", `rotate(${s * 6 * p} 500 500)`);
    bM.setAttribute("transform", `rotate(${mi * 6 * p} 500 500)`);
    bH.setAttribute("transform", `rotate(${h * 30 * p} 500 500)`);
    requestAnimationFrame(drawClock);
  })();

  // slider: 3 slides, auto-advance, click 01 / 02 / 03
  const hTexts = qa(".hv2-text"), hPhotos = qa(".hv2-photo"), hDots = qa("#heroDots button");
  const SLIDE_MS = 6500;
  let slide = 0, elapsed = 0, lastT = performance.now();
  function goSlide(i) {
    slide = (i + hTexts.length) % hTexts.length;
    [hTexts, hPhotos, hDots].forEach(list => list.forEach((el, k) => el.classList.toggle("active", k === slide)));
    hTexts.forEach((t, k) => t.setAttribute("aria-hidden", k !== slide));
    hDots.forEach((d, k) => { if (k !== slide) d.querySelector("i").style.transform = "scaleX(0)"; });
    elapsed = 0;
  }
  hDots.forEach((d, i) => d.addEventListener("click", () => goSlide(i)));
  if (hTexts.length) (function slideTick() {
    const now = performance.now(), paused = body.classList.contains('is-loading') || document.hidden || window.scrollY > window.innerHeight * 0.8;
    if (!paused) elapsed += now - lastT;
    lastT = now;
    const p = Math.min(1, elapsed / SLIDE_MS);
    hDots[slide].querySelector('i').style.transform = 'scaleX(' + p + ')';
    if (p >= 1 && !reduce) goSlide(slide + 1);
    requestAnimationFrame(slideTick);
  })();

  /* =====================================================
     2. SMOOTH SCROLL
     ===================================================== */
  let lenis = null;
  if (G && window.Lenis) {
    lenis = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 1 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    window.__lenis = lenis;
  }
  window.AlbertoScroll = el => {
    const offset = el.id === "home" ? 0 : -60;
    if (lenis) lenis.scrollTo(el, { offset, duration: 1.6, easing: t => 1 - Math.pow(1 - t, 4) });
    else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset, behavior: reduce ? "auto" : "smooth" });
  };
  const stopScroll = () => lenis && lenis.stop(), startScroll = () => lenis && lenis.start();
  ["show.bs.modal", "show.bs.offcanvas"].forEach(ev => document.addEventListener(ev, stopScroll));
  ["hidden.bs.modal", "hidden.bs.offcanvas"].forEach(ev => document.addEventListener(ev, startScroll));
  $(document).on("menu:open", stopScroll).on("menu:close", startScroll);

  /* =====================================================
     3. HEADER: solid on scroll, hides on scroll down,
        switches colour over light/dark sections
     ===================================================== */
  const header = q("#header");
  const themed = qa("[data-theme]");
  const navSections = qa(".nav-a").map(a => q(a.getAttribute("href"))).filter(Boolean);
  let lastY = 0;
  function onScroll() {
    const y = window.scrollY;
    header.classList.toggle("scrolled", y > 40);
    if (!body.classList.contains("menu-open")) header.classList.toggle("hide", y > lastY && y > 400 && !q("#searchBar").classList.contains("open"));
    lastY = y;
    const probe = 40;
    const under = themed.find(s => { const r = s.getBoundingClientRect(); return r.top <= probe && r.bottom > probe; });
    header.classList.toggle("on-light", !!under && under.dataset.theme === "light");
    const active = navSections.filter(s => s.getBoundingClientRect().top < window.innerHeight * 0.4).pop();
    qa(".nav-a").forEach(a => a.classList.toggle("active", !!active && a.getAttribute("href") === "#" + active.id));
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* =====================================================
     4. LIGHTBOX & SERVICE IMAGE (no GSAP needed)
     ===================================================== */
  const lb = $("#lightbox");
  $(".g-item").attr("data-cursor", "Open").on("click", function () {
    const img = $(this).find("img");
    lb.find("img").attr({ src: img.attr("src").replace(/w=\d+/, "w=1800"), alt: img.attr("alt") });
    lb.find("p").text($(this).find("figcaption").text());
    lb.addClass("open").attr("aria-hidden", "false"); stopScroll();
  });
  function closeLb() { lb.removeClass("open").attr("aria-hidden", "true"); startScroll(); }
  lb.on("click", e => { if (e.target.tagName !== "IMG") closeLb(); });
  $(document).on("keydown", e => { if (e.key === "Escape" && lb.hasClass("open")) closeLb(); });

  /* ---------- Fallback: no GSAP / reduced motion ---------- */
  if (!G) {
    body.classList.remove("is-loading");
    qa(".counter").forEach(c => c.textContent = c.dataset.count || c.textContent);
    $(document).on("catalog:rendered", () => {});
    return;
  }

  /* =====================================================
     5. TEXT SPLITTING HELPERS
     ===================================================== */
  function splitChars(el) {
    const text = el.textContent; el.textContent = "";
    [...text].forEach(ch => {
      const w = document.createElement("span"); w.className = "char-wrap";
      const c = document.createElement("span"); c.className = "char"; c.textContent = ch === " " ? " " : ch;
      w.appendChild(c); el.appendChild(w);
    });
    return el.querySelectorAll(".char");
  }
  function splitWords(el) {
    const walk = node => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
            const w = document.createElement("span"); w.className = "w-line";
            const i = document.createElement("span"); i.textContent = part; w.appendChild(i); frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== "BR") walk(n);
      });
    };
    walk(el);
    return el.querySelectorAll(".w-line > span");
  }

  /* =====================================================
     6. PRELOADER → HERO INTRO
     ===================================================== */
  const chars = qa("[data-chars]").flatMap(el => [...splitChars(el)]);
  gsap.set(chars, { yPercent: 115 });
  gsap.set(".hv2-clock svg", { scale: 0.7, rotation: -60, autoAlpha: 0 });
  gsap.set(".hv2-photos", { autoAlpha: 0, xPercent: 6 });
  const HERO_UI = [".header", ".hv2-scroll", ".hv2-dots"];
  gsap.set(HERO_UI, { autoAlpha: 0, y: 24 });

  const count = { v: 0 }, num = q("#loaderNum");
  const loaded = new Promise(res => { if (document.readyState === "complete") res(); else window.addEventListener("load", res); });
  const minTime = new Promise(res => setTimeout(res, 1900));
  const counting = gsap.to(count, { v: 92, duration: 1.9, ease: "power2.inOut", onUpdate: () => num.textContent = String(Math.round(count.v)).padStart(3, "0") });
  gsap.to("#loaderBar", { scaleX: 0.92, duration: 1.9, ease: "power2.inOut" });

  Promise.race([Promise.all([loaded, minTime]), new Promise(r => setTimeout(r, 5000))]).then(() => {
    counting.kill();
    const tl = gsap.timeline();
    tl.to(count, { v: 100, duration: 0.4, ease: "power2.out", onUpdate: () => num.textContent = String(Math.round(count.v)).padStart(3, "0") })
      .to("#loaderBar", { scaleX: 1, duration: 0.4 }, "<")
      .to(".loader-inner", { autoAlpha: 0, y: -30, duration: 0.6, ease: "power2.in" }, "+=0.1")
      .to("#loader", { yPercent: -100, duration: 1.2, ease: "expo.inOut" }, "-=0.15")
      .add(heroIntro, "-=0.75")
      .add(() => { body.classList.remove("is-loading"); ScrollTrigger.refresh(); }, "-=0.2");
  });

  function heroIntro() {
    const tl = gsap.timeline({ onComplete: heroScroll });
    tl.to(chars, { yPercent: 0, duration: 1.5, ease: "expo.out", stagger: 0.035 })
      .to(".hv2-clock svg", { scale: 1, rotation: 0, autoAlpha: 0.62, duration: 2.4, ease: "expo.out" }, 0)
      .to(".hv2-photos", { autoAlpha: 1, xPercent: 0, duration: 1.8, ease: "expo.out" }, 0.1)
      .to(handSet, { p: 1, duration: 2.6, ease: "expo.inOut" }, 0.2)
      .to(HERO_UI, { autoAlpha: 1, y: 0, duration: 1.2, ease: "expo.out", stagger: 0.08 }, 0.5);
  }

  // hero scroll choreography (created after the intro so start values are final)
  function heroScroll() {
    gsap.timeline({ scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.6 } })
      .to(".hv2-texts", { yPercent: -30, autoAlpha: 0, ease: "none" }, 0)
      .to(".hv2-photos", { yPercent: 14, ease: "none" }, 0)
      .to(".hv2-clock svg", { rotation: 45, scale: 1.15, ease: "none" }, 0)
      .to([".hv2-scroll", ".hv2-dots"], { autoAlpha: 0, ease: "none" }, 0);
  }

  // mouse parallax: clock and photo drift in opposite directions
  if (fine) {
    const cx = gsap.quickTo(".hv2-clock svg", "x", { duration: 1.4, ease: "power3.out" });
    const cy = gsap.quickTo(".hv2-clock svg", "y", { duration: 1.4, ease: "power3.out" });
    const px = gsap.quickTo(".hv2-photos", "x", { duration: 1.4, ease: "power3.out" });
    q(".hero").addEventListener("mousemove", e => {
      const x = e.clientX / window.innerWidth - 0.5, y = e.clientY / window.innerHeight - 0.5;
      cx(-x * 40); cy(-y * 30); px(x * 24);
    });
  }

  /* =====================================================
     7. MARQUEE — speeds up and reverses with scroll
     ===================================================== */
  const mq = gsap.to("#marquee", { xPercent: -50, duration: 36, ease: "none", repeat: -1 });
  mq.totalTime(mq.duration() * 200); // room to run backwards
  let mqDir = 1;
  ScrollTrigger.create({
    onUpdate(self) {
      mqDir = self.direction;
      const boost = Math.min(Math.abs(self.getVelocity()) / 250, 6);
      gsap.to(mq, { timeScale: mqDir * (1 + boost), duration: 0.25, overwrite: true,
        onComplete: () => gsap.to(mq, { timeScale: mqDir, duration: 1.2 }) });
    }
  });

  /* =====================================================
     8. TEXT REVEALS
     ===================================================== */
  qa("[data-reveal]").forEach(el => {
    const words = splitWords(el);
    gsap.from(words, { yPercent: 115, rotate: 4, duration: 1.3, ease: "expo.out", stagger: 0.06,
      scrollTrigger: { trigger: el, start: "top 88%" } });
  });
  qa(".label").forEach(el => gsap.from(el, { autoAlpha: 0, x: -24, duration: 1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 92%" } }));
  qa(".sec-sub, .feat-desc, .ed-copy p, .cb-copy p, .about-copy p, .about-sign").forEach(el =>
    gsap.from(el, { autoAlpha: 0, y: 30, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 90%" } }));

  /* =====================================================
     9. IMAGES: clip reveals + parallax
     ===================================================== */
  qa(".img-reveal").forEach(el => {
    const img = el.querySelector("img");
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 82%" } });
    tl.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "expo.inOut" })
      .fromTo(img, { scale: 1.35 }, { scale: 1, duration: 2, ease: "expo.out" }, 0.2);
  });
  qa("[data-speed]").forEach(img => {
    gsap.fromTo(img, { yPercent: -20 }, { yPercent: 0, ease: "none",
      scrollTrigger: { trigger: img.closest("section, .clocks-banner"), start: "top bottom", end: "bottom top", scrub: true } });
  });
  qa(".gal-col").forEach(col => {
    gsap.to(col, { y: +col.dataset.colSpeed || 0, ease: "none",
      scrollTrigger: { trigger: ".gal-cols", start: "top bottom", end: "bottom top", scrub: true } });
  });
  gsap.from(".svc-list li", { y: 40, autoAlpha: 0, duration: 1, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: ".svc-list", start: "top 85%" } });
  gsap.from(".ci-block", { y: 30, autoAlpha: 0, duration: 1, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: ".cinfo", start: "top 85%" } });
  gsap.from(".f-word", { yPercent: 40, autoAlpha: 0, duration: 1.8, ease: "expo.out", scrollTrigger: { trigger: ".f-word", start: "top 95%" } });

  /* =====================================================
     10. HORIZONTAL COLLECTIONS (desktop)
     ===================================================== */
  const mm = gsap.matchMedia();
  mm.add("(min-width: 768px)", () => {
    const pin = q(".hcol-pin");
    const dist = () => Math.max(0, pin.scrollWidth - window.innerWidth);
    gsap.to(pin, { x: () => -dist(), ease: "none",
      scrollTrigger: { trigger: ".hcol", start: "top top", end: () => "+=" + dist(), pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1 } });
  });
  qa(".hpanel").forEach(p => p.setAttribute("data-cursor", "Explore"));

  /* =====================================================
     11. CURSOR, MAGNETIC BUTTONS, SERVICE IMAGE
     ===================================================== */
  if (fine) {
    const cur = q("#cursor"), label = q("#cursorLabel");
    const cx = gsap.quickTo(cur, "x", { duration: 0.35, ease: "power3.out" });
    const cy = gsap.quickTo(cur, "y", { duration: 0.35, ease: "power3.out" });
    window.addEventListener("mousemove", e => { cx(e.clientX); cy(e.clientY); body.classList.add("has-cursor"); });
    document.addEventListener("mouseleave", () => body.classList.remove("has-cursor"));
    document.addEventListener("mouseover", e => {
      const lab = e.target.closest("[data-cursor]");
      const link = e.target.closest("a, button, select, input, textarea, tr[data-id]");
      cur.classList.toggle("is-label", !!lab && !e.target.closest("button"));
      cur.classList.toggle("is-link", !lab && !!link);
      label.textContent = lab ? lab.dataset.cursor : "";
    });

    qa(".magnetic").forEach(el => {
      const mx = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
      const my = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
      el.addEventListener("mousemove", e => {
        const r = el.getBoundingClientRect();
        mx((e.clientX - r.left - r.width / 2) * 0.25); my((e.clientY - r.top - r.height / 2) * 0.35);
      });
      el.addEventListener("mouseleave", () => { mx(0); my(0); });
    });

    const float = q("#svcFloat"), fImg = float.querySelector("img");
    const fx = gsap.quickTo(float, "x", { duration: 0.6, ease: "power3.out" });
    const fy = gsap.quickTo(float, "y", { duration: 0.6, ease: "power3.out" });
    let lastX = 0;
    const fr = gsap.quickTo(float, "rotation", { duration: 0.8, ease: "power3.out" });
    qa("#svcList li").forEach(li => {
      li.addEventListener("mouseenter", () => { fImg.src = li.dataset.img; float.classList.add("show"); });
      li.addEventListener("mouseleave", () => float.classList.remove("show"));
    });
    q("#svcList").addEventListener("mousemove", e => {
      fx(e.clientX + 40); fy(e.clientY - 170); fr(Math.max(-12, Math.min(12, (e.clientX - lastX) * 0.6))); lastX = e.clientX;
    });
  }

  /* ---------- keep ScrollTrigger in sync when the catalogue re-renders ---------- */
  let refreshTimer;
  $(document).on("catalog:rendered", () => { clearTimeout(refreshTimer); refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 250); });
  window.addEventListener("load", () => ScrollTrigger.refresh());
});
