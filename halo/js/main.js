/* Halo: builds the pages from js/site-data.js. You don't need to edit this file. */
(() => {
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = n => n === 0 ? new Intl.NumberFormat(undefined, { style: "currency", currency: CURRENCY, maximumFractionDigits: 0 }).format(0)
    : new Intl.NumberFormat(undefined, { style: "currency", currency: CURRENCY, maximumFractionDigits: n % 1 ? 2 : 0 }).format(n);
  const initials = n => n.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
  const avatar = (name, color) => `<span class="avatar" style="background:${esc(color || "var(--brand)")}" aria-hidden="true">${esc(initials(name))}</span>`;
  const tick = '<svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="currentColor" opacity=".16"/><path d="m6 10.5 2.5 2.5L14 7.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const ICONS = {
    board: '<rect x="3" y="4" width="5" height="16" rx="1.5"/><rect x="10" y="4" width="5" height="11" rx="1.5"/><rect x="17" y="4" width="4" height="7" rx="1.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    doc: '<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 1-1 1.7M12 17h.01"/>'
  };
  const icon = k => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k] || ICONS.bolt}</svg>`;

  /* Mobile menu */
  const btn = $(".menu-btn"), nav = $("#nav");
  if (btn) btn.addEventListener("click", () => { const o = nav.classList.toggle("open"); btn.setAttribute("aria-expanded", o); });

  /* Light / dark switch */
  const root = document.documentElement;
  const theme = $(".theme-btn");
  if (theme) theme.addEventListener("click", () => {
    const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    localStorage.setItem("halo-theme", root.dataset.theme);
  });

  /* Brand text: data-b="name" (or email, tagline, trialDays...) */
  $$("[data-b]").forEach(e => { const v = BRAND[e.dataset.b]; if (v != null) e.textContent = v; });
  $$("[data-mail]").forEach(a => { const k = a.dataset.mail || "email"; a.href = "mailto:" + BRAND[k]; a.textContent = BRAND[k]; });
  $$("[data-signup]").forEach(a => a.href = BRAND.signupUrl);
  $$(".year").forEach(e => e.textContent = new Date().getFullYear());

  const fill = (sel, html) => { const el = $(sel); if (el) el.innerHTML = html; };
  fill("#logos", LOGOS.map(l => `<span><i></i>${esc(l)}</span>`).join(""));
  fill("#features", FEATURES.map(f => `<article class="feature reveal"><span class="ic">${icon(f.icon)}</span><h3>${esc(f.title)}</h3><p>${esc(f.text)}</p></article>`).join(""));
  fill("#showcase", SHOWCASE.map(s => `<div class="row reveal"><div><span class="label">${esc(s.label)}</span><h2>${esc(s.title)}</h2><p class="lead">${esc(s.text)}</p>
    <ul class="checks">${s.points.map(p => `<li>${tick}<span>${esc(p)}</span></li>`).join("")}</ul></div>
    <div class="row-img"><img src="${esc(s.img)}" alt="${esc(s.title)}: screenshot" loading="lazy" width="1400" height="880"></div></div>`).join(""));
  fill("#steps", STEPS.map(s => `<article class="step reveal"><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></article>`).join(""));
  fill("#quotes", TESTIMONIALS.map(t => `<blockquote class="quote reveal"><div class="stars" aria-label="5 out of 5 stars">★★★★★</div><p>“${esc(t.quote)}”</p>
    <footer class="who">${avatar(t.name, t.color)}<div><strong>${esc(t.name)}</strong><span>${esc(t.role)}</span></div></footer></blockquote>`).join(""));
  fill("#faq", FAQ.map(f => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join(""));
  fill("#stats", STATS.map(s => `<div class="stat reveal"><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></div>`).join(""));
  fill("#team", TEAM.map(m => `<article class="member reveal">${avatar(m.name, m.color)}<h3>${esc(m.name)}</h3><p>${esc(m.role)}</p></article>`).join(""));
  fill("#values", VALUES.map(v => `<article class="feature reveal"><h3>${esc(v.title)}</h3><p>${esc(v.text)}</p></article>`).join(""));
  const sq = $("#side-quote");
  if (sq) { const t = TESTIMONIALS[0]; sq.innerHTML = `<blockquote class="quote"><div class="stars">★★★★★</div><p>“${esc(t.quote)}”</p><footer class="who">${avatar(t.name, t.color)}<div><strong>${esc(t.name)}</strong><span>${esc(t.role)}</span></div></footer></blockquote>`; }

  /* Pricing with monthly / yearly switch */
  const plans = $("#plans");
  if (plans) {
    $$(".toggle small").forEach(s => s.textContent = YEARLY_DISCOUNT);
    const render = yearly => {
      plans.innerHTML = PLANS.map(p => {
        const price = yearly ? p.yearly : p.monthly;
        const note = p.monthly === 0 ? p.priceNote : `${p.priceNote}${yearly ? ", billed yearly" : ""}`;
        return `<article class="plan${p.popular ? " popular" : ""}">${p.popular ? '<span class="badge">Most popular</span>' : ""}
          <h3>${esc(p.name)}</h3><p class="muted" style="margin:0">${esc(p.text)}</p>
          <div class="price"><strong>${money(price)}</strong></div><div class="note">${esc(note)}</div>
          <ul class="checks">${p.features.map(f => `<li>${tick}<span>${esc(f)}</span></li>`).join("")}</ul>
          <a class="btn${p.popular ? "" : " ghost"} wide" href="${esc(BRAND.signupUrl)}?plan=${encodeURIComponent(p.name.toLowerCase())}">${esc(p.cta)}</a></article>`;
      }).join("");
      $$(".toggle button").forEach(b => b.setAttribute("aria-pressed", (b.dataset.period === "yearly") === yearly));
    };
    $$(".toggle button").forEach(b => b.addEventListener("click", () => render(b.dataset.period === "yearly")));
    render(true);
  }
  const cmp = $("#compare");
  if (cmp) {
    const cell = v => v === true ? `<span class="yes" aria-label="Included">${tick}</span>` : v === false ? '<span class="no" aria-label="Not included">—</span>' : esc(v);
    cmp.innerHTML = `<thead><tr><th scope="col">Compare plans</th>${PLANS.map(p => `<th scope="col">${esc(p.name)}</th>`).join("")}</tr></thead><tbody>` +
      COMPARE.map(r => r.group ? `<tr class="group"><td colspan="${PLANS.length + 1}">${esc(r.group)}</td></tr>` :
        `<tr><td>${esc(r.label)}</td>${r.values.map(v => `<td>${cell(v)}</td>`).join("")}</tr>`).join("") + "</tbody>";
  }

  /* Sign in / sign up tabs */
  const tabs = $$(".tabs button");
  if (tabs.length) {
    const pick = mode => {
      tabs.forEach(t => t.setAttribute("aria-selected", t.dataset.mode === mode));
      $$("[data-only]").forEach(e => e.hidden = e.dataset.only !== mode);
      $$("[data-only] input").forEach(i => i.disabled = i.closest("[data-only]").hidden);
      $("#auth-title").textContent = mode === "signup" ? `Start your ${BRAND.trialDays}-day free trial` : "Welcome back";
      $("#auth-submit").textContent = mode === "signup" ? "Create account" : "Sign in";
    };
    tabs.forEach(t => t.addEventListener("click", () => pick(t.dataset.mode)));
    pick(new URLSearchParams(location.search).get("mode") === "signin" ? "signin" : "signup");
  }

  /* Forms
     The forms show a thank-you message but don't send anything yet.
     Connect a form service or your app (see README), then delete this block. */
  $$("form.form").forEach(f => f.addEventListener("submit", e => {
    if (f.getAttribute("action")) return;
    e.preventDefault();
    f.innerHTML = `<div class="thanks" role="status"><strong>${esc(f.dataset.thanks || "Thanks! We'll be in touch soon.")}</strong></div>`;
  }));

  /* Fade in on scroll */
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { rootMargin: "0px 0px -8% 0px" });
    $$(".reveal").forEach(e => io.observe(e));
  } else $$(".reveal").forEach(e => e.classList.add("in"));
})();
