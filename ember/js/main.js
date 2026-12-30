/* Ember: menu, open/closed status, booking times and forms.
   Your content lives in js/menu-data.js. */
(() => {
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = n => new Intl.NumberFormat(undefined, { style: "currency", currency: CURRENCY, maximumFractionDigits: n % 1 ? 2 : 0 }).format(n);
  const TAGS = { v: "Vegetarian", vg: "Vegan", gf: "Gluten-free", hot: "Spicy" };
  const badges = t => (t || []).map(k => `<span class="badge ${k}">${TAGS[k] || esc(k)}</span>`).join("");
  const toMin = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
  const fmtTime = m => new Date(2000, 0, 1, Math.floor(m / 60), m % 60).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });

  /* Mobile menu */
  const btn = $(".menu-btn"), nav = $("#nav");
  if (btn) btn.addEventListener("click", () => { const o = nav.classList.toggle("open"); btn.setAttribute("aria-expanded", o); });

  /* Year in footer */
  $$(".year").forEach(e => e.textContent = new Date().getFullYear());

  /* Open now / closed pill and hours tables */
  const now = new Date(), today = HOURS[now.getDay()], mins = now.getHours() * 60 + now.getMinutes();
  $$(".hours-pill").forEach(p => {
    const open = today.open && mins >= toMin(today.open) && mins < toMin(today.close);
    p.classList.toggle("closed", !open);
    p.querySelector("span").textContent = open ? `Open now, until ${fmtTime(toMin(today.close))}` :
      (() => { for (let i = 0; i < 7; i++) { const d = HOURS[(now.getDay() + i) % 7]; if (d.open && (i > 0 || mins < toMin(d.open))) return `Closed now. Opens ${i === 0 ? "today" : i === 1 ? "tomorrow" : d.day} at ${fmtTime(toMin(d.open))}`; } return "Closed"; })();
  });
  $$(".hours").forEach(t => {
    t.innerHTML = HOURS.map((d, i) => `<tr${i === now.getDay() ? ' class="today"' : ""}><td>${d.day}</td><td>${d.open ? fmtTime(toMin(d.open)) + " – " + fmtTime(toMin(d.close)) : "Closed"}</td></tr>`).join("");
  });

  /* Featured dishes (home page) */
  const feat = $("#featured");
  if (feat) feat.innerHTML = MENU.filter(d => d.featured).slice(0, 6).map(d => `
    <article class="dish"><div class="pic"><img src="${esc(d.img)}" alt="" loading="lazy" width="800" height="600"></div>
    <div class="body"><div class="row"><h3>${esc(d.name)}</h3><span class="price">${money(d.price)}</span></div>
    <p>${esc(d.desc)}</p><div class="badges">${badges(d.tags)}</div></div></article>`).join("");

  /* Full menu (menu page) */
  const menu = $("#menu");
  if (menu) {
    const st = { cat: "all", diet: "all", q: "" };
    const tabs = $("#tabs"), diets = $("#diets");
    tabs.innerHTML = `<button class="chip" data-v="all">All</button>` + CATEGORIES.map(c => `<button class="chip" data-v="${esc(c.id)}">${esc(c.name)}</button>`).join("");
    diets.innerHTML = `<button class="chip" data-v="all">Any diet</button>` + Object.entries(TAGS).filter(([k]) => k !== "hot").map(([k, v]) => `<button class="chip" data-v="${k}">${v}</button>`).join("");
    tabs.addEventListener("click", e => { const b = e.target.closest(".chip"); if (b) { st.cat = b.dataset.v; draw(); } });
    diets.addEventListener("click", e => { const b = e.target.closest(".chip"); if (b) { st.diet = b.dataset.v; draw(); } });
    $("#q").addEventListener("input", e => { st.q = e.target.value.trim().toLowerCase(); draw(); });
    const hash = location.hash.slice(1); if (CATEGORIES.some(c => c.id === hash)) st.cat = hash;
    function draw() {
      $$("#tabs .chip").forEach(b => b.setAttribute("aria-pressed", b.dataset.v === st.cat));
      $$("#diets .chip").forEach(b => b.setAttribute("aria-pressed", b.dataset.v === st.diet));
      const ok = d => (st.diet === "all" || (d.tags || []).includes(st.diet) || (st.diet === "v" && (d.tags || []).includes("vg"))) &&
        (!st.q || (d.name + " " + d.desc).toLowerCase().includes(st.q));
      const html = CATEGORIES.filter(c => st.cat === "all" || c.id === st.cat).map(c => {
        const items = MENU.filter(d => d.cat === c.id && ok(d));
        if (!items.length) return "";
        return `<section class="menu-sec" id="${esc(c.id)}"><h2>${esc(c.name)} <small>${esc(c.note || "")}</small></h2><ul class="menu-list">` +
          items.map(d => `<li><img src="${esc(d.img)}" alt="" loading="lazy" width="84" height="84"><div>
            <div class="row"><h3>${esc(d.name)}</h3><span class="dots"></span><span class="price">${money(d.price)}</span></div>
            <p>${esc(d.desc)}</p><div class="badges">${badges(d.tags)}</div></div></li>`).join("") + `</ul></section>`;
      }).join("");
      menu.innerHTML = html || `<div class="empty"><h3>No dishes match</h3><p class="muted" style="margin:0 auto">Try another section or clear the search.</p></div>`;
    }
    draw();
  }

  /* Booking page: dates, time slots and summary */
  const book = $("#book");
  if (book) {
    const date = $("#b-date"), party = $("#b-party"), slots = $("#slots"), time = $("#b-time");
    const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const max = new Date(); max.setDate(max.getDate() + 60);
    date.min = iso(now); date.max = iso(max);
    // first open day from today
    for (let i = 0; i < 7; i++) { const d = new Date(); d.setDate(d.getDate() + i); if (HOURS[d.getDay()].open) { date.value = iso(d); break; } }
    party.innerHTML = Array.from({ length: MAX_PARTY }, (_, i) => `<option value="${i + 1}"${i === 1 ? " selected" : ""}>${i + 1} ${i ? "guests" : "guest"}</option>`).join("");
    function drawSlots() {
      time.value = "";
      if (!date.value) { slots.innerHTML = `<p class="none">Pick a date to see free times.</p>`; summary(); return; }
      const [y, m, dd] = date.value.split("-").map(Number);
      const h = HOURS[new Date(y, m - 1, dd).getDay()];
      if (!h.open) { slots.innerHTML = `<p class="none">We're closed on ${h.day}s. Please pick another date.</p>`; summary(); return; }
      const out = [], isToday = date.value === iso(new Date()), nowM = new Date().getHours() * 60 + new Date().getMinutes();
      for (let t = toMin(h.open); t <= toMin(h.close) - LAST_BOOKING_MINUTES; t += SLOT_MINUTES) if (!isToday || t > nowM + 30) out.push(t);
      slots.innerHTML = out.length ? out.map(t => `<button type="button" data-t="${t}" aria-pressed="false">${fmtTime(t)}</button>`).join("") : `<p class="none">No more tables today. Please pick another date.</p>`;
      summary();
    }
    slots.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; $$("#slots button").forEach(x => x.setAttribute("aria-pressed", x === b)); time.value = fmtTime(+b.dataset.t); summary(); });
    function summary() {
      const s = $("#summary"); if (!s) return;
      const d = date.value ? new Date(date.value + "T12:00").toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" }) : "Pick a date";
      s.innerHTML = `<b>Your table</b><span>${esc(d)}</span><span>${time.value ? esc(time.value) : "Pick a time"}</span><span>${party.value} ${party.value === "1" ? "guest" : "guests"}</span>`;
    }
    date.addEventListener("change", drawSlots); party.addEventListener("change", summary);
    drawSlots();
    book.addEventListener("submit", e => {
      if (!time.value) { e.preventDefault(); $("#b-err").textContent = "Please choose a time."; slots.querySelector("button")?.focus(); }
      else $("#b-err").textContent = "";
    });
  }

  /* Forms: show a thank-you message. Remove this block once you connect a form service (see README). */
  $$("form.form").forEach(f => f.addEventListener("submit", e => {
    e.preventDefault();
    if (f.id === "book" && !$("#b-time").value) return;
    const ok = f.querySelector(".ok");
    if (f.id === "book") ok.textContent = `Thanks! We've got your request for ${$("#b-party").value} ${$("#b-party").value === "1" ? "guest" : "guests"} on ${new Date($("#b-date").value + "T12:00").toLocaleDateString(undefined, { day: "numeric", month: "long" })} at ${$("#b-time").value}. We'll confirm by email shortly.`;
    ok.classList.add("show"); ok.setAttribute("tabindex", "-1"); ok.focus();
    f.querySelectorAll("input:not([type=hidden]), textarea").forEach(i => { if (i.type !== "date") i.value = ""; });
  }));
})();
