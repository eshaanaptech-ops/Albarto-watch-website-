/* =========================================================
   ALBERTO — shop logic
   Catalogue rendering, filters, search, sorting, price guide,
   product modal, cart, wishlist (localStorage), contact form,
   live clock / location / visitor ticker.
   Animations live in motion.js.
   ========================================================= */
$(function () {
  const money = n => "Rs " + Number(n).toLocaleString("en-US");
  const byId = id => WATCHES.find(w => w.id === id);
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

  const SHOP_LIMIT = 12;
  let category = "All", query = "", showAll = false, priceCat = "All";
  let cart = load("albertoCart", []).filter(x => byId(x.id));
  let wishlist = load("albertoWish", []).filter(id => byId(id));

  const cartDrawer = bootstrap.Offcanvas.getOrCreateInstance("#cartDrawer");
  const wishDrawer = bootstrap.Offcanvas.getOrCreateInstance("#wishDrawer");
  const productModal = bootstrap.Modal.getOrCreateInstance("#productModal");
  const toastEl = bootstrap.Toast.getOrCreateInstance("#siteToast", { delay: 2400 });

  function toast(msg) { $("#toastText").html(msg); toastEl.show(); }
  function rendered() { $(document).trigger("catalog:rendered"); }
  function goTo(target) {
    const el = typeof target === "string" ? document.querySelector(target) : target;
    if (!el) return;
    if (window.AlbertoScroll) window.AlbertoScroll(el); else el.scrollIntoView({ behavior: "smooth" });
  }
  window.AlbertoGoTo = goTo;

  /* ---------- Product card ---------- */
  function card(w, i) {
    const on = wishlist.includes(w.id);
    return `<div class="col-6 col-lg-3 p-col" style="--i:${i % 8}">
      <article class="p-card">
        <div class="p-media open-product" data-id="${w.id}" data-cursor="View">
          <img loading="lazy" src="${w.image}" alt="${w.brand} ${w.name}">
          <span class="p-tag">${w.tag}</span>
          <div class="p-actions">
            <button class="quick-view" data-id="${w.id}" aria-label="Quick view"><i class="fa-regular fa-eye"></i></button>
            <button class="wish-btn${on ? " on" : ""}" data-id="${w.id}" aria-label="Save to wishlist"><i class="${on ? "fa-solid" : "fa-regular"} fa-heart"></i></button>
          </div>
          <button class="p-add add-btn" data-id="${w.id}"><span>Add to cart</span><i class="fa-solid fa-plus"></i></button>
        </div>
        <div class="p-info">
          <div class="p-row"><span class="p-brand">${w.brand}</span><span class="p-ref">${w.ref}</span></div>
          <h3 class="p-name">${w.name}</h3>
          <div class="p-price">${money(w.price)}<small>approx.</small></div>
        </div>
      </article>
    </div>`;
  }

  /* ---------- Shop grid ---------- */
  function filteredList() {
    let list = WATCHES.filter(w => category === "All" || w.category === category);
    if (query) {
      const q = query.toLowerCase();
      list = list.filter(w => [w.brand, w.name, w.ref, w.category, w.tag].join(" ").toLowerCase().includes(q));
    }
    const sort = $("#sortSelect").val();
    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);
    if (sort === "name") list.sort((a, b) => (a.brand + a.name).localeCompare(b.brand + b.name));
    return list;
  }
  function renderProducts() {
    const list = filteredList();
    const limited = category === "All" && !query && !showAll;
    const shown = limited ? list.slice(0, SHOP_LIMIT) : list;
    $("#productGrid").html(shown.length ? shown.map(card).join("")
      : `<div class="col-12"><div class="empty-state"><i class="fa-regular fa-clock"></i>No pieces match “${$("<i>").text(query).html()}”. Try another brand or collection.</div></div>`);
    $("#resultCount").text(`${list.length} ${list.length === 1 ? "piece" : "pieces"}`);
    $("#showAll").toggle(category === "All" && !query && list.length > SHOP_LIMIT)
      .find("span").text(showAll ? "Show fewer" : `View all ${list.length} pieces`);
    $("#activeSearch").prop("hidden", !query); $("#activeQuery").text(query);
    rendered();
  }
  function renderSection(sel, cat) { $(sel).html(WATCHES.filter(w => w.category === cat).map(card).join("")); }
  function setCategory(cat) {
    category = cat; showAll = false;
    $("#categoryFilters .filter").removeClass("active").filter(`[data-category="${cat}"]`).addClass("active");
    renderProducts();
  }

  /* ---------- Featured ---------- */
  function renderFeatured() {
    const w = WATCHES.find(x => x.featured) || WATCHES[0];
    $("#featImg").attr({ src: w.image.replace("w=900", "w=1400"), alt: `${w.brand} ${w.name}` });
    $("#featBrand").text(w.brand); $("#featName").text(w.name); $("#featDesc").text(w.description);
    $("#featSpecs").html(specs(w)); $("#featPrice").text(money(w.price));
    $("#featAdd, #featView").attr("data-id", w.id);
  }
  function specs(w) {
    return [["Reference", w.ref], ["Movement", w.movement], ["Case", w.case], ["Water resistance", w.water], ["Dial", w.dial], [w.category === "Clocks" ? "Mounting" : "Strap", w.strap]]
      .filter(r => r[1] && r[1] !== "—").map(r => `<li>${r[0]} <b>${r[1]}</b></li>`).join("");
  }

  /* ---------- Price guide ---------- */
  function renderPriceTabs() {
    const tabs = ["All", ...CATEGORIES].map(c => {
      const n = c === "All" ? WATCHES.length : WATCHES.filter(w => w.category === c).length;
      return `<button data-cat="${c}" class="${c === priceCat ? "active" : ""}">${c}<b>${n}</b></button>`;
    });
    $("#priceTabs").html(tabs.join(""));
  }
  function renderPrices() {
    const list = WATCHES.filter(w => priceCat === "All" || w.category === priceCat)
      .sort((a, b) => CATEGORIES.indexOf(a.category) - CATEGORIES.indexOf(b.category) || b.price - a.price);
    $("#priceRows").html(list.map((w, i) => `<tr data-id="${w.id}" style="--i:${i}">
      <td class="hide-sm">${String(i + 1).padStart(2, "0")}</td><td class="pt-brand hide-sm">${w.brand}</td><td class="pt-model"><small class="pt-brand-sm">${w.brand}</small>${w.name}</td>
      <td class="pt-ref hide-sm">${w.ref}</td><td class="pt-cat hide-sm"><span>${w.category}</span></td>
      <td class="pt-price">${money(w.price)}</td></tr>`).join(""));
    const prices = list.map(w => w.price);
    $("#priceSummary").html(`<span><b>${list.length}</b> pieces listed</span><span>Lowest <b>${money(Math.min(...prices))}</b></span><span>Highest <b>${money(Math.max(...prices))}</b></span>`);
    rendered();
  }

  /* ---------- Modal ---------- */
  function openProduct(id) {
    const w = byId(id); if (!w) return;
    const on = wishlist.includes(id);
    $("#modalContent").html(`
      <div class="col-lg-6"><div class="pm-img"><img src="${w.image.replace("w=900", "w=1400")}" alt="${w.brand} ${w.name}"></div></div>
      <div class="col-lg-6"><div class="pm-body">
        <p class="feat-brand">${w.brand} · ${w.category}</p>
        <h2>${w.name}</h2><span class="pm-ref">Ref. ${w.ref}</span>
        <div class="pm-price">${money(w.price)}</div>
        <div class="pm-price-note">Approximate price in PKR · confirmed in store before purchase</div>
        <p class="pm-desc">${w.description}</p>
        <ul class="feat-specs">${specs(w)}</ul>
        <div class="pm-actions">
          <button class="btn-lux dark modal-add" data-id="${w.id}"><span>Add to cart</span><i class="fa-solid fa-plus"></i></button>
          <button class="btn-line dark wish-btn${on ? " on" : ""}" data-id="${w.id}"><span>${on ? "Saved" : "Save to wishlist"}</span></button>
        </div>
      </div></div>`);
    productModal.show();
  }

  /* ---------- Cart & wishlist ---------- */
  function persist() { save("albertoCart", cart); save("albertoWish", wishlist); updateCounts(); }
  function updateCounts() { $("#cartCount").text(cart.reduce((s, x) => s + x.qty, 0)); $("#wishCount").text(wishlist.length); }
  function bump(sel) { const b = $(sel); b.removeClass("bump"); void b[0].offsetWidth; b.addClass("bump"); }
  function addToCart(id) {
    const item = cart.find(x => x.id === id); item ? item.qty++ : cart.push({ id, qty: 1 });
    persist(); renderCart(); bump("#cartOpen");
    const w = byId(id); toast(`<b>${w.brand} ${w.name}</b> added to your cart`);
  }
  function renderCart() {
    const count = cart.reduce((s, x) => s + x.qty, 0); let total = 0;
    $("#bagItemsLabel").text(`${count} ${count === 1 ? "item" : "items"}`);
    $("#cartItems").html(cart.length ? cart.map(x => {
      const w = byId(x.id); total += w.price * x.qty;
      return `<div class="cart-row"><img src="${w.image}" alt=""><div class="cr-info"><small>${w.brand}</small><h6>${w.name}</h6>
        <div class="cr-price">${money(w.price)}</div>
        <div class="qty-controls"><button class="qty-minus" data-id="${w.id}" aria-label="Decrease">−</button><span>${x.qty}</span><button class="qty-plus" data-id="${w.id}" aria-label="Increase">+</button></div></div>
        <button class="remove-btn" data-id="${w.id}" aria-label="Remove">×</button></div>`;
    }).join("") : '<div class="empty-state"><i class="fa-solid fa-bag-shopping"></i>Your cart is empty.</div>');
    $("#cartSubtotal").text(money(total));
  }
  function renderWishlist() {
    const list = wishlist.map(byId).filter(Boolean);
    $("#wishItems").html(list.length ? list.map(w => `<div class="cart-row"><img src="${w.image}" alt=""><div class="cr-info"><small>${w.brand}</small><h6>${w.name}</h6>
      <div class="cr-price">${money(w.price)}</div><button class="wish-add add-btn" data-id="${w.id}">Add to cart</button></div>
      <button class="remove-btn remove-wish" data-id="${w.id}" aria-label="Remove">×</button></div>`).join("")
      : '<div class="empty-state"><i class="fa-regular fa-heart"></i>Pieces you save will appear here.</div>');
  }
  function toggleWish(id) {
    wishlist.includes(id) ? wishlist = wishlist.filter(x => x !== id) : wishlist.push(id);
    const on = wishlist.includes(id);
    persist(); renderWishlist(); bump("#wishlistOpen");
    $(`.wish-btn[data-id="${id}"]`).toggleClass("on", on).find("i").attr("class", `${on ? "fa-solid" : "fa-regular"} fa-heart`);
    $(`.pm-actions .wish-btn[data-id="${id}"] span`).text(on ? "Saved" : "Save to wishlist");
    toast(on ? "Saved to your wishlist" : "Removed from wishlist");
  }

  /* ---------- Events ---------- */
  $(document)
    .on("click", ".add-btn", function (e) { e.stopPropagation(); addToCart(+$(this).attr("data-id")); })
    .on("click", ".modal-add", function () { addToCart(+$(this).attr("data-id")); productModal.hide(); })
    .on("click", ".wish-btn", function (e) { e.stopPropagation(); toggleWish(+$(this).attr("data-id")); })
    .on("click", ".quick-view", function (e) { e.stopPropagation(); openProduct(+$(this).attr("data-id")); })
    .on("click", ".open-product", function (e) { if (!$(e.target).closest("button").length) openProduct(+$(this).attr("data-id")); })
    .on("click", "#priceRows tr", function () { openProduct(+$(this).attr("data-id")); });

  $("#cartItems").on("click", ".qty-plus", function () { cart.find(x => x.id === +$(this).data("id")).qty++; persist(); renderCart(); })
    .on("click", ".qty-minus", function () { const x = cart.find(x => x.id === +$(this).data("id")); if (--x.qty <= 0) cart = cart.filter(y => y !== x); persist(); renderCart(); })
    .on("click", ".remove-btn", function () { cart = cart.filter(x => x.id !== +$(this).data("id")); persist(); renderCart(); });
  $("#wishItems").on("click", ".remove-wish", function () { toggleWish(+$(this).data("id")); });
  $("#cartOpen").on("click", () => { renderCart(); cartDrawer.show(); });
  $("#wishlistOpen").on("click", () => { renderWishlist(); wishDrawer.show(); });
  $("#checkoutBtn").on("click", () => toast(cart.length ? "Demo checkout — no payment is collected in this student project." : "Add a piece to your cart first."));

  $("#categoryFilters").on("click", ".filter", function () { setCategory($(this).data("category")); });
  $("#sortSelect").on("change", renderProducts);
  $("#showAll").on("click", () => { showAll = !showAll; renderProducts(); if (!showAll) goTo("#shop"); });
  $("#priceTabs").on("click", "button", function () { priceCat = $(this).data("cat"); renderPriceTabs(); renderPrices(); });

  // collection panels & footer links jump straight into a filtered shop
  $(document).on("click", ".hpanel[href='#shop'], .f-col a[data-filter]", function () {
    const cat = $(this).data("cat") || $(this).data("filter"); query = ""; $("#searchInput").val(""); setCategory(cat);
  });

  /* ---------- Search ---------- */
  function openSearch(open) {
    $("#searchBar").toggleClass("open", open);
    if (open) setTimeout(() => $("#searchInput").trigger("focus"), 300);
  }
  function runSearch(q) {
    query = (q ?? $("#searchInput").val()).trim(); $("#searchInput").val(query);
    category = "All"; $("#categoryFilters .filter").removeClass("active").first().addClass("active");
    renderProducts(); openSearch(false); goTo("#shop");
  }
  $("#searchToggle").on("click", () => openSearch(!$("#searchBar").hasClass("open")));
  $("#searchClose").on("click", () => openSearch(false));
  $("#searchGo").on("click", () => runSearch());
  $("#searchInput").on("keydown", e => { if (e.key === "Enter") runSearch(); if (e.key === "Escape") openSearch(false); });
  $(".search-hints").on("click", "button", function () { runSearch($(this).data("q")); });
  $("#clearSearch").on("click", () => { query = ""; $("#searchInput").val(""); renderProducts(); });

  /* ---------- Menu & anchors ---------- */
  $(".menu-links a").each(function (i) { this.style.setProperty("--i", i); });
  function setMenu(open) { $("body").toggleClass("menu-open", open); $("#menuOverlay").attr("aria-hidden", !open); $(document).trigger(open ? "menu:open" : "menu:close"); }
  $("#menuBtn").on("click", () => setMenu(!$("body").hasClass("menu-open")));
  $(document).on("click", 'a[href^="#"]', function (e) {
    const id = $(this).attr("href"); if (id.length < 2) return;
    const el = document.querySelector(id); if (!el) return;
    e.preventDefault(); setMenu(false); openSearch(false); goTo(el);
  });
  $(document).on("keydown", e => { if (e.key === "Escape") { setMenu(false); openSearch(false); } });

  /* ---------- Contact form validation ---------- */
  function check(sel, ok, msg) {
    const f = $(sel).closest(".field"); f.toggleClass("invalid", !ok); f.find(".err").text(ok ? "" : msg); return ok;
  }
  $("#contactForm").on("submit", function (e) {
    e.preventDefault();
    const name = $("#contactName").val().trim(), email = $("#contactEmail").val().trim(), msg = $("#contactMessage").val().trim();
    const valid = [
      check("#contactName", name.length >= 2, "Please enter your name."),
      check("#contactEmail", /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email), "Please enter a valid email address."),
      check("#contactMessage", msg.length >= 10, "Please write at least 10 characters.")
    ].every(Boolean);
    if (!valid) { $("#formMessage").text(""); return; }
    $("#formMessage").text(`Thank you, ${name}. Your message has been recorded (demo — no email is sent).`);
    this.reset();
  });
  $("#contactForm").on("input", "input, textarea", function () { $(this).closest(".field").removeClass("invalid").find(".err").text(""); });
  $("#newsForm").on("submit", function (e) { e.preventDefault(); toast("Thank you — you are on the list (demo)."); this.reset(); });

  /* ---------- Stats & counts ---------- */
  $("#statModels").attr("data-count", WATCHES.length);
  $("#statBrands").attr("data-count", new Set(WATCHES.map(w => w.brand)).size);
  $("#statCollections").attr("data-count", CATEGORIES.length);
  $("#statFrom").attr("data-count", Math.floor(Math.min(...WATCHES.map(w => w.price)) / 1000));
  $("[data-count-cat]").each(function () { $(this).text(WATCHES.filter(w => w.category === $(this).data("count-cat")).length); });

  /* ---------- Live time, location & visitors ---------- */
  function clock() {
    const d = new Date();
    $(".live-time").text(d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    $(".ticker-clock").text(d.toLocaleDateString(undefined, { weekday: "short", day: "2-digit", month: "short", year: "numeric" }) + " · " + d.toLocaleTimeString());
  }
  clock(); setInterval(clock, 1000);
  const visits = (+load("albertoVisits", 1283)) + 1; save("albertoVisits", visits);
  $(".visit-count").text(visits.toLocaleString("en-US"));
  setTimeout(() => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      p => $(".ticker-location").text(`Your location ${p.coords.latitude.toFixed(2)}, ${p.coords.longitude.toFixed(2)}`),
      () => {}, { timeout: 5000 });
  }, 4000);
  $("#year").text(new Date().getFullYear());

  /* ---------- Initial render ---------- */
  renderFeatured();
  renderProducts();
  renderSection("#smartGrid", "Smart");
  renderSection("#vintageGrid", "Vintage");
  renderSection("#clocksGrid", "Clocks");
  renderPriceTabs(); renderPrices();
  renderCart(); renderWishlist(); updateCounts();
});
