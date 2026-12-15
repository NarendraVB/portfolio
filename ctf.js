(() => {
  const $ = (q, el = document) => el.querySelector(q);
  const $$ = (q, el = document) => [...el.querySelectorAll(q)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const LV = { easy: 1, medium: 2, hard: 3, insane: 4 };

  /* ---------- data (+ ?demo=N preview mode) ---------- */
  let ctfs = [...(window.CTFS || [])];
  const demo = parseInt(new URLSearchParams(location.search).get("demo"), 10);
  if (demo > 0) {
    const cats = ["web", "crypto", "forensics", "pwn", "rev", "osint", "linux", "misc"];
    const diffs = Object.keys(LV);
    ctfs = Array.from({ length: demo }, (_, i) => ({
      slug: "demo-" + i, name: `Demo CTF #${i + 1}`, platform: "demo",
      date: `20${24 + ((i / 40) | 0)}-${String((i % 12) + 1).padStart(2, "0")}`,
      difficulty: diffs[(i * 7) % 4], categories: [cats[i % cats.length], cats[(i * 3) % cats.length]].filter((v, k, a) => a.indexOf(v) === k),
      result: "", summary: "Placeholder tile for previewing the layout.", writeup: i % 3 ? "" : "writeups/_TEMPLATE.md",
    }));
  }
  // oldest first, so the wall fills up like a contribution graph; undated go last
  ctfs.sort((a, b) => (a.date || "9999").localeCompare(b.date || "9999"));

  /* ---------- stats + filters ---------- */
  const cats = [...new Set(ctfs.flatMap((c) => c.categories || []))].sort();
  const withWU = ctfs.filter((c) => c.writeup).length;
  $("#ctf-stats").innerHTML = `
    <span><b>${ctfs.length}</b> ctf${ctfs.length === 1 ? "" : "s"}</span>
    <span><b>${withWU}</b> writeup${withWU === 1 ? "" : "s"}</span>
    <span><b>${cats.length}</b> categor${cats.length === 1 ? "y" : "ies"}</span>
    ${demo > 0 ? `<span class="demo-flag">demo mode: ${demo} fake tiles</span>` : ""}`;

  let filter = "all";
  $("#ctf-filters").innerHTML = ["all", ...cats].map((c) => `<button class="chip-btn mono${c === "all" ? " on" : ""}" data-f="${esc(c)}">${esc(c)}</button>`).join("");
  $("#ctf-filters").addEventListener("click", (e) => {
    const b = e.target.closest("[data-f]"); if (!b) return;
    filter = b.dataset.f;
    $$(".chip-btn").forEach((x) => x.classList.toggle("on", x === b));
    applyFilter();
  });
  const match = (c) => filter === "all" || (c.categories || []).includes(filter);
  function applyFilter() {
    $$(".tile[data-i]").forEach((t) => t.classList.toggle("dim", !match(ctfs[t.dataset.i])));
    $$(".ctf-item").forEach((li) => (li.hidden = !match(ctfs[li.dataset.i])));
  }

  /* ---------- the wall: tiles shrink as the list grows ---------- */
  const wall = $("#wall");
  function fit(n, W, H) {
    // biggest square tile so that n tiles fit inside W × H
    for (let s = 112; s >= 6; s--) {
      const gap = Math.max(2, Math.round(s * 0.14));
      const cols = Math.max(1, Math.floor((W + gap) / (s + gap)));
      const rows = Math.ceil(n / cols);
      if (rows * (s + gap) - gap <= H) return { s, gap, cols, rows };
    }
    const gap = 2, s = 6, cols = Math.floor((W + gap) / (s + gap));
    return { s, gap, cols, rows: Math.ceil(n / cols) };
  }
  let lastKey = "";
  function layout() {
    const W = wall.clientWidth;
    const H = Math.min(320, Math.max(180, innerHeight * 0.36));
    const n = Math.max(ctfs.length, 1);
    const { s, gap, cols, rows } = fit(n, W, H);
    const key = [s, cols, rows].join();
    if (key === lastKey) return; lastKey = key;
    wall.style.setProperty("--s", s + "px");
    wall.style.setProperty("--gap", gap + "px");
    wall.style.gridTemplateRows = `repeat(${rows}, ${s}px)`;
    wall.style.gridTemplateColumns = `repeat(${cols}, ${s}px)`;
    const total = rows * cols;
    let html = "";
    for (let i = 0; i < total; i++) {
      const c = ctfs[i];
      if (c) html += `<button class="tile d${LV[c.difficulty] || 1}${c.writeup ? " has-wu" : ""}" data-i="${i}" role="listitem" aria-label="${esc(c.name)}" style="--d:${i * 12}ms"></button>`;
      else html += `<span class="tile empty" style="--d:${i * 12}ms"></span>`;
    }
    wall.innerHTML = html;
    $("#wall-note").textContent = ctfs.length ? `${ctfs.length} tile${ctfs.length === 1 ? "" : "s"} · ${s}px each · grows left → right` : "no CTFs yet: add one in ctfs.js";
    applyFilter();
  }
  new ResizeObserver(layout).observe(wall);
  addEventListener("resize", layout);

  /* tooltip + click */
  const tip = $("#tip");
  wall.addEventListener("pointerover", (e) => {
    const t = e.target.closest(".tile[data-i]"); if (!t) return;
    const c = ctfs[t.dataset.i];
    tip.innerHTML = `<b>${esc(c.name)}</b><br><span class="dim">${esc([c.platform, fmtDate(c.date), c.difficulty].filter(Boolean).join(" · "))}</span>${c.writeup ? `<br><span class="g">✎ writeup available</span>` : ""}`;
    tip.classList.add("on");
  });
  wall.addEventListener("pointerout", (e) => { if (e.target.closest(".tile[data-i]")) tip.classList.remove("on"); });
  addEventListener("pointermove", (e) => { tip.style.left = Math.min(e.clientX + 16, innerWidth - 260) + "px"; tip.style.top = e.clientY + 18 + "px"; });
  wall.addEventListener("click", (e) => {
    const t = e.target.closest(".tile[data-i]"); if (!t) return;
    const li = $(`.ctf-item[data-i="${t.dataset.i}"]`);
    li.scrollIntoView({ behavior: "smooth", block: "center" });
    li.classList.remove("flash"); void li.offsetWidth; li.classList.add("flash");
  });

  /* ---------- the list ---------- */
  function fmtDate(d) {
    if (!d) return "";
    const [y, m, day] = d.split("-");
    if (!m) return y;
    const mon = new Date(+y, +m - 1, 1).toLocaleString("en", { month: "short" });
    return day ? `${+day} ${mon} ${y}` : `${mon} ${y}`;
  }
  // newest first in the list
  const order = ctfs.map((c, i) => i).reverse();
  $("#ctf-list").innerHTML = ctfs.length ? order.map((i) => {
    const c = ctfs[i];
    return `<li class="ctf-item" data-i="${i}">
      <span class="ctf-tile t d${LV[c.difficulty] || 1}"></span>
      <div class="ctf-body">
        <div class="ctf-meta mono dim">${esc([c.platform, fmtDate(c.date)].filter(Boolean).join(" · "))}</div>
        <h3>${esc(c.name)}</h3>
        ${c.summary ? `<p>${esc(c.summary)}</p>` : ""}
        <div class="chips">
          <span class="chip diff d${LV[c.difficulty] || 1}">${esc(c.difficulty || "easy")}</span>
          ${(c.categories || []).map((x) => `<span class="chip">${esc(x)}</span>`).join("")}
          ${c.result ? `<span class="chip res">${esc(c.result)}</span>` : ""}
        </div>
      </div>
      <div class="ctf-actions">
        ${c.writeup ? `<button class="btn btn-solid" data-wu="${i}">view writeup →</button>` : `<span class="btn ghost">writeup soon</span>`}
        ${c.link ? `<a class="mono dim ext" href="${esc(c.link)}" target="_blank" rel="noopener">challenge ↗</a>` : ""}
      </div>
    </li>`;
  }).join("") : `<li class="empty mono">Nothing here yet. Add your first CTF in <code>ctfs.js</code>.</li>`;

  /* ---------- writeup reader ---------- */
  const reader = $("#reader");
  async function openWU(i, push = true) {
    const c = ctfs[i]; if (!c || !c.writeup) return;
    $("#reader-path").textContent = c.writeup;
    $("#reader-head").innerHTML = `<div class="mono dim">${esc([c.platform, fmtDate(c.date), c.difficulty].filter(Boolean).join(" · "))}</div><h2 id="reader-title">${esc(c.name)}</h2>`;
    $("#reader-body").innerHTML = `<p class="mono dim">$ cat ${esc(c.writeup)}…</p>`;
    reader.classList.add("open"); reader.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden";
    if (push) history.replaceState(null, "", "#writeup/" + c.slug);
    try {
      const r = await fetch(c.writeup); if (!r.ok) throw 0;
      const md = await r.text();
      $("#reader-body").innerHTML = window.marked ? marked.parse(md) : `<pre>${esc(md)}</pre>`;
      $$("#reader-body a").forEach((a) => { a.target = "_blank"; a.rel = "noopener"; });
      $(".reader-panel").scrollTop = 0;
    } catch { $("#reader-body").innerHTML = `<p class="err mono">couldn't load ${esc(c.writeup)}</p>`; }
  }
  function closeWU() {
    reader.classList.remove("open"); reader.setAttribute("aria-hidden", "true"); document.body.style.overflow = "";
    history.replaceState(null, "", location.pathname + location.search);
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-wu]"); if (b) openWU(+b.dataset.wu);
    if (e.target.closest("[data-close]")) closeWU();
  });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && reader.classList.contains("open")) closeWU(); });
  const deep = location.hash.match(/^#writeup\/(.+)$/);
  if (deep) { const i = ctfs.findIndex((c) => c.slug === decodeURIComponent(deep[1])); if (i >= 0) openWU(i, false); }

  /* ---------- cursor + misc ---------- */
  $("#year").textContent = new Date().getFullYear();
  const cur = $(".cursor"); let x = -100, y = -100, cx = x, cy = y;
  addEventListener("pointermove", (e) => {
    x = e.clientX; y = e.clientY;
    document.documentElement.style.setProperty("--mx", x + "px");
    document.documentElement.style.setProperty("--my", y + "px");
  });
  (function loop() { cx += (x - cx) * 0.2; cy += (y - cy) * 0.2; cur.style.left = cx + "px"; cur.style.top = cy + "px"; requestAnimationFrame(loop); })();
  document.addEventListener("pointerover", (e) => cur.classList.toggle("hot", !!e.target.closest("a,button,.tile[data-i]")));
})();
