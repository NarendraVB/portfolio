(() => {
  const S = window.SITE;
  const $ = (q, el = document) => el.querySelector(q);
  const $$ = (q, el = document) => [...el.querySelectorAll(q)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const GLYPHS = "!<>-_\\/[]{}—=+*^?#01";

  /* ---------------- boot sequence ---------------- */
  function boot() {
    const el = $("#boot");
    if (sessionStorage.getItem("booted") || reduced) { el.remove(); return Promise.resolve(); }
    document.body.classList.add("booting");
    const lines = [
      ['d', "[    0.000000] nar7n-os 6.1.0 #1 SMP x86_64"],
      ['d', "[    0.041337] loading kernel modules…"],
      ['ok', "[  OK  ] Mounted /home/narendra/projects"],
      ['ok', "[  OK  ] Started packet_sniffer.service (raw socket)"],
      ['ok', "[  OK  ] Loaded fernet keyring (1 key, 0 leaks)"],
      ['ok', "[  OK  ] Reached target SIEM triage (splunk, elastic)"],
      ['w', "[ WARN ] coffee levels low — continuing anyway"],
      ['ok', "[  OK  ] Started portfolio.target"],
      ['d', ""],
      ['ok', "welcome, visitor. access granted."],
    ];
    const log = $("#boot-log");
    let i = 0, done = false;
    return new Promise((res) => {
      const finish = () => {
        if (done) return; done = true;
        sessionStorage.setItem("booted", 1);
        el.classList.add("done");
        document.body.classList.remove("booting");
        setTimeout(() => el.remove(), 700);
        removeEventListener("keydown", finish); el.removeEventListener("click", finish);
        res();
      };
      addEventListener("keydown", finish); el.addEventListener("click", finish);
      const step = () => {
        if (done) return;
        if (i >= lines.length) return setTimeout(finish, 450);
        const [c, t] = lines[i++];
        log.innerHTML += `<span class="${c}">${esc(t)}</span>\n`;
        setTimeout(step, 90 + Math.random() * 120);
      };
      step();
    });
  }

  /* ---------------- text scramble ---------------- */
  function scramble(el, text, dur = 900) {
    if (reduced) { el.textContent = text; return; }
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const reveal = Math.floor(p * text.length);
      let out = "";
      for (let i = 0; i < text.length; i++) {
        if (i < reveal || text[i] === " ") out += esc(text[i]);
        else out += `<span class="s">${esc(GLYPHS[(Math.random() * GLYPHS.length) | 0])}</span>`;
      }
      el.innerHTML = out;
      if (p < 1) requestAnimationFrame(tick); else el.textContent = text;
    };
    requestAnimationFrame(tick);
  }

  /* ---------------- typed roles ---------------- */
  function typer() {
    const el = $("#typed"); let r = 0, c = 0, del = false;
    const loop = () => {
      const word = S.roles[r];
      el.textContent = word.slice(0, c);
      if (!del && c === word.length) { del = true; return setTimeout(loop, 1600); }
      if (del && c === 0) { del = false; r = (r + 1) % S.roles.length; }
      c += del ? -1 : 1;
      setTimeout(loop, del ? 28 : 55 + Math.random() * 50);
    };
    loop();
  }

  /* ---------------- cursor + spotlight ---------------- */
  function pointer() {
    const cur = $(".cursor"); let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
    addEventListener("pointermove", (e) => {
      x = e.clientX; y = e.clientY;
      document.documentElement.style.setProperty("--mx", x + "px");
      document.documentElement.style.setProperty("--my", y + "px");
    });
    const loop = () => { cx += (x - cx) * 0.2; cy += (y - cy) * 0.2; cur.style.left = cx + "px"; cur.style.top = cy + "px"; requestAnimationFrame(loop); };
    loop();
    document.addEventListener("pointerover", (e) => cur.classList.toggle("hot", !!e.target.closest("a,button,input,.work-row,.repo,.sk")));
    $$(".card").forEach((c) => c.addEventListener("pointermove", (e) => {
      const r = c.getBoundingClientRect();
      c.style.setProperty("--cx", e.clientX - r.left + "px"); c.style.setProperty("--cy", e.clientY - r.top + "px");
    }));
  }

  /* ---------------- render static content ---------------- */
  function render() {
    $("#status").textContent = S.status + " · " + S.location;
    $("#nav-resume").href = S.resume;
    $("#year").textContent = new Date().getFullYear();
    $$("[data-roll]").forEach((a) => { const t = a.textContent; a.innerHTML = `<span class="r">${t}</span><span class="r">${t}</span>`; });

    const tick = () => $("#clock").textContent = new Date().toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour12: false }) + " IST · BLR";
    tick(); setInterval(tick, 1000);

    // bio
    $("#bio").innerHTML = S.bio.map((p) => `<p class="reveal">${esc(p)}</p>`).join("") + `
      <div class="facts reveal">
        <div><span class="k">based in</span><span>${esc(S.location)}</span></div>
        <div><span class="k">degree</span><span>B.Tech CSE · VIT '26</span></div>
        <div><span class="k">focus</span><span>Blue team · AppSec · Network</span></div>
        <div><span class="k">handle</span><span class="g">${esc(S.handle)}</span></div>
      </div>`;

    // ticker — packets
    const pk = [];
    const ip = () => `192.168.56.${(Math.random() * 200 + 2) | 0}`;
    const protos = [["TCP", "SYN"], ["TCP", "ACK"], ["UDP", "53"], ["DNS", "A? github.com"], ["TCP", "PSH,ACK"], ["HTTP", "GET /"], ["TLS", "Client Hello"]];
    for (let i = 0; i < 18; i++) {
      const [p, f] = protos[i % protos.length];
      pk.push(`<span><b>${String(i).padStart(4, "0")}</b> ${ip()} → ${ip()} <u>${p}</u> ${f} len=${(Math.random() * 1400 + 40) | 0}</span>`);
    }
    const msgs = ["<span><u>★</u> captured by packet_sniffer.py: raw bytes, no libraries</span>", "<span><u>★</u> available for SOC / security roles</span>"];
    const all = [...pk.slice(0, 9), msgs[0], ...pk.slice(9), msgs[1]].join("");
    $("#ticker").innerHTML = all + all;

    // projects
    $("#work-list").innerHTML = S.projects.map((p, i) => `
      <li class="work-item reveal" data-i="${i}">
        <div class="work-row" role="button" tabindex="0" aria-expanded="false">
          <span class="n">${String(i + 1).padStart(2, "0")}</span>
          <h3>${esc(p.title)}</h3>
          <span class="kind">${esc(p.kind)}</span>
          <span class="yr ${p.year === "WIP" ? "wip" : ""}">${esc(p.year)}</span>
        </div>
        <div class="work-detail"><div><div class="inner">
          <div><p>${esc(p.summary)}</p>
            <div class="chips">${p.stack.map((s) => `<span class="chip">${esc(s)}</span>`).join("")}</div>
            ${p.repo ? `<a class="repo-link" href="${esc(p.repo)}" target="_blank" rel="noopener">view source ↗</a>` : `<span class="repo-link private">private repo · demo on request</span>`}
          </div>
          <ul>${p.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        </div></div></div>
      </li>`).join("");
    $$(".work-row").forEach((row) => {
      const toggle = () => { const it = row.parentElement; it.classList.toggle("open"); row.setAttribute("aria-expanded", it.classList.contains("open")); };
      row.addEventListener("click", toggle);
      row.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
    });

    // journey
    if ($("#journey-list")) $("#journey-list").innerHTML = S.journey.map((j, i) => `
      <div class="j reveal ${i === S.journey.length - 1 ? "head" : ""}">
        <div class="when">${esc(j.when)}</div>
        <div><span class="tag">(${esc(j.tag)})</span><h4>${esc(j.title)}</h4><p>${esc(j.text)}</p></div>
      </div>`).join("");

    // experience
    $("#xp-list").innerHTML = S.experience.map((x) => `
      <div class="xp-item reveal">
        <div class="when">${esc(x.when)}</div>
        <h4>${esc(x.role)}</h4><div class="org">${esc(x.org)}</div>
        ${x.points.length ? `<ul>${x.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
      </div>`).join("");

    // skills
    $("#skill-list").innerHTML = S.skills.map((g) => `
      <div class="sk-group reveal"><h5>${esc(g.group)}</h5>
        <div class="tags">${g.items.map((s) => `<span class="sk ${g.level}">${esc(s)}</span>`).join("")}</div>
      </div>`).join("");

    // contact
    $("#mail-text").textContent = S.email;
    $("#mail-btn").addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(S.email); } catch { location.href = "mailto:" + S.email; return; }
      const b = $("#mail-btn"); b.classList.add("copied"); $(".mail-hint", b).textContent = "copied ✓";
      setTimeout(() => { b.classList.remove("copied"); $(".mail-hint", b).textContent = "click to copy"; }, 1800);
    });
    const soc = [["GitHub", S.links.github], ["LinkedIn", S.links.linkedin], ["TryHackMe", S.links.tryhackme], ["LeetCode", S.links.leetcode], ["Email", "mailto:" + S.email], ["Resume ↓", S.resume]];
    $("#socials").innerHTML = soc.filter(([, u]) => u).map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${n}</a>`).join("");
  }

  /* ---------------- project hover preview ---------------- */
  const PREVIEWS = {
    packet: `<span class="d">$ sudo python sniffer.py -i eth0</span>
<span class="a">[ETH]</span> 08:00:27:aa → 08:00:27:bb  type=0x0800
 <span class="a">[IPv4]</span> 192.168.56.101 → 1.1.1.1 ttl=64
  <span class="a">[UDP]</span> 51544 → 53  len=41
   <span class="a">[DNS]</span> Q  A  github.com
<span class="a">[ETH]</span> 08:00:27:bb → 08:00:27:aa
 <span class="a">[IPv4]</span> 10.0.2.15 → 140.82.121.4
  <span class="a">[TCP]</span> 443 → 50122 [SYN,ACK]
      seq=0x9f3a12c0 ack=0x1b2c3d4f`,
    lab: `<span class="d">$ nmap -sV -p- 192.168.56.101</span>
PORT     STATE SERVICE  VERSION
21/tcp   open  ftp      vsftpd 2.3.4
22/tcp   open  ssh      OpenSSH 4.7p1
80/tcp   open  http     Apache 2.2.8
3306/tcp open  mysql    MySQL 5.0.51a
<span class="r">[!] vsftpd 2.3.4 → known backdoor</span>
<span class="d">msf6 ></span> use exploit/unix/ftp/...
<span class="a">[*] remediation documented ✓</span>`,
    crypto: `<span class="d">$ python main.py encrypt secrets.pdf</span>
[+] key loaded   keys/secret.key
[+] AES-128-CBC + HMAC-SHA256 (Fernet)
[+] wrote secrets.pdf.enc
<span class="d">$ python main.py decrypt tampered.enc</span>
<span class="r">[x] InvalidToken: integrity check failed</span>
<span class="a">    file was modified, refusing</span>`,
    api: `<span class="d">POST /workflows/42/approve</span>
Authorization: Bearer eyJhbGciOi…
<span class="a">→ role=viewer</span>
<span class="r">403 Forbidden  (RBAC: approver required)</span>
<span class="d">audit_log:</span>
  ts=2026-03-11T10:22Z user=17
  action=approve result=DENIED`,
    ops: `<span class="d">alingal-ops / dashboard</span>
┌ projects ─────────── 12 active ┐
│ ▓▓▓▓▓▓▓▓░░  site measurement  │
│ ▓▓▓▓▓░░░░░  material order    │
│ ▓▓▓▓▓▓▓▓▓░  handover          │
└───────────────────────────────┘
<span class="a">auth: signups=off  mfa=on  rl=on</span>`,
    auth: `<span class="d">$ python main.py</span>
1) register  2) login  3) exit
> 1
username: narendra
password: ************
<span class="a">[+] hashed with bcrypt (cost=12)</span>
<span class="d">$2b$12$Kf8…q3Xe  (salted)</span>
<span class="a">[✓] 7 passed in 0.42s</span>`,
    scan: `<span class="d">$ python main.py -t 192.168.56.101 -p 1-1024 -T 100</span>
[+] scanning 1024 ports, 100 threads
 22/tcp  open   SSH-2.0-OpenSSH_4.7p1
 80/tcp  open   Apache/2.2.8 (Ubuntu)
139/tcp  open
445/tcp  open
<span class="a">[✓] done in 3.1s</span>`,
    ai: `<span class="d">sentinel.ai :: agent runtime</span>
  ┌──────────┐     ┌──────────┐
  │  agent   │ ──▶ │ sentinel │ ──▶ tools
  └──────────┘     └────┬─────┘
                       ▼
                  <span class="a">policy · audit</span>
<span class="a">status: building… write-up soon</span>`,
  };
  function previews() {
    const pv = $("#preview"), pre = $("pre", pv);
    let x = 0, y = 0, px = 0, py = 0, on = false;
    $$(".work-item").forEach((it) => {
      const row = $(".work-row", it);
      row.addEventListener("pointerenter", () => { pre.innerHTML = PREVIEWS[S.projects[it.dataset.i].preview] || ""; pv.classList.add("on"); on = true; });
      row.addEventListener("pointerleave", () => { pv.classList.remove("on"); on = false; });
    });
    addEventListener("pointermove", (e) => { x = e.clientX; y = e.clientY; });
    const loop = () => {
      px += (x - px) * 0.14; py += (y - py) * 0.14;
      const maxX = innerWidth - 380;
      pv.style.left = Math.min(px, maxX) + "px"; pv.style.top = py + "px";
      requestAnimationFrame(loop);
    };
    loop();
  }

  /* ---------------- reveal on scroll ---------------- */
  function reveals() {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
    $$(".reveal").forEach((el, i) => { el.style.transitionDelay = (i % 4) * 60 + "ms"; io.observe(el); });
    // journey progress line
    const jl = $("#journey-list");
    if (jl) addEventListener("scroll", () => {
      const r = jl.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (innerHeight * 0.6 - r.top) / r.height));
      jl.style.setProperty("--prog", p * 100 + "%");
    }, { passive: true });
    // active nav
    const links = $$(".nav nav a");
    const so = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
    }), { rootMargin: "-45% 0px -50% 0px" });
    $$("section[id]").forEach((s) => so.observe(s));
  }

  /* ---------------- terminal ---------------- */
  function terminal() {
    const body = $("#term-body"), input = $("#term-in"), form = $("#term-form");
    const hist = []; let hi = 0;
    const print = (html, cls = "out") => { body.insertAdjacentHTML("beforeend", `<div class="${cls}">${html}</div>`); body.scrollTop = body.scrollHeight; };
    const L = S.links;
    const cmds = {
      help: () => `available commands:
  <span class="hl">whoami</span>      who is this guy
  <span class="hl">projects</span>    list projects (try: open 1)
  <span class="hl">skills</span>      what I actually know
  <span class="hl">ctf</span>         my CTFs and writeups
  <span class="hl">stats</span>       jump to live stats
  <span class="hl">resume</span>      download my resume
  <span class="hl">contact</span>     how to reach me
  <span class="hl">socials</span>     links
  <span class="hl">clear</span>       clear the screen
  <span class="d">…and a few hidden ones</span>`,
      whoami: () => `<span class="am">${esc(S.name)}</span> (${esc(S.handle)})
CS grad · VIT Chennai '26 · ${esc(S.location)}
ex-backend intern (FastAPI, JWT, RBAC)
builds security tools from first principles
TryHackMe SEC0 · SEC1 ✓ · SAL1 in progress`,
      projects: () => S.projects.map((p, i) => `  <span class="hl">${String(i + 1).padStart(2, "0")}</span>  ${esc(p.title)} <span class="d">· ${esc(p.kind)}</span>`).join("\n") + `\n\n<span class="d">type 'open &lt;n&gt;' to expand one</span>`,
      open: (a) => {
        const n = parseInt(a[0], 10) - 1; const it = $$(".work-item")[n];
        if (!it) return `<span class="err">open: no project '${esc(a[0] || "")}'</span>`;
        it.classList.add("open"); it.scrollIntoView({ behavior: "smooth", block: "center" });
        return `opening ${esc(S.projects[n].title)}…`;
      },
      skills: () => S.skills.map((g) => `<span class="${g.level === "built" ? "hl" : g.level === "lab" ? "am" : "d"}">[${g.level}]</span> ${esc(g.group)}: ${g.items.map(esc).join(", ")}`).join("\n"),
      ctf: () => { setTimeout(() => (location.href = "ctf.html"), 500); return "→ cd ~/ctf …"; },
      stats: () => { $("#stats").scrollIntoView({ behavior: "smooth" }); return "→ scrolling to telemetry…"; },
      resume: () => { open(S.resume, "_blank"); return `opening <a href="${esc(S.resume)}" target="_blank">resume.pdf</a>`; },
      contact: () => `email: <a href="mailto:${esc(S.email)}">${esc(S.email)}</a>\nlinkedin: <a href="${esc(L.linkedin)}" target="_blank">${esc(L.linkedin.replace("https://www.", ""))}</a>`,
      socials: () => Object.entries(L).filter(([, u]) => u).map(([k, u]) => `${k.padEnd(10)} <a href="${esc(u)}" target="_blank">${esc(u.replace(/^https?:\/\/(www\.)?/, ""))}</a>`).join("\n"),
      clear: () => { body.innerHTML = ""; return null; },
      ls: () => "about.txt  projects/  ctf/  resume.pdf  .secrets",
      "cat": (a) => a[0] === ".secrets" ? `<span class="err">cat: .secrets: Permission denied</span> <span class="d">(nice try 😄)</span>` : a[0] === "about.txt" ? esc(S.bio[0]) : `<span class="err">cat: ${esc(a[0] || "")}: No such file</span>`,
      sudo: (a) => a.join(" ") === "hire-me" || a.join(" ") === "hire me"
        ? `<span class="hl">[sudo] password for recruiter: ********</span>\n<span class="am">✓ access granted.</span> opening mail client…` + (setTimeout(() => (location.href = "mailto:" + S.email + "?subject=Let's talk"), 900), "")
        : `<span class="err">nar7n is not in the sudoers file. This incident will be reported.</span>\n<span class="d">hint: sudo hire-me</span>`,
      nmap: () => `Starting Nmap scan on visitor…\n<span class="am">PORT   STATE  SERVICE</span>\n443    open   curiosity\n8080   open   good-vibes\n<span class="d">just kidding. I only scan what I'm authorised to.</span>`,
      exit: () => "there is no escape. try 'contact' instead.",
      date: () => new Date().toString(),
      echo: (a) => esc(a.join(" ")),
    };
    const run = (raw) => {
      const line = raw.trim(); print(`<span class="hl">nar7n@portfolio</span>:<span class="b">~</span>$ ${esc(line)}`, "cmd");
      if (!line) return;
      hist.push(line); hi = hist.length;
      const [c, ...args] = line.split(/\s+/);
      const fn = cmds[c.toLowerCase()];
      const out = fn ? fn(args) : `<span class="err">command not found: ${esc(c)}</span> <span class="d">— try 'help'</span>`;
      if (out) print(out);
    };
    form.addEventListener("submit", (e) => { e.preventDefault(); run(input.value); input.value = ""; });
    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp") { hi = Math.max(0, hi - 1); input.value = hist[hi] || ""; e.preventDefault(); }
      if (e.key === "ArrowDown") { hi = Math.min(hist.length, hi + 1); input.value = hist[hi] || ""; e.preventDefault(); }
      if (e.key === "Tab") { e.preventDefault(); const m = Object.keys(cmds).find((k) => k.startsWith(input.value)); if (m) input.value = m; }
    });
    $("#terminal").addEventListener("click", () => input.focus({ preventScroll: true }));
    // auto-intro when it scrolls into view
    let played = false;
    new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || played) return; played = true;
      print(`<span class="d">Last login: ${new Date().toDateString()} from 127.0.0.1</span>`);
      const auto = ["whoami"]; let k = 0;
      const typeCmd = (cmd, done) => { let i = 0; const t = setInterval(() => { input.value = cmd.slice(0, ++i); if (i >= cmd.length) { clearInterval(t); setTimeout(() => { run(cmd); input.value = ""; done(); }, 250); } }, 70); };
      const next = () => { if (k < auto.length) typeCmd(auto[k++], next); else print(`<span class="d">type 'help' to see what else I can do ↓</span>`); };
      setTimeout(next, 400);
    }, { threshold: 0.5 }).observe($("#terminal"));
  }

  /* ---------------- live stats ---------------- */
  const LANG_COLORS = { Python: "#3572A5", TypeScript: "#3178c6", JavaScript: "#f1e05a", "C++": "#f34b7d", Dart: "#00B4AB", HTML: "#e34c26", CSS: "#563d7c", Java: "#b07219", Other: "#4a554f" };
  const kpi = (v, l) => `<div class="kpi"><div class="v" data-count="${v}">${v}</div><div class="l">${l}</div></div>`;
  function countUp(root) {
    $$("[data-count]", root).forEach((el) => {
      const end = parseFloat(el.dataset.count); if (isNaN(end)) return;
      const t0 = performance.now();
      const f = (now) => { const p = Math.min(1, (now - t0) / 1200); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))).toLocaleString(); if (p < 1) requestAnimationFrame(f); };
      requestAnimationFrame(f);
    });
  }

  async function github() {
    const u = S.github.username;
    $("#gh-link").href = `https://github.com/${u}`;
    $("#gh-contrib").src = `https://ghchart.rshah.org/39d353/${u}`;
    try {
      const [user, repos] = await Promise.all([
        fetch(`https://api.github.com/users/${u}`).then((r) => { if (!r.ok) throw r; return r.json(); }),
        fetch(`https://api.github.com/users/${u}/repos?per_page=100&sort=pushed`).then((r) => { if (!r.ok) throw r; return r.json(); }),
      ]);
      const own = repos.filter((r) => !r.fork);
      const stars = own.reduce((a, r) => a + r.stargazers_count, 0);
      const year = new Date(user.created_at).getFullYear();
      $("#gh-kpis").innerHTML = kpi(user.public_repos, "public repos") + kpi(stars, "stars earned") + kpi(own.filter((r) => new Date(r.pushed_at) > Date.now() - 180 * 864e5).length, "active (6 mo)") + `<div class="kpi"><div class="v">'${String(year).slice(2)}</div><div class="l">on github since</div></div>`;
      countUp($("#gh-kpis"));
      const langs = {};
      own.forEach((r) => { const l = r.language || null; if (l) langs[l] = (langs[l] || 0) + 1; });
      const tot = Object.values(langs).reduce((a, b) => a + b, 0) || 1;
      const sorted = Object.entries(langs).sort((a, b) => b[1] - a[1]);
      $("#gh-langs").innerHTML = sorted.map(([l, n]) => `<span style="width:0;background:${LANG_COLORS[l] || LANG_COLORS.Other}" data-w="${(n / tot) * 100}"></span>`).join("");
      requestAnimationFrame(() => $$("#gh-langs span").forEach((s) => (s.style.width = s.dataset.w + "%")));
      $("#gh-langkey").innerHTML = sorted.map(([l, n]) => `<span><i style="background:${LANG_COLORS[l] || LANG_COLORS.Other}"></i>${esc(l)} ${Math.round((n / tot) * 100)}%</span>`).join("");

      // other repos (not featured)
      const featured = new Set(S.projects.map((p) => (p.repo || "").split("/").pop().toLowerCase()));
      const rest = own.filter((r) => !featured.has(r.name.toLowerCase()));
      $("#repo-grid").innerHTML = rest.map((r) => `
        <a class="repo" href="${esc(r.html_url)}" target="_blank" rel="noopener">
          <span class="rn">${esc(r.name)}</span>
          <span class="rd">${esc(r.description || "—")}</span>
          <span class="rm">${r.language ? `<span><i style="background:${LANG_COLORS[r.language] || LANG_COLORS.Other}"></i>${esc(r.language)}</span>` : ""}<span>★ ${r.stargazers_count}</span><span>${new Date(r.pushed_at).toLocaleDateString("en-IN", { month: "short", year: "numeric" })}</span></span>
        </a>`).join("");
    } catch (e) {
      $("#gh-kpis").innerHTML = `<p class="empty">GitHub API is rate-limited right now. <a class="g" href="https://github.com/${u}" target="_blank">See the profile ↗</a></p>`;
      $("#repo-grid").innerHTML = `<a class="repo" href="https://github.com/${u}?tab=repositories" target="_blank"><span class="rn">all repositories ↗</span></a>`;
    }
  }

  async function tryhackme() {
    const t = S.tryhackme;
    $("#thm-link").href = S.links.tryhackme; $("#thm-link").textContent = "@" + t.username + " ↗";
    const draw = (d, live) => {
      const tiles = [
        ["#" + Number(d.rank).toLocaleString("en-IN"), `rank · top ${d.topPercentage}%`],
        [d.rooms, "rooms done"], [d.badges, "badges"], [d.streak, "day streak"],
      ];
      $("#thm-kpis").innerHTML = tiles.map(([v, l]) => typeof v === "number" ? kpi(v, l) : `<div class="kpi"><div class="v">${esc(v)}</div><div class="l">${esc(l)}</div></div>`).join("");
      countUp($("#thm-kpis"));
      const paths = d.paths && d.paths.length ? d.paths : t.paths;
      const prog = (t.inProgress || []).filter((p) => !paths.some((q) => q.toLowerCase().includes(p.toLowerCase().replace(/\s*\(.*\)/, ""))));
      $("#thm-paths").innerHTML = paths.map((p) => `<li>${esc(p)}</li>`).join("")
        + prog.map((p) => `<li class="wip">${esc(p)} <span class="mono">in progress</span></li>`).join("")
        + `<li style="opacity:.75">OverTheWire · Breach CTF</li>`;
      $("#thm-foot").innerHTML = `${d.league ? `<span class="league">${esc(d.league)} league</span> · ` : ""}level ${esc(d.level)} · ${Number(d.points).toLocaleString("en-IN")} pts · ${live ? '<span class="g">● live</span>' : `snapshot ${esc(t.snapshot.date)}`}`;
    };
    draw(t.snapshot, false);
    if (t.badgeId) {
      $("#thm-badge").innerHTML = `<iframe title="TryHackMe badge" src="https://tryhackme.com/api/v2/badges/public-profile?userPublicId=${encodeURIComponent(t.badgeId)}" loading="lazy"></iframe>`;
    }
    try {
      const r = await fetch(`/api/tryhackme?u=${encodeURIComponent(t.username)}`);
      if (r.ok) { const d = await r.json(); if (d.live && d.rank) draw(d, true); }
    } catch {}
  }

  async function leetcode() {
    const u = S.leetcode.username, box = $("#lc-body"), link = $("#lc-link");
    if (!u) {
      link.textContent = "";
      box.innerHTML = `<p class="empty">$ leetcode --user <code>???</code><br/>Add your LeetCode username in <code>data.js</code> and this card will fill itself in with live solved counts.</p>`;
      return;
    }
    link.href = S.links.leetcode || `https://leetcode.com/u/${u}`; link.textContent = "@" + u + " ↗";
    box.innerHTML = `<p class="empty">fetching…</p>`;
    let d = null;
    try { const r = await fetch(`/api/leetcode?u=${encodeURIComponent(u)}`); if (r.ok) d = await r.json(); } catch {}
    if (!d || d.error) {
      try {
        const r = await fetch(`https://alfa-leetcode-api.onrender.com/${encodeURIComponent(u)}/solved`);
        if (r.ok) { const j = await r.json(); d = { total: j.solvedProblem, easy: j.easySolved, medium: j.mediumSolved, hard: j.hardSolved, totalQ: 3700, easyQ: 900, mediumQ: 1900, hardQ: 850 }; }
      } catch {}
    }
    let live = true;
    if (!d || d.total == null) { d = S.leetcode.snapshot; live = false; }
    if (!d) { box.innerHTML = `<p class="empty">couldn't reach LeetCode right now. <a class="g" href="https://leetcode.com/u/${esc(u)}" target="_blank">open profile ↗</a></p>`; return; }
    const C = 2 * Math.PI * 52, segs = [["easy", "#00b8a3"], ["medium", "#ffc01e"], ["hard", "#ff375f"]];
    let off = 0;
    const arcs = segs.map(([k, c]) => { const len = (d[k] / Math.max(1, d.total)) * C; const s = `<circle cx="65" cy="65" r="52" fill="none" stroke="${c}" stroke-width="9" stroke-dasharray="${len} ${C - len}" stroke-dashoffset="${-off}" transform="rotate(-90 65 65)" stroke-linecap="butt"/>`; off += len; return s; }).join("");
    box.innerHTML = `<div class="lc-wrap">
      <svg class="ring" viewBox="0 0 130 130"><circle cx="65" cy="65" r="52" fill="none" stroke="#1f2723" stroke-width="9"/>${arcs}
        <text x="65" y="64" text-anchor="middle" fill="#e9ede6" font-family="Space Grotesk" font-weight="700" font-size="30">${d.total}</text>
        <text x="65" y="84" text-anchor="middle" fill="#7d8a82" font-family="JetBrains Mono" font-size="10">solved</text></svg>
      <div class="lc-rows">${segs.map(([k, c]) => `<div>${k} <span style="float:right">${d[k]}${d[k + "Q"] ? " / " + d[k + "Q"] : ""}</span><div class="bar"><span style="width:${d[k + "Q"] ? (d[k] / d[k + "Q"]) * 100 : 0}%;background:${c}"></span></div></div>`).join("")}</div>
    </div>
    <p class="card-foot mono dim">${live ? '<span class="g">● live</span>' : `snapshot ${esc(S.leetcode.snapshot.date)}`}</p>`;
  }

  /* ---------------- konami ---------------- */
  function konami() {
    const code = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"]; let i = 0;
    addEventListener("keydown", (e) => { i = e.key === code[i] ? i + 1 : (e.key === code[0] ? 1 : 0); if (i === code.length) { document.body.classList.toggle("matrix"); i = 0; } });
  }

  /* ---------------- go ---------------- */
  render();
  pointer();
  previews();
  terminal();
  konami();
  github(); tryhackme(); leetcode();
  boot().then(() => {
    reveals();
    $$(".scramble").forEach((el, i) => setTimeout(() => scramble(el, el.dataset.text, 1000), i * 250));
    $$(".scramble").forEach((el) => el.closest(".line").addEventListener("pointerenter", () => scramble(el, el.dataset.text, 600)));
    typer();
  });
})();
