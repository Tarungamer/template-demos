/* Lumen: builds the pages from js/site-data.js. You don't need to edit this file. */
(() => {
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const arrow = '<svg class="arrow" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';

  /* Mobile menu */
  const btn = $(".menu-btn"), nav = $("#nav");
  if (btn) btn.addEventListener("click", () => { const o = nav.classList.toggle("open"); btn.setAttribute("aria-expanded", o); });

  /* Light / dark switch (remembers the visitor's choice) */
  const root = document.documentElement, saved = localStorage.getItem("lumen-theme");
  if (saved) root.dataset.theme = saved;
  const theme = $(".theme-btn");
  if (theme) theme.addEventListener("click", () => {
    const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    localStorage.setItem("lumen-theme", root.dataset.theme);
  });

  /* Profile text: any element with data-p="name" (or role, email...) gets that value */
  $$("[data-p]").forEach(e => { const v = PROFILE[e.dataset.p]; if (v != null) e.textContent = v; });
  $$("[data-mail]").forEach(a => a.href = "mailto:" + PROFILE.email);
  $$("[data-tel]").forEach(a => a.href = "tel:" + PROFILE.phone.replace(/\s/g, ""));
  $$(".year").forEach(e => e.textContent = new Date().getFullYear());
  $$(".status").forEach(e => e.hidden = !PROFILE.available);
  $$(".socials").forEach(e => e.innerHTML = PROFILE.socials.map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)} ↗</a>`).join(""));

  /* Home: stats, services, testimonials */
  const stats = $("#stats");
  if (stats) stats.innerHTML = STATS.map(s => `<div><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></div>`).join("");
  const services = $("#services");
  if (services) services.innerHTML = SERVICES.map((s, i) => `<article class="service reveal"><b>0${i + 1}</b><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></article>`).join("");
  const quotes = $("#quotes");
  if (quotes) quotes.innerHTML = TESTIMONIALS.map(t => `<blockquote class="quote reveal"><p>“${esc(t.quote)}”</p><footer><strong>${esc(t.name)}</strong><span>${esc(t.role)}</span></footer></blockquote>`).join("");

  /* Project cards */
  const card = p => `<a class="project reveal" href="project.html?id=${encodeURIComponent(p.id)}">
    <div class="pic"><img src="${esc(p.cover)}" alt="${esc(p.title)} project preview" loading="lazy" width="1200" height="900"></div>
    <div class="meta"><div><h3>${esc(p.title)} ${arrow}</h3><p>${esc(p.subtitle)}</p></div><span class="year">${esc(p.year)}</span></div>
    <div class="tags">${p.tags.map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div></a>`;
  const featured = $("#featured");
  if (featured) featured.innerHTML = PROJECTS.filter(p => p.featured).slice(0, 4).map(card).join("");

  /* Work page with filters */
  const work = $("#work"), filters = $("#filters");
  if (work) {
    const tags = ["All", ...new Set(PROJECTS.flatMap(p => p.tags))];
    const count = t => t === "All" ? PROJECTS.length : PROJECTS.filter(p => p.tags.includes(t)).length;
    const show = t => {
      const list = t === "All" ? PROJECTS : PROJECTS.filter(p => p.tags.includes(t));
      work.innerHTML = list.length ? list.map(card).join("") : '<p class="empty">No projects here yet.</p>';
      $$(".chip").forEach(c => c.setAttribute("aria-pressed", c.dataset.tag === t));
      watch();
    };
    filters.innerHTML = tags.map(t => `<button class="chip" type="button" data-tag="${esc(t)}" aria-pressed="false">${esc(t)}<small>${count(t)}</small></button>`).join("");
    filters.addEventListener("click", e => { const c = e.target.closest(".chip"); if (c) show(c.dataset.tag); });
    const start = new URLSearchParams(location.search).get("tag");
    show(tags.includes(start) ? start : "All");
  }

  /* Case study page */
  const cs = $("#case");
  if (cs) {
    const id = new URLSearchParams(location.search).get("id");
    const i = Math.max(0, PROJECTS.findIndex(p => p.id === id));
    const p = PROJECTS[i], next = PROJECTS[(i + 1) % PROJECTS.length];
    document.title = `${p.title}: ${p.subtitle} | ${PROFILE.name}`;
    cs.innerHTML = `
      <section class="case-hero"><div class="wrap">
        <a class="back" href="work.html">← All work</a>
        <span class="label">${esc(p.client)} · ${esc(p.year)}</span>
        <h1>${esc(p.title)}</h1><p class="lead">${esc(p.subtitle)}. ${esc(p.summary)}</p>
        <dl class="facts"><div><dt>Client</dt><dd>${esc(p.client)}</dd></div><div><dt>My role</dt><dd>${esc(p.role)}</dd></div>
        <div><dt>Timeline</dt><dd>${esc(p.duration)}</dd></div><div><dt>Tools</dt><dd>${p.tools.map(esc).join(", ")}</dd></div></dl>
      </div></section>
      <div class="wrap"><div class="cover"><img src="${esc(p.cover)}" alt="${esc(p.title)} main image" width="1200" height="900"></div></div>
      <section class="band"><div class="wrap story">
        <h3>The challenge</h3><p>${esc(p.challenge)}</p>
        <h3>What I did</h3><p>${esc(p.approach)}</p>
        <h3>The result</h3><p>${esc(p.result)}</p>
      </div></section>
      <section class="wrap"><div class="metrics">${p.metrics.map(m => `<div class="metric reveal"><strong>${esc(m.value)}</strong><span>${esc(m.label)}</span></div>`).join("")}</div></section>
      <section class="band"><div class="wrap gallery">${p.gallery.map(g => `<img class="reveal" src="${esc(g)}" alt="" loading="lazy" width="1200" height="900">`).join("")}</div></section>
      <div class="wrap"><a class="next" href="project.html?id=${encodeURIComponent(next.id)}"><span>Next project</span><strong>${esc(next.title)} ${arrow}</strong></a></div>`;
  }

  /* Resume page */
  const tl = (list, text) => list.map(x => `<li class="reveal"><span class="when">${esc(x.from)} – ${esc(x.to)}</span><div>
    <h3>${esc(x.role)}</h3><p class="org">${esc(x.org)}${x.place ? " · " + esc(x.place) : ""}</p>${text && x.text ? `<p>${esc(x.text)}</p>` : ""}</div></li>`).join("");
  if ($("#experience")) $("#experience").innerHTML = tl(EXPERIENCE, true);
  if ($("#education")) $("#education").innerHTML = tl(EDUCATION, false);
  if ($("#skills")) $("#skills").innerHTML = SKILLS.map(s => `<div><h3>${esc(s.group)}</h3><div class="tags">${s.items.map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div></div>`).join("");
  const dl = $("#download");
  if (dl) {
    if (PROFILE.resumePdf) { dl.href = PROFILE.resumePdf; dl.setAttribute("download", ""); }
    else dl.addEventListener("click", e => { e.preventDefault(); print(); });
  }

  /* Copy email button */
  $$(".copy").forEach(b => b.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(PROFILE.email); b.textContent = "Copied!"; }
    catch { b.textContent = PROFILE.email; }
    setTimeout(() => b.textContent = "Copy email", 2000);
  }));

  /* Forms
     The form shows a thank-you message but does not send email yet.
     To receive messages, connect a free form service (see README) and delete this block. */
  $$("form.form").forEach(f => f.addEventListener("submit", e => {
    if (f.getAttribute("action")) return;
    e.preventDefault();
    f.innerHTML = `<div class="thanks" role="status"><strong>Thanks, message sent!</strong><br>I'll reply within two working days.</div>`;
  }));

  /* Fade in on scroll */
  function watch() {
    if (!("IntersectionObserver" in window)) return $$(".reveal").forEach(e => e.classList.add("in"));
    const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { rootMargin: "0px 0px -8% 0px" });
    $$(".reveal:not(.in)").forEach(e => io.observe(e));
  }
  watch();
})();
