/* Keystone template script: menu, listing cards, filters, property page,
   mortgage calculator and contact forms. No libraries needed. */
{
  const $ = (s, el = document) => el.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const L = window.LISTINGS || [];
  const C = window.CURRENCY || { code: "USD", locale: "en-US" };
  const money = n => new Intl.NumberFormat(C.locale, { style: "currency", currency: C.code, maximumFractionDigits: 0 }).format(n);
  const priceOf = p => money(p.price) + (p.status === "rent" ? " / month" : "");

  // Mobile menu
  const menu = $(".menu"), nav = $(".nav");
  if (menu && nav) menu.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", open);
  });

  // Footer year
  const yr = $("#year");
  if (yr) yr.textContent = new Date().getFullYear();

  // Property card
  const card = p => `
    <a class="card" href="property.html#${esc(p.id)}">
      <div class="pic"><img src="${esc(p.img)}" alt="${esc(p.title)}" loading="lazy">
        <span class="tag ${p.status === "rent" ? "rent" : ""}">${p.status === "rent" ? "For rent" : "For sale"}</span></div>
      <div class="body">
        <span class="price">${esc(priceOf(p))}</span>
        <h3>${esc(p.title)}</h3>
        <span class="muted">${esc(p.area)} · ${esc(p.type)}</span>
        <div class="facts"><span>${p.beds} beds</span><span>${p.baths} baths</span><span>${p.sqft.toLocaleString(C.locale)} sq ft</span></div>
      </div>
    </a>`;

  // Home page: featured listings
  const featured = $("#featured");
  if (featured) featured.innerHTML = L.slice(0, 3).map(card).join("");

  // Home search sends to the listings page with filters in the hash
  const search = $("#search");
  if (search) search.addEventListener("submit", e => {
    e.preventDefault();
    const f = new FormData(search);
    try { sessionStorage.setItem("ks-filter", JSON.stringify(Object.fromEntries(f))); } catch (_) {}
    location.href = "listings.html";
  });

  // Listings page with filters
  const list = $("#list");
  if (list) {
    const st = { status: "all", type: "all", area: "all", max: "", sort: "new" };
    try { Object.assign(st, JSON.parse(sessionStorage.getItem("ks-filter") || "{}")); sessionStorage.removeItem("ks-filter"); } catch (_) {}
    const fill = (id, vals) => { const s = $(id); s.innerHTML = `<option value="all">Any</option>` + vals.map(v => `<option>${esc(v)}</option>`).join(""); };
    fill("#f-type", [...new Set(L.map(p => p.type))]);
    fill("#f-area", [...new Set(L.map(p => p.area))]);
    const ids = { type: "#f-type", area: "#f-area", max: "#f-max", sort: "#f-sort" };
    for (const k in ids) { const el = $(ids[k]); el.value = st[k] || el.value; el.addEventListener("input", () => { st[k] = el.value; draw(); }); }
    document.querySelectorAll(".chip").forEach(b => b.addEventListener("click", () => { st.status = b.dataset.v; draw(); }));
    $("#reset").addEventListener("click", () => { Object.assign(st, { status: "all", type: "all", area: "all", max: "", sort: "new" }); for (const k in ids) $(ids[k]).value = st[k]; draw(); });
    function draw() {
      document.querySelectorAll(".chip").forEach(b => b.setAttribute("aria-pressed", b.dataset.v === st.status));
      let r = L.filter(p => (st.status === "all" || p.status === st.status) && (st.type === "all" || p.type === st.type) && (st.area === "all" || p.area === st.area) && (!st.max || p.price <= +st.max));
      if (st.sort === "low") r = [...r].sort((a, b) => a.price - b.price);
      if (st.sort === "high") r = [...r].sort((a, b) => b.price - a.price);
      $("#count").textContent = `${r.length} ${r.length === 1 ? "property" : "properties"}`;
      list.innerHTML = r.length ? r.map(card).join("") : `<div class="empty"><h3>No homes match yet</h3><p class="muted">Try a higher budget or a different area.</p></div>`;
    }
    draw();
  }

  // Property page reads the listing id from the address, e.g. property.html#maple-court
  const prop = $("#property");
  if (prop) {
    const show = () => {
      const p = L.find(x => x.id === location.hash.slice(1)) || L[0];
      if (!p) return;
      document.title = p.title + " | Keystone Realty";
      $("#p-title").textContent = p.title;
      $("#p-area").textContent = `${p.area} · ${p.type} · ${p.status === "rent" ? "For rent" : "For sale"}`;
      $("#p-price").textContent = priceOf(p);
      $("#p-blurb").textContent = p.blurb;
      $("#p-facts").innerHTML = [["Bedrooms", p.beds], ["Bathrooms", p.baths], ["Floor area", p.sqft.toLocaleString(C.locale) + " sq ft"], ["Type", p.type]]
        .map(([k, v]) => `<div><b>${esc(v)}</b><span class="muted">${k}</span></div>`).join("");
      $("#p-features").innerHTML = p.features.map(f => `<li>${esc(f)}</li>`).join("");
      $("#gallery").innerHTML = [p.img, "images/room-1.svg", "images/room-2.svg", "images/room-3.svg"]
        .map((src, i) => `<img src="${esc(src)}" alt="${esc(p.title)} photo ${i + 1}">`).join("");
      $("#p-msg").value = `Hi, I'd like to know more about ${p.title}.`;
      $("#calc-price").value = p.status === "rent" ? 500000 : p.price;
      $("#calc").hidden = p.status === "rent";
      calc();
      const more = $("#more");
      if (more) more.innerHTML = L.filter(x => x.id !== p.id).slice(0, 3).map(card).join("");
      window.scrollTo(0, 0);
    };
    const g = $("#gallery");
    const step = d => g.scrollBy({ left: d * g.clientWidth, behavior: "smooth" });
    $("#prev").addEventListener("click", () => step(-1));
    $("#next").addEventListener("click", () => step(1));
    g.addEventListener("keydown", e => { if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); });
    window.addEventListener("hashchange", show);
    show();
  }

  // Mortgage calculator
  function calc() {
    const f = $("#calc"); if (!f) return;
    const P = +$("#calc-price").value * (1 - (+$("#calc-down").value || 0) / 100);
    const r = (+$("#calc-rate").value || 0) / 1200, n = (+$("#calc-years").value || 1) * 12;
    const m = r ? P * r / (1 - (1 + r) ** -n) : P / n;
    $("#calc-out").textContent = isFinite(m) ? money(Math.round(m)) + " / month" : "-";
  }
  document.querySelectorAll("#calc input").forEach(i => i.addEventListener("input", calc));

  // Forms: replace this with your form service (Formspree, Netlify Forms, Web3Forms...)
  document.querySelectorAll("form.form").forEach(f => f.addEventListener("submit", e => {
    e.preventDefault();
    const ok = f.querySelector(".ok");
    if (ok) ok.classList.add("show");
    f.reset();
  }));
}
