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
     1. HERO — watch slider on the marble stand
     (entrance animation is CSS, see style.css "HERO — showroom")
     ===================================================== */
  const hWatches = qa(".h6-watch"), hCap = q("#h6Caption"), hNum = q("#h6Num");
  const CAPTIONS = ["Rolex Datejust · White Dial", "Rolex Submariner · Two-Tone", "Rolex Submariner · Black Dial", "Rolex Datejust · Diamond Dial", "IWC Open Heart · Cream Dial"];
  let hIdx = 0, hTimer = null;
  function showWatch(i) {
    const prev = hIdx;
    hIdx = (i + hWatches.length) % hWatches.length;
    if (hIdx !== prev) {
      hWatches.forEach(w => w.classList.remove("intro", "out"));
      hWatches[prev].classList.add("out");
      setTimeout(() => hWatches[prev].classList.remove("out"), 1300);
    }
    hWatches.forEach((w, k) => w.classList.toggle("active", k === hIdx));
    if (hCap) { hCap.style.opacity = 0; setTimeout(() => { hCap.textContent = CAPTIONS[hIdx]; hCap.style.opacity = 1; }, 350); }
    if (hNum) hNum.textContent = String(hIdx + 1).padStart(2, "0") + " / " + String(hWatches.length).padStart(2, "0");
    startAuto();
  }
  function startAuto() {
    clearInterval(hTimer);
    if (!reduce) hTimer = setInterval(() => showWatch(hIdx + 1), 6000);
  }
  if (hWatches.length) {
    q("#h6Prev").addEventListener("click", () => showWatch(hIdx - 1));
    q("#h6Next").addEventListener("click", () => showWatch(hIdx + 1));
  }
  // the watch tilts gently towards the mouse
  const hStage = q("#h6Stage"), hTilt = q(".h6-watches");
  if (hStage && fine && !reduce) {
    q(".hero").addEventListener("mousemove", e => {
      const r = hStage.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      hTilt.style.setProperty("--rx", (x * 14).toFixed(2) + "deg");
      hTilt.style.setProperty("--ry", (-y * 10).toFixed(2) + "deg");
    });
    q(".hero").addEventListener("mouseleave", () => { hTilt.style.setProperty("--rx", "0deg"); hTilt.style.setProperty("--ry", "0deg"); });
  }
  // stats count up once the hero is shown
  function countStats() {
    qa(".h6-stats b[data-to]").forEach(el => {
      const to = +el.dataset.to, suf = el.dataset.suffix || "", t0 = performance.now(), dur = 1600;
      (function step(now) {
        const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        el.textContent = Math.round(to * e) + suf;
        if (k < 1) requestAnimationFrame(step);
      })(t0);
    });
  }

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
  // instant jump used when a new page is shown (top of page, or a section inside it)
  window.AlbertoJump = el => {
    const top = el ? Math.max(0, el.getBoundingClientRect().top + window.scrollY - 70) : 0;
    if (lenis) { lenis.resize && lenis.resize(); lenis.scrollTo(top, { immediate: true, force: true }); }
    window.scrollTo(0, top);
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
  let lastY = 0;
  function onScroll() {
    const y = window.scrollY;
    header.classList.toggle("scrolled", y > 40);
    if (!body.classList.contains("menu-open")) header.classList.toggle("hide", y > lastY && y > 400 && !q("#searchBar").classList.contains("open"));
    lastY = y;
    const probe = 40;
    const under = themed.find(s => { const r = s.getBoundingClientRect(); return r.top <= probe && r.bottom > probe; });
    header.classList.toggle("on-light", !!under && under.dataset.theme === "light");
    // the active menu item follows the current page (set in app.js), not the scroll position
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  $(document).on("page:change", () => { header.classList.remove("hide"); requestAnimationFrame(onScroll); });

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
    q("#loader").classList.add("ld-done");
    qa(".h6-stats b[data-to]").forEach(el => el.textContent = el.dataset.to + (el.dataset.suffix || ""));
    startAuto();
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
  const HERO_UI = [".header"];
  gsap.set(HERO_UI, { autoAlpha: 0, y: 24 });

  // logo reveal plays in CSS (~2.4 s); open once the page has loaded too
  const loaded = new Promise(res => { if (document.readyState === "complete") res(); else window.addEventListener("load", res); });
  const minTime = new Promise(res => setTimeout(res, 2600));
  Promise.race([Promise.all([loaded, minTime]), new Promise(r => setTimeout(r, 6000))]).then(() => {
    const L = q("#loader");
    L.classList.add("ld-open");
    setTimeout(() => { body.classList.remove("is-loading"); heroIntro(); ScrollTrigger.refresh(); setTimeout(revealVisible, 300); }, 450);
    setTimeout(() => L.classList.add("ld-done"), 1300);
  });

  function heroIntro() {
    // the hero text and photos animate in with CSS once is-loading is removed
    gsap.timeline()
      .to(chars, { yPercent: 0, duration: 1.5, ease: "expo.out", stagger: 0.035 })
      .to(HERO_UI, { autoAlpha: 1, y: 0, duration: 1.2, ease: "expo.out", stagger: 0.08 }, 0.6);
    setTimeout(countStats, 700);
    setTimeout(startAuto, 1500);
    setTimeout(() => qa(".h6-watch.intro").forEach(w => w.classList.remove("intro")), 2300);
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
    // gold ring trails the pointer; the small dot sits exactly on it
    const cur = q("#cursor"), label = q("#cursorLabel"), dot = q("#cursorDot");
    const cx = gsap.quickTo(cur, "x", { duration: 0.45, ease: "power3.out" });
    const cy = gsap.quickTo(cur, "y", { duration: 0.45, ease: "power3.out" });
    const dx = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power2.out" });
    const dy = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power2.out" });
    window.addEventListener("mousemove", e => { cx(e.clientX); cy(e.clientY); dx(e.clientX); dy(e.clientY); body.classList.add("has-cursor"); });
    document.addEventListener("mouseleave", () => body.classList.remove("has-cursor"));
    window.addEventListener("mousedown", () => cur.classList.add("is-down"));
    window.addEventListener("mouseup", () => cur.classList.remove("is-down"));
    document.addEventListener("mouseover", e => {
      const lab = e.target.closest("[data-cursor]");
      const link = e.target.closest("a, button, select, input, textarea, tr[data-id]");
      cur.classList.toggle("is-label", !!lab && !e.target.closest("button"));
      cur.classList.toggle("is-link", !lab && !!link);
      dot.classList.toggle("is-hidden", !!lab || !!link);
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
  // a new page was shown: recalculate every scroll trigger (pinned collections, reveals, parallax)
  // safety net: any reveal whose element is already on screen but has not played yet is played now,
  // so content on a freshly shown page is never left invisible
  function revealVisible() {
    ScrollTrigger.getAll().forEach(st => {
      const a = st.animation, el = st.trigger;
      if (!a || st.pin || st.vars.scrub || !el || el.closest(".page-off")) return;
      const r = el.getBoundingClientRect();
      if (r.height && r.top < window.innerHeight * 0.92 && a.progress() === 0) a.play();
    });
  }
  $(document).on("page:change", () => {
    ScrollTrigger.refresh(); if (lenis && lenis.resize) lenis.resize();
    setTimeout(revealVisible, 120);
  });

  window.addEventListener("load", () => ScrollTrigger.refresh());
});
