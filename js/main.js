/* =====================================================================
   main.js — renders config.js into the page and runs the interactions.
   No dependencies. Sections:
     helpers · hero · projects · timeline · stack · about · beyond ·
     contact · nav/scroll · starfield · telemetry · palette ·
     mission control · race mode / theme · konami
   ===================================================================== */
(function () {
  "use strict";

  // config.js declares `const SITE` (global lexical scope, not a window property)
  const S = typeof SITE !== "undefined" ? SITE : window.SITE;
  const MEDIA = window.MEDIA || {};
  if (!S) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const root = document.documentElement;
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n, w = 2) => String(n).padStart(w, "0");
  const icon = (id) => `<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const ext = (href, label, inner, cls = "") =>
    `<a ${cls ? `class="${cls}" ` : ""}href="${esc(href)}" target="_blank" rel="noopener"${label ? ` aria-label="${esc(label)}"` : ""}>${inner}</a>`;

  /** Look up an optimised image ("category/key") in assets/media.js. */
  function media(ref) {
    if (!ref) return null;
    const [cat, key] = ref.split("/");
    return (MEDIA[cat] && MEDIA[cat][key]) || null;
  }
  function imgTag(ref, alt, { sizes = "100vw", eager = false, cls = "" } = {}) {
    const m = media(ref);
    if (!m) return "";
    return `<img src="${esc(m.src)}"${m.srcset ? ` srcset="${esc(m.srcset)}" sizes="${esc(sizes)}"` : ""} width="${m.w}" height="${m.h}" alt="${esc(alt || "")}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"${cls ? ` class="${cls}"` : ""}>`;
  }

  const allTools = [...new Set(S.stack.flatMap((g) => g.items))];
  const resumeHref = S.links.resume || S.links.linkedin;

  /* ------------------------------ HERO ------------------------------ */
  function renderHero() {
    const [first, ...rest] = S.meta.name.split(" ");
    $("#hero-name").innerHTML = `${esc(first)} <span class="last">${esc(rest.join(" "))}</span>`;
    $("#hero-kicker").innerHTML = `<span class="dot"></span>${esc(S.hero.kicker)}`;
    $("#hero-headline").innerHTML = S.hero.headline.join(" "); // trusted config (allows <em>)
    $("#hero-summary").textContent = S.hero.summary;

    const fig = $("#hero-portrait");
    const photo = imgTag(S.hero.photo, `Portrait of ${S.meta.name}`, { sizes: "(max-width: 900px) 80vw, 380px", eager: true });
    if (photo) {
      fig.insertAdjacentHTML("beforeend", photo + `<span class="portrait__label">CAM 01 · ARLINGTON TX</span>`);
      fig.classList.add("has-photo");
    }

    const live = { "@projects": pad(S.projects.length), "@tools": pad(allTools.length) };
    $("#status-rows").innerHTML = S.hero.status
      .map(([k, v, c]) => `<dt>${esc(k)}</dt><dd${c ? ` class="${c}"` : ""}>${esc(live[v] || v)}</dd>`).join("");

    $$('[data-link="github"]').forEach((a) => (a.href = S.links.github));
    $$('[data-link="linkedin"]').forEach((a) => (a.href = S.links.linkedin));
    $$('[data-link="resume"]').forEach((a) => {
      a.href = resumeHref;
      if (S.links.resume) { a.removeAttribute("target"); a.setAttribute("download", ""); }
      else a.title = "Full experience on LinkedIn — PDF resume coming soon";
    });
  }

  /* ---------------------------- PROJECTS ---------------------------- */
  /** Synthetic Lorentzian spectrum path (illustration only — not real data). */
  const PEAKS = [[0.62, 1], [0.38, 0.16], [0.3, 0.12], [0.24, 0.2], [0.15, 0.09]];
  function specPath(x0, x1, yb, height, { jit = 0, shift = 0, scale = 1, n = 260 } = {}) {
    let d = "";
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      let y = 0;
      for (const [c, a] of PEAKS) y += a / (1 + ((t - c - shift) / 0.012) ** 2);
      y = y * scale + Math.sin(i * 1.7 + jit * 9) * 0.008 * (1 + jit);
      d += `${i ? "L" : "M"}${(x0 + t * (x1 - x0)).toFixed(1)} ${(yb - y * height).toFixed(1)}`;
    }
    return d;
  }

  function genVisual(kind) {
    if (kind === "spectrum") {
      const x0 = 30, x1 = 580, yb = 290;
      let traces = "";
      for (let k = 0; k < 7; k++) traces += `<path class="trace trace--b" d="${specPath(x0, x1, yb, 240, { jit: k / 7, shift: (k - 3) * 0.0012, scale: 0.9 + (k % 3) * 0.05 })}"/>`;
      const grid = [0, 1, 2, 3].map((i) => `<line class="gridl" x1="${x0}" x2="${x1}" y1="${50 + i * 60}" y2="${50 + i * 60}"/>`).join("");
      const ticks = [8, 6, 4, 2, 0].map((p, i) => `<text class="lbl" x="${x0 + (i / 4) * (x1 - x0)}" y="314" text-anchor="middle">${p}</text>`).join("");
      const fx = x0 + 0.66 * (x1 - x0);
      return `<svg class="gen" viewBox="0 0 600 330" role="img" aria-label="Illustration of overlaid MR spectra with one flagged outlier and a bold mean trace">
        ${grid}<line class="axis" x1="${x0}" x2="${x1}" y1="${yb}" y2="${yb}"/>${ticks}        ${traces}
        <path class="trace" style="stroke:var(--signal);stroke-width:1.2;opacity:.85" d="${specPath(x0, x1, yb, 240, { jit: 0.9, shift: 0.022, scale: 0.62 })}"/>
        <path class="trace draw" style="--len:2600" d="${specPath(x0, x1, yb, 240)}"/>
        <rect class="flag" x="${fx}" y="92" width="7" height="7"/>
        <text class="lbl" x="${fx + 12}" y="99" style="fill:var(--signal)">FLAGGED · LOW CORR</text>
        <text class="lbl" x="${x0}" y="28">MEAN OF SELECTED</text><text class="lbl" x="${x1}" y="28" text-anchor="end">PPM ←</text>
      </svg>`;
    }
    if (kind === "averages") {
      const cols = 4, rows = 2, gw = 600, gh = 250, gap = 10, pw = (gw - gap * (cols + 1)) / cols, ph = (gh - gap * (rows + 1)) / rows;
      let cells = "";
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const i = r * cols + c, x = gap + c * (pw + gap), y = gap + r * (ph + gap), bad = i === 5;
        const d = specPath(x + 8, x + pw - 8, y + ph - 14, ph - 40, { jit: i / 8, shift: bad ? 0.022 : (i - 3) * 0.001, scale: bad ? 0.6 : 0.92, n: 120 });
        cells += `<rect x="${x}" y="${y}" width="${pw}" height="${ph}" fill="#0b0d11" stroke="${bad ? "var(--signal)" : "rgba(255,255,255,.12)"}" stroke-width="${bad ? 1.5 : 1}" rx="2"/>
          <path d="${d}" fill="none" stroke="${bad ? "var(--signal)" : "var(--orbit)"}" stroke-width="1.2" opacity="${bad ? 0.9 : 0.75}"/>
          <text class="lbl" x="${x + 8}" y="${y + 16}" style="font-size:9px">AVG ${pad(i + 1)}</text>
          ${bad ? `<text class="lbl" x="${x + pw - 8}" y="${y + 16}" text-anchor="end" style="font-size:9px;fill:var(--signal)">EXCLUDE</text>` : `<rect x="${x + pw - 16}" y="${y + 8}" width="8" height="8" fill="var(--ok)" opacity=".7" rx="1"/>`}`;
      }
      return `<svg class="gen" viewBox="0 0 ${gw} ${gh}" role="img" aria-label="Illustration of a grid of eight individual spectra, one marked for exclusion">${cells}</svg>`;
    }
    if (kind === "nodes") {
      const cx = 300, cy = 190, r = 120, n = 5, lead = 0;
      const pts = Array.from({ length: n }, (_, i) => {
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
        return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
      });
      let edges = "", msgs = "", nodes = "";
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++)
        edges += `<line class="edge" x1="${pts[i][0]}" y1="${pts[i][1]}" x2="${pts[j][0]}" y2="${pts[j][1]}"/>`;
      pts.forEach((p, i) => {
        if (i !== lead) msgs += `<line class="msg" x1="${pts[lead][0]}" y1="${pts[lead][1]}" x2="${p[0]}" y2="${p[1]}" style="animation-delay:${i * 0.15}s"/>`;
      });
      pts.forEach((p, i) => {
        const L = i === lead;
        nodes += `${L ? `<circle class="pulse" cx="${p[0]}" cy="${p[1]}" r="20"/>` : ""}
          <circle class="node${L ? " node--leader" : ""}" cx="${p[0]}" cy="${p[1]}" r="20"/>
          <text class="lbl" x="${p[0]}" y="${p[1] + 4}" text-anchor="middle" style="fill:${L ? "var(--accent)" : "rgba(255,255,255,.7)"}">N${i + 1}</text>`;
      });
      return `<svg class="gen" viewBox="0 0 600 375" role="img" aria-label="Illustration of a five-node Raft cluster with the leader sending heartbeats to followers">
        <style>.msg{stroke:var(--accent);stroke-width:1.6;stroke-dasharray:3 14;animation:flow 1.4s linear infinite}@keyframes flow{to{stroke-dashoffset:-34}}@media (prefers-reduced-motion:reduce){.msg{animation:none}}</style>
        ${edges}${msgs}${nodes}
        <text class="lbl" x="${pts[lead][0]}" y="${pts[lead][1] - 30}" text-anchor="middle" style="fill:var(--accent)">LEADER</text>
        <text class="lbl" x="24" y="36">RAFT · HEARTBEAT / APPENDENTRIES</text>
        <text class="lbl" x="24" y="352">gRPC · PROTOBUF · DOCKER COMPOSE</text>
      </svg>`;
    }
    if (kind === "scatter") {
      // Illustration: listings clustered by location, price vs. size trend line.
      const pts = [];
      const centers = [[170, 230, "var(--orbit)"], [330, 170, "var(--accent)"], [460, 110, "var(--signal)"]];
      let seed = 7; const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
      centers.forEach(([cx, cy, col]) => { for (let i = 0; i < 26; i++) pts.push(`<circle cx="${(cx + (rnd() - 0.5) * 120).toFixed(1)}" cy="${(cy + (rnd() - 0.5) * 80).toFixed(1)}" r="3" fill="${col}" opacity=".75"/>`); });
      return `<svg class="gen" viewBox="0 0 600 375" role="img" aria-label="Illustration of rental listings grouped into three location clusters with a price trend line">
        ${[0, 1, 2, 3].map((i) => `<line class="gridl" x1="50" x2="570" y1="${70 + i * 70}" y2="${70 + i * 70}"/>`).join("")}
        <line class="axis" x1="50" y1="320" x2="570" y2="320"/><line class="axis" x1="50" y1="40" x2="50" y2="320"/>
        ${pts.join("")}
        <path class="trace draw" style="--len:700" d="M70 290 L560 70"/>
        <text class="lbl" x="56" y="30">PRICE</text><text class="lbl" x="570" y="345" text-anchor="end">SIZE · LOCATION CLUSTERS</text>
      </svg>`;
    }
    if (kind === "bars") {
      // Illustration: hybrid model vs. baseline (relative, +22% per the resume).
      const base = 150, hybrid = Math.round(base * 1.22);
      return `<svg class="gen" viewBox="0 0 600 375" role="img" aria-label="Illustration comparing a logistic-regression baseline with a hybrid Naive Bayes and neural network model that is 22 percent more accurate">
        <line class="axis" x1="60" y1="300" x2="560" y2="300"/>
        <rect x="140" y="${300 - base}" width="110" height="${base}" fill="rgba(255,255,255,.14)"/>
        <rect x="350" y="${300 - hybrid}" width="110" height="${hybrid}" fill="var(--accent)" opacity=".85"/>
        <text class="lbl" x="195" y="324" text-anchor="middle">LOGISTIC REG.</text>
        <text class="lbl" x="405" y="324" text-anchor="middle">NB + ANN</text>
        <text class="lbl" x="405" y="${290 - hybrid}" text-anchor="middle" style="fill:var(--accent);font-size:14px">+22%</text>
        <text class="lbl" x="60" y="40">ACCURACY · RELATIVE TO BASELINE</text>
      </svg>`;
    }
    return `<svg class="gen" viewBox="0 0 600 375" aria-hidden="true"><use href="#i-mark" x="240" y="128" width="120" height="120" style="color:rgba(255,255,255,.2)"/></svg>`;
  }

  function projectCard(p, i) {
    const num = pad(i + 1, 3);
    const cats = p.categories.join(" ");
    const isImg = !!media(p.image);
    const fig = (n, inner, caption, row) =>
      `<figure class="fig${row ? " fig--row" : ""}"><div class="fig__img">${inner}</div><figcaption><b>FIG. ${pad(n)}</b>${esc(caption || "")}</figcaption></figure>`;
    let visual;
    if (p.featured) {
      // Featured: a "lab notebook" plate of numbered figures.
      const figs = [];
      if (isImg) {
        figs.push(fig(1, imgTag(p.image, p.imageAlt, { sizes: "(max-width: 900px) 92vw, 520px" }), p.imageCaption));
        if (media(p.secondaryImage)) figs.push(fig(2, imgTag(p.secondaryImage, p.secondaryAlt, { sizes: "(max-width: 900px) 55vw, 300px" }), p.secondaryCaption, true));
      } else if (p.visual === "spectrum") {
        figs.push(fig(1, genVisual("spectrum"), "Averages overlaid with their mean; a low-correlation outlier is flagged. Illustration."));
        figs.push(fig(2, genVisual("averages"), "Grid view: one panel per average, outliers marked for exclusion. Illustration."));
      } else figs.push(fig(1, genVisual(p.visual), p.imageCaption));
      visual = figs.join("");
    } else {
      visual = isImg
        ? imgTag(p.image, p.imageAlt, { sizes: "(max-width: 640px) 100vw, 400px", cls: p.imageFit || "" })
        : genVisual(p.visual);
    }
    const hl = `<div><p class="card__label">Technical highlights</p><ul class="hl">${p.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul></div>`;
    const why = `<div><p class="card__label">Why it matters</p><p class="card__why">${esc(p.why)}</p></div>`;
    const stack = `<div><p class="card__label">Stack</p><ul class="chips">${p.stack.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div>`;
    const links =
      (p.demo ? ext(p.demo, "", `${icon("arrow")}Live demo<span class="sr-only"> of ${esc(p.title)}</span>`) : "") +
      (p.repo ? ext(p.repo, "", `${icon("github")}View source<span class="sr-only"> for ${esc(p.title)} on GitHub</span>`) : `<span class="card__private">Code not public · details on request</span>`);
    return `<article class="card reveal${p.featured ? " card--featured" : ""}" data-cats="${esc(cats)}" aria-labelledby="p-${esc(p.id)}">
      <div class="card__visual${p.featured ? " card__visual--plate" : ""}">${visual}<span class="tag">SS${pad(i + 1)} · ${esc(p.role)}</span></div>
      <div class="card__body">
        <div class="card__meta"><span><b>PROJECT // ${num}</b>${p.year ? ` · ${esc(p.year)}` : ""}</span><span class="pill${p.status === "Active" ? " pill--active" : ""}">${esc(p.status)}</span></div>
        <h3 id="p-${esc(p.id)}">${esc(p.title)}</h3>
        <p class="card__sub">${esc(p.subtitle)}</p>
        <p class="card__summary">${esc(p.summary)}</p>
        ${p.featured ? why + hl + stack : stack + `<details class="more"><summary>Why it matters · highlights</summary><div>${why}${hl}</div></details>`}
        <div class="card__links">${links}</div>
      </div>
    </article>`;
  }

  function renderProjects() {
    const list = $("#projects");
    list.innerHTML = S.projects.map(projectCard).join("");

    const counts = { all: S.projects.length };
    S.projects.forEach((p) => p.categories.forEach((c) => (counts[c] = (counts[c] || 0) + 1)));
    const filters = S.projectFilters.filter(([k]) => counts[k]);
    const box = $("#filters");
    if (filters.length <= 2) { box.remove(); }
    else {
      box.innerHTML = filters.map(([k, label]) =>
        `<button type="button" class="filter" data-filter="${esc(k)}" aria-pressed="${k === "all"}">${esc(label)}<span class="n">${pad(counts[k])}</span></button>`).join("");
      box.addEventListener("click", (e) => {
        const btn = e.target.closest(".filter");
        if (!btn) return;
        const f = btn.dataset.filter;
        $$(".filter", box).forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        let shown = 0;
        $$(".card", list).forEach((card) => {
          const on = f === "all" || card.dataset.cats.split(" ").includes(f);
          card.hidden = !on;
          if (on) { shown++; card.classList.add("is-in"); }
        });
        $("#filter-status").textContent = `Showing ${shown} project${shown === 1 ? "" : "s"}: ${btn.firstChild.textContent}`;
      });
    }

    if (S.alsoOnGithub && S.alsoOnGithub.length) {
      $("#also").innerHTML = `<span class="mono">Also on GitHub</span>` +
        S.alsoOnGithub.map((r) => `<span>${ext(r.url, "", esc(r.name))} — ${esc(r.note)}</span>`).join("") +
        `<span>${ext(S.links.github, "", "All repositories →")}</span>`;
    } else $("#also").remove();
  }

  /* ---------------------------- TIMELINE ---------------------------- */
  function renderTimeline() {
    const labels = { work: "Experience", research: "Research", education: "Education" };
    $("#track").innerHTML = S.timeline.map((t, i) => `<li class="track__item reveal" data-type="${esc(t.type)}">
        <div class="track__date">${esc(t.year)}<small>${esc(t.range)}</small></div>
        <span class="track__node" aria-hidden="true"></span>
        <div class="track__card">
          <span class="track__type track__type--${esc(t.type)}">${esc(labels[t.type] || t.type)} · L${pad(S.timeline.length - i)}</span>
          <h3>${esc(t.title)}</h3>
          <p class="track__org">${esc(t.org)}${t.place ? ` · ${esc(t.place)}` : ""}</p>
          ${t.bullets && t.bullets.length ? `<ul class="track__list">${t.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>` : ""}
        </div>
      </li>`).join("");

    const box = $("#creds");
    if (!box) return;
    const edu = (S.education || []).map((e) =>
      `<li><span>${esc(e.range)}</span><b>${esc(e.degree)}</b>${esc(e.school)}${e.detail ? `<small>${esc(e.detail)}</small>` : ""}</li>`).join("");
    const certs = (S.certifications || []).map((c) => `<li><span>${esc(c.issuer || "Certification")}</span>${esc(c.name)}</li>`).join("");
    const L = S.leadership;
    box.innerHTML =
      (edu ? `<div class="creds__card creds__card--edu reveal"><p class="card__label">Education</p><ul class="edu__list">${edu}</ul></div>` : "") +
      (certs ? `<div class="creds__card creds__card--certs reveal"><p class="card__label">Certifications</p><ul class="creds__list">${certs}</ul></div>` : "") +
      (L ? `<div class="creds__card creds__card--lead reveal"><p class="card__label">Leadership</p><h3>${esc(L.title)}</h3><p>${esc(L.text)}</p></div>` : "");
  }

  /* ---------------------------- CAMPUS REC -------------------------- */
  function renderCampusRec() {
    const R = S.campusRec, sec = $("#campus-rec");
    if (!sec) return;
    if (!R) { sec.remove(); $('a[href="#campus-rec"]') && $('a[href="#campus-rec"]').remove(); return; }
    $("#rec-intro").textContent = R.intro;
    $("#rec-stats").innerHTML = R.stats.map(([v, k]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");

    // Shift chart: one row per role across the months in [from, to].
    const ym = (x) => { const [y, m] = x.split("-").map(Number); return y * 12 + (m - 1); };
    const m0 = ym(R.from), n = ym(R.to) - m0 + 1, MON = "JFMAMJJASOND";
    const gantt = $("#rec-gantt");
    gantt.style.setProperty("--n", n);
    const head = Array.from({ length: n }, (_, i) => {
      const t = m0 + i, y = Math.floor(t / 12), m = t % 12, first = m === 0 || i === 0;
      return `<span class="gantt__m" style="grid-column:${i + 2}">${first ? `<b>${y}</b>` : ""}${MON[m]}</span>`;
    }).join("");
    const rows = R.roles.slice().reverse().map((r, i) => {
      const a = ym(r.start) - m0, b = ym(r.end) - m0;
      return `<div class="gantt__row"><span class="gantt__label">${esc(r.short)}</span><span class="gantt__bar${r.lead ? " is-lead" : ""}" style="grid-column:${a + 2} / ${b + 3};transition-delay:${i * 90}ms"></span></div>`;
    }).join("");
    const H = R.highlight;
    const flag = H && H.date ? `<div class="gantt__row"><span class="gantt__label">NIRSA Region 4</span><span class="gantt__flag" style="grid-column:${ym(H.date) - m0 + 2}"></span></div>` : "";
    gantt.innerHTML = `<div class="gantt__head"><span class="gantt__label">Role</span>${head}</div>${rows}${flag}`;

    const photo = imgTag(R.photo, "Campus Recreation", { sizes: "(max-width: 900px) 100vw, 400px" });
    $("#rec-feature").innerHTML =
      (H ? `<article class="rec-hl reveal">
          <div class="rec-hl__body">
            <p class="card__label">Highlight · ${esc(H.range)}</p>
            <h3>${esc(H.title)}</h3>
            <p class="rec-hl__org">${esc(H.org)}</p>
            <p>${esc(H.text)}</p>
          </div>
          <div class="rec-hl__art">${photo || ART.basketball.replace("SHOT CHART · ARC 7.24 M", "NIRSA REGION 4 · MEN&#39;S QF")}</div>
        </article>` : "") +
      (R.award ? `<article class="rec-award reveal">
          <p class="card__label">Award</p>
          <p class="rec-award__year" aria-hidden="true">${esc(R.award.year)}</p>
          <h3>${esc(R.award.title)} ${esc(R.award.year)}</h3>
          <p>${esc(R.award.text)}</p>
        </article>` : "");

    $("#rec-roles").innerHTML = R.roles.map((r, i) => `<article class="rec-role reveal${r.lead ? " is-lead" : ""}">
        <div class="rec-role__meta"><b>#${pad(R.roles.length - i)}</b><span>${esc(r.range)}</span></div>
        <h3>${esc(r.title)}</h3>
        <p>${esc(r.text)}</p>
      </article>`).join("");
  }

  /* ------------------------------ STACK ----------------------------- */
  function renderStack() {
    $("#spec").innerHTML =
      `<div class="spec__summary"><span><b>${pad(allTools.length)}</b>tools in use</span><span><b>${pad(S.stack.length)}</b>systems</span><span><b>${pad(S.timeline.length)}</b>engineering roles</span></div>` +
      S.stack.map((g) => `<div class="spec__row reveal">
        <div class="spec__key"><span class="spec__code">${esc(g.code)}</span><span class="spec__name">${esc(g.group)}</span><span class="spec__count">${pad(g.items.length)}</span></div>
        <div class="spec__items"><ul class="chips" aria-label="${esc(g.group)}">${g.items.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div>
      </div>`).join("");
  }

  /* ------------------------------ ABOUT ----------------------------- */
  function renderAbout() {
    const photo = imgTag(S.about.photo, S.about.photoAlt, { sizes: "(max-width: 900px) 90vw, 420px" });
    $("#about-media").innerHTML = photo
      ? `<figure class="frame">${photo}<figcaption>${esc(S.about.photoCaption || "")}</figcaption></figure>`
      : `<div class="about-card" aria-hidden="true"><svg viewBox="0 0 200 250">
          <g fill="none" stroke="currentColor" style="color:var(--line-2)">
            <circle cx="100" cy="110" r="78"/><circle cx="100" cy="110" r="56" stroke-dasharray="2 6"/>
            <ellipse cx="100" cy="110" rx="92" ry="30" transform="rotate(-20 100 110)" style="stroke:var(--orbit);opacity:.5"/>
          </g>
          <use href="#i-mark" x="62" y="72" width="76" height="76" style="color:var(--text)"/>
          <text x="100" y="222" text-anchor="middle" style="font:500 8px var(--f-mono);fill:var(--muted);letter-spacing:.16em">32.7357° N · 97.1081° W</text>
          <text x="100" y="236" text-anchor="middle" style="font:500 7px var(--f-mono);fill:var(--dim);letter-spacing:.2em">ARLINGTON · TEXAS</text>
        </svg></div>`;
    $("#about-text").innerHTML = S.about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("");
    $("#about-facts").innerHTML = S.about.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
  }

  /* ----------------------------- BEYOND ----------------------------- */
  const ART = {
    space: `<svg viewBox="0 0 200 150" aria-hidden="true">
      ${Array.from({ length: 26 }, (_, i) => `<circle cx="${(i * 73) % 200}" cy="${(i * 41) % 150}" r="${i % 5 ? 0.6 : 1.1}" fill="rgba(255,255,255,.55)"/>`).join("")}
      <ellipse class="stroke stroke--b" cx="100" cy="75" rx="80" ry="26" transform="rotate(-14 100 75)"/>
      <ellipse class="stroke" cx="100" cy="75" rx="56" ry="56" stroke-dasharray="2 5"/>
      <circle cx="100" cy="75" r="22" fill="#0f1216" class="stroke"/>
      <path class="stroke stroke--b" d="M80 66q20 8 40 0M80 84q20 -8 40 0" opacity=".5"/>
      <g class="spin"><circle class="fill-a" cx="156" cy="75" r="3.2"/></g>
      <text class="txt" x="10" y="142">APOAPSIS · PERIAPSIS</text></svg>`,
    motorsport: (() => {
      const cx = 100, cy = 112, R = 64, f = (n) => n.toFixed(1);
      const at = (v, r) => { const a = Math.PI + (v / 9) * Math.PI; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
      let s = `<path class="stroke" d="M${f(at(0, R)[0])} ${f(at(0, R)[1])}A${R} ${R} 0 0 1 ${f(at(9, R)[0])} ${f(at(9, R)[1])}"/>`;
      const [ra, rb] = [at(7, R), at(9, R)];
      s += `<path class="stroke stroke--a" stroke-width="4" d="M${f(ra[0])} ${f(ra[1])}A${R} ${R} 0 0 1 ${f(rb[0])} ${f(rb[1])}"/>`;
      for (let v = 0; v <= 9; v++) {
        const [x1, y1] = at(v, R - 3), [x2, y2] = at(v, R - 11), [tx, ty] = at(v, R - 22);
        s += `<line class="stroke${v >= 7 ? " stroke--a" : ""}" x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}"/>`;
        s += `<text class="txt" x="${f(tx)}" y="${f(ty + 3)}" text-anchor="middle"${v >= 7 ? ' style="fill:var(--accent)"' : ""}>${v}</text>`;
      }
      const [nx, ny] = at(6.4, R - 14);
      s += `<line class="stroke stroke--a" x1="${cx}" y1="${cy}" x2="${f(nx)}" y2="${f(ny)}" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="4" class="fill-a"/>`;
      s += `<rect x="128" y="20" width="9" height="5" fill="var(--ok)"/><rect x="140" y="20" width="9" height="5" fill="var(--ok)"/><rect x="152" y="20" width="9" height="5" fill="var(--signal)"/><rect x="164" y="20" width="9" height="5" fill="var(--accent)"/>`;
      return `<svg viewBox="0 0 200 150" aria-hidden="true">${s}<text class="txt" x="100" y="136" text-anchor="middle">×1000 R/MIN</text><text class="txt" x="14" y="25">SHIFT</text></svg>`;
    })(),
    basketball: `<svg viewBox="0 0 200 150" aria-hidden="true">
      <rect class="stroke" x="16" y="14" width="168" height="124"/>
      <rect class="stroke" x="72" y="14" width="56" height="70"/>
      <circle class="stroke" cx="100" cy="84" r="20"/>
      <path class="stroke stroke--a" d="M30 14v26a70 70 0 0 0 140 0V14"/>
      <line class="stroke" x1="86" y1="26" x2="114" y2="26"/><circle class="stroke stroke--a" cx="100" cy="32" r="5"/>
      <circle class="fill-a" cx="132" cy="104" r="3"/><path class="stroke stroke--s" d="M132 104q-10 -60 -32 -72" stroke-dasharray="3 4"/>
      <text class="txt" x="20" y="148">SHOT CHART · ARC 7.24 M</text></svg>`,
    train: `<svg viewBox="0 0 200 150" aria-hidden="true">
      ${[46, 58, 52, 64, 60, 72, 68, 80].map((h, i) => `<rect x="${22 + i * 20}" y="${118 - h}" width="12" height="${h}" fill="rgba(255,255,255,${0.08 + i * 0.03})"/>`).join("")}
      <path class="stroke stroke--a" d="M14 70l18 0 6 -14 8 30 7 -22 6 6 16 0 6 -16 8 30 7 -22 6 6 16 0 6 -14 8 28 7 -20 6 6 30 0"/>
      <line class="stroke" x1="14" y1="118" x2="186" y2="118"/>
      <text class="txt" x="14" y="138">SPLITS · HR · LOAD</text></svg>`,
  };

  function renderInterests() {
    $("#interests").innerHTML = S.interests.map((it) => {
      const photo = imgTag(it.photo, it.photoAlt || `${it.title}`, { sizes: "(max-width: 640px) 100vw, 300px" });
      return `<article class="interest reveal">
        <div class="interest__art">${photo || ART[it.id] || ""}</div>
        <div class="interest__body">
          <div class="interest__meta"><b>${esc(it.code)}</b><span>${esc(it.tag)}</span></div>
          <h3>${esc(it.title)}</h3>
          <p>${esc(it.text)}</p>
        </div>
      </article>`;
    }).join("");
  }

  /* ----------------------------- CONTACT ---------------------------- */
  function renderContact() {
    const rows = [
      ["linkedin", "LinkedIn", "in/dhanush-srinivas", S.links.linkedin, true],
      ["github", "GitHub", "@Dev-Dhanush-hub", S.links.github, true],
    ];
    if (S.links.email) rows.push(["mail", "Email", S.links.email, `mailto:${S.links.email}`, false]);
    if (S.links.resume) rows.push(["doc", "Resume", "Download PDF", S.links.resume, false]);
    $("#contact-list").innerHTML = rows.map(([ic, k, v, href, external]) =>
      `<li><a href="${esc(href)}"${external ? ' target="_blank" rel="noopener"' : ""}${ic === "doc" ? " download" : ""}>
        ${icon(ic)}<span class="k">${esc(k)}</span><span class="v">${esc(v)}</span><span class="go">${icon("arrow")}</span></a></li>`).join("");
    $("#year").textContent = new Date().getFullYear();
  }

  /* --------------------------- NAV / SCROLL ------------------------- */
  function initNav() {
    const nav = $("#nav"), fill = $("#revbar-fill"), burger = $("#nav-burger"), links = $("#nav-links");
    let ticking = false;
    const onScroll = () => {
      const y = window.scrollY, max = document.documentElement.scrollHeight - innerHeight;
      nav.classList.toggle("is-scrolled", y > 20);
      fill.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      ticking = false;
    };
    addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
    onScroll();

    const closeMenu = () => { links.classList.remove("is-open"); burger.setAttribute("aria-expanded", "false"); burger.setAttribute("aria-label", "Open menu"); };
    burger.addEventListener("click", () => {
      const open = !links.classList.contains("is-open");
      links.classList.toggle("is-open", open);
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    links.addEventListener("click", (e) => { if (e.target.closest("a")) closeMenu(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && links.classList.contains("is-open")) { closeMenu(); burger.focus(); } });

    // Active section highlight
    const map = new Map($$("a", links).map((a) => [a.getAttribute("href").slice(1), a]));
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        map.forEach((a) => { a.classList.remove("is-active"); a.removeAttribute("aria-current"); });
        const a = map.get(en.target.id);
        if (a) { a.classList.add("is-active"); a.setAttribute("aria-current", "true"); }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main > section[id]").forEach((s) => spy.observe(s));

    // Reveal on scroll
    if (reduceMotion.matches || !("IntersectionObserver" in window)) { $$(".reveal").forEach((n) => n.classList.add("is-in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    $$(".reveal").forEach((n) => io.observe(n));
  }

  /* ---------------------------- STARFIELD --------------------------- */
  function initStarfield() {
    const cv = $("#starfield");
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    let w, h, dpr, stars = [], running = false, raf = 0, mx = 0, my = 0, tx = 0, ty = 0, shoot = null;
    const light = () => root.getAttribute("data-theme") === "light";

    function resize() {
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(260, Math.round((w * h) / 5200));
      stars = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, z: Math.random() * 0.8 + 0.2, t: Math.random() * 6.28 }));
      draw(0);
    }
    function draw(dt) {
      ctx.clearRect(0, 0, w, h);
      tx += (mx - tx) * 0.04; ty += (my - ty) * 0.04;
      const base = light() ? "20,24,32" : "236,233,227";
      for (const s of stars) {
        s.x -= dt * 0.006 * s.z; if (s.x < -2) s.x = w + 2;
        s.t += dt * 0.002;
        const px = s.x + tx * s.z * 14, py = s.y + ty * s.z * 10;
        const a = (0.25 + s.z * 0.6) * (0.75 + Math.sin(s.t) * 0.25);
        ctx.fillStyle = `rgba(${base},${a.toFixed(3)})`;
        ctx.fillRect(px, py, s.z * 1.6, s.z * 1.6);
      }
      if (shoot) {
        shoot.p += dt * 0.0011;
        const x = shoot.x + shoot.p * 520, y = shoot.y + shoot.p * 180;
        const g = ctx.createLinearGradient(x - 90, y - 31, x, y);
        g.addColorStop(0, "rgba(90,200,250,0)"); g.addColorStop(1, "rgba(220,240,255,.85)");
        ctx.strokeStyle = g; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x - 90, y - 31); ctx.lineTo(x, y); ctx.stroke();
        if (shoot.p > 1) shoot = null;
      } else if (Math.random() < 0.0016 * dt / 16) {
        shoot = { x: Math.random() * w * 0.6, y: Math.random() * h * 0.4, p: 0 };
      }
    }
    let last = 0;
    function loop(t) { const dt = Math.min(48, t - (last || t)); last = t; draw(dt); raf = requestAnimationFrame(loop); }
    function start() { if (running || reduceMotion.matches) return; running = true; last = 0; raf = requestAnimationFrame(loop); }
    function stop() { running = false; cancelAnimationFrame(raf); }

    resize();
    let rT; addEventListener("resize", () => { clearTimeout(rT); rT = setTimeout(resize, 150); });
    addEventListener("pointermove", (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; }, { passive: true });
    new IntersectionObserver(([en]) => (en.isIntersecting ? start() : stop())).observe(cv);
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
    reduceMotion.addEventListener?.("change", () => (reduceMotion.matches ? (stop(), draw(0)) : start()));
    window.__redrawStars = () => draw(0);
  }

  /* ---------------------------- TELEMETRY --------------------------- */
  function initTelemetry() {
    const clock = $("#status-clock"), path = $("#trace-path");
    const fmt = new Intl.DateTimeFormat("en-US", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: S.meta.timezone });
    const tick = () => { clock.textContent = fmt.format(new Date()) + " CT"; clock.setAttribute("datetime", new Date().toISOString()); };
    tick(); setInterval(tick, 15000);

    let phase = 0;
    const trace = () => {
      let d = "";
      for (let i = 0; i <= 60; i++) {
        const x = (i / 60) * 200;
        const y = 18 + Math.sin(i * 0.35 + phase) * 7 * Math.sin(i * 0.07 + phase * 0.3) + Math.sin(i * 1.3 + phase * 2) * 2;
        d += `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
      }
      path.setAttribute("d", d);
    };
    trace();
    if (reduceMotion.matches) return;
    let visible = true;
    new IntersectionObserver(([en]) => (visible = en.isIntersecting)).observe(path.closest(".status"));
    setInterval(() => { if (visible && !document.hidden) { phase += 0.12; trace(); } }, 60);
  }

  /* ------------------------ THEME / RACE MODE ----------------------- */
  const toast = (() => {
    let t; const el = $("#toast");
    return (msg) => { el.textContent = msg; el.classList.add("is-on"); clearTimeout(t); t = setTimeout(() => el.classList.remove("is-on"), 2200); };
  })();
  const store = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };

  function setTheme(next) {
    root.setAttribute("data-theme", next);
    store("ds-theme", next);
    $('meta[name="theme-color"]').setAttribute("content", next === "light" ? "#f2f0eb" : "#07080b");
    window.__redrawStars && window.__redrawStars();
    toast(next === "light" ? "Day stage · light theme" : "Night stage · dark theme");
  }
  const toggleTheme = () => setTheme(root.getAttribute("data-theme") === "light" ? "dark" : "light");

  function setRace(on, quiet) {
    root.toggleAttribute("data-race", false);
    if (on) root.setAttribute("data-race", "on");
    store("ds-race", on ? "1" : "0");
    const btn = $("#race-toggle");
    btn.setAttribute("aria-pressed", String(on));
    $$("[data-race-text]").forEach((n) => {
      n.dataset.base = n.dataset.base || n.textContent;
      n.textContent = on ? n.dataset.raceText : n.dataset.base;
    });
    if (!quiet) toast(on ? "Race mode · telemetry yellow, lights out" : "Race mode off · back to pit lane");
  }
  const toggleRace = () => setRace(root.getAttribute("data-race") !== "on");

  /* ----------------------------- DIALOGS ---------------------------- */
  function makeDialog(el, { onOpen, onClose } = {}) {
    let opener = null;
    const focusables = () => $$('button, [href], input, [tabindex]:not([tabindex="-1"])', el).filter((n) => !n.hidden && n.offsetParent !== null);
    function open() {
      opener = document.activeElement;
      el.hidden = false;
      document.body.style.overflow = "hidden";
      onOpen && onOpen();
    }
    function close() {
      if (el.hidden) return;
      el.hidden = true;
      document.body.style.overflow = "";
      onClose && onClose();
      opener && opener.focus && opener.focus();
    }
    el.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) close(); });
    el.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { e.preventDefault(); close(); }
      if (e.key === "Tab") {
        const f = focusables(); if (!f.length) return;
        const first = f[0], lastEl = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus(); }
        else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
      }
    });
    return { open, close, get isOpen() { return !el.hidden; } };
  }

  /* -------------------------- MISSION CONTROL ----------------------- */
  let mcTimer = 0;
  const loadedAt = performance.now();
  const mission = makeDialog($("#mission"), {
    onOpen() { renderMC(); mcTimer = setInterval(renderMC, 1000); $(".mc__close").focus(); },
    onClose() { clearInterval(mcTimer); },
  });
  function renderMC() {
    const now = new Date();
    const ct = new Intl.DateTimeFormat("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false, timeZone: S.meta.timezone }).format(now);
    const you = new Intl.DateTimeFormat("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).format(now);
    const up = Math.floor((performance.now() - loadedAt) / 1000);
    const max = document.documentElement.scrollHeight - innerHeight;
    const cells = [
      ["Arlington, TX", ct, "Central Time"],
      ["Your clock", you, Intl.DateTimeFormat().resolvedOptions().timeZone || ""],
      ["Session", `${pad(Math.floor(up / 60))}:${pad(up % 60)}`, "since page load"],
      ["Viewport", `${innerWidth}×${innerHeight}`, `${devicePixelRatio || 1}× pixel ratio`],
      ["Scroll depth", `${max > 0 ? Math.round((scrollY / max) * 100) : 0}%`, "of this page"],
      ["Motion", reduceMotion.matches ? "Reduced" : "Full", "prefers-reduced-motion"],
      ["Theme", root.getAttribute("data-theme") === "light" ? "Day" : "Night", "Ctrl+K → Toggle theme"],
      ["Race mode", root.getAttribute("data-race") === "on" ? "Engaged" : "Off", "Ctrl+K → Race mode"],
      ["Payload", `${S.projects.length} projects`, `${allTools.length} tools · ${S.timeline.length} log entries`],
    ];
    $("#mc-grid").innerHTML = cells.map(([k, v, s]) => `<dl class="mc__cell"><dt>${esc(k)}</dt><dd>${esc(v)}<small>${esc(s)}</small></dd></dl>`).join("");
  }

  /* ----------------------------- PALETTE ---------------------------- */
  const go = (id) => () => { const n = document.getElementById(id); if (n) n.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth" }); };
  const openUrl = (u) => () => window.open(u, "_blank", "noopener");
  const commands = [
    ["Navigate", "Go to Projects", "→", go("work")],
    ["Navigate", "Go to Timeline", "→", go("timeline")],
    ["Navigate", "Go to Campus Rec", "→", go("campus-rec")],
    ["Navigate", "Go to Tech Stack", "→", go("stack")],
    ["Navigate", "Go to About", "→", go("about")],
    ["Navigate", "Go to Beyond the Code", "→", go("beyond")],
    ["Navigate", "Go to Contact", "→", go("contact")],
    ["Navigate", "Back to top", "↑", go("top")],
    ["Links", "Open GitHub", "gh", openUrl(S.links.github)],
    ["Links", "Open LinkedIn", "in", openUrl(S.links.linkedin)],
    ["Links", S.links.resume ? "Download Resume" : "View Resume (LinkedIn)", "cv", S.links.resume ? () => { const a = document.createElement("a"); a.href = S.links.resume; a.download = ""; a.click(); } : openUrl(S.links.linkedin)],
    ...(S.links.email ? [["Links", "Copy email address", "@", () => {
      (navigator.clipboard ? navigator.clipboard.writeText(S.links.email) : Promise.reject()).then(() => toast("Email copied"), () => (location.href = `mailto:${S.links.email}`));
    }]] : []),
    ...S.projects.map((p) => ["Source", `${p.title}`, "</>", openUrl(p.repo)]),
    ["System", "Toggle theme", "◐", toggleTheme],
    ["System", "Toggle race mode", "⚑", toggleRace],
    ["System", "Open Mission Control", "◎", () => setTimeout(mission.open, 30)],
  ].map(([group, label, ic, run], i) => ({ id: `cmd-${i}`, group, label, ic, run }));

  const pInput = $("#palette-input"), pList = $("#palette-list");
  let filtered = commands, sel = 0;
  const palette = makeDialog($("#palette"), {
    onOpen() { pInput.value = ""; filterCmds(); pInput.focus(); },
  });
  function filterCmds() {
    const q = pInput.value.trim().toLowerCase();
    filtered = commands.filter((c) => !q || `${c.group} ${c.label}`.toLowerCase().includes(q));
    sel = 0; drawCmds();
  }
  function drawCmds() {
    if (!filtered.length) { pList.innerHTML = `<li class="palette__empty" role="presentation">No matching command</li>`; pInput.removeAttribute("aria-activedescendant"); return; }
    let html = "", g = "";
    filtered.forEach((c, i) => {
      if (c.group !== g) { g = c.group; html += `<li class="palette__group" role="presentation">${esc(g)}</li>`; }
      html += `<li class="palette__item" id="${c.id}" role="option" aria-selected="${i === sel}" data-i="${i}"><span class="ic" aria-hidden="true">${esc(c.ic)}</span>${esc(c.label)}${i === sel ? '<span class="hint" aria-hidden="true">↵</span>' : ""}</li>`;
    });
    pList.innerHTML = html;
    pInput.setAttribute("aria-activedescendant", filtered[sel].id);
    const cur = document.getElementById(filtered[sel].id); cur && cur.scrollIntoView({ block: "nearest" });
  }
  function runCmd(i) { const c = filtered[i]; if (!c) return; palette.close(); c.run(); }
  pInput.addEventListener("input", filterCmds);
  pInput.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); sel = (sel + 1) % filtered.length; drawCmds(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); sel = (sel - 1 + filtered.length) % filtered.length; drawCmds(); }
    else if (e.key === "Enter") { e.preventDefault(); runCmd(sel); }
  });
  pList.addEventListener("click", (e) => { const it = e.target.closest(".palette__item"); if (it) runCmd(+it.dataset.i); });
  pList.addEventListener("mousemove", (e) => { const it = e.target.closest(".palette__item"); if (it && +it.dataset.i !== sel) { sel = +it.dataset.i; drawCmds(); } });

  /* ------------------------------ KONAMI ---------------------------- */
  const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
  let kIdx = 0;
  function launch() {
    toast("Launch sequence · all systems go 🚀");
    if (reduceMotion.matches) return;
    const box = document.createElement("div");
    box.className = "launch"; box.setAttribute("aria-hidden", "true");
    box.innerHTML = Array.from({ length: 9 }, (_, i) => `<i style="top:${10 + i * 10}%;animation-delay:${(i % 3) * 0.12 + Math.random() * 0.2}s"></i>`).join("");
    document.body.appendChild(box);
    setTimeout(() => box.remove(), 1800);
  }

  /* ------------------------------ GLOBAL ---------------------------- */
  function initGlobalKeys() {
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        palette.isOpen ? palette.close() : (mission.close(), palette.open());
        return;
      }
      const typing = /input|textarea|select/i.test(e.target.tagName);
      if (!typing) {
        const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
        kIdx = k === KONAMI[kIdx] ? kIdx + 1 : k === KONAMI[0] ? 1 : 0;
        if (kIdx === KONAMI.length) { kIdx = 0; launch(); }
      }
    });
    $("#palette-open").addEventListener("click", palette.open);
    $("#footer-palette").addEventListener("click", palette.open);
    $("#race-toggle").addEventListener("click", toggleRace);
  }

  /* ------------------------------- BOOT ----------------------------- */
  renderHero();
  renderProjects();
  renderTimeline();
  renderCampusRec();
  renderStack();
  renderAbout();
  renderInterests();
  renderContact();
  initNav();
  initStarfield();
  initTelemetry();
  initGlobalKeys();
  setRace(root.getAttribute("data-race") === "on", true);
})();
