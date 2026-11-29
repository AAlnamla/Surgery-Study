/* Surgery Shelf — single-file app. No build step. Progress lives in localStorage. */
(function () {
  "use strict";

  // ---------- storage ----------
  const KEY = "surgeryShelf.v1";
  const blank = () => ({
    attempts: [],          // {qid, ok, conf, dx, ts}
    srs: {},               // qid -> {box, due}
    topics: {},            // topicId -> {status: 'got'|'shaky', ts}
    misses: [],            // manual miss log
    images: [],            // user images {id, dx, system, look, src}
    nbmes: [],             // user-logged NBME scores
    settings: { shelfDate: "" }
  });
  let S;
  function load() {
    try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || "{}")); }
    catch (e) { S = blank(); }
    S.settings = Object.assign({ shelfDate: "" }, S.settings || {});
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); }
    catch (e) { toast("Storage full — remove some of your images."); }
  }
  load();

  // ---------- helpers ----------
  const $ = (sel, root = document) => root.querySelector(sel);
  const view = $("#view");
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const DAY = 86400000;
  const now = () => Date.now();
  const today0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); };
  const sysName = (id) => (SYSTEMS.find((s) => s.id === id) || { name: id }).name;
  const topicById = (id) => GUIDE.find((t) => t.id === id);
  const qById = (id) => QUESTIONS.find((q) => q.id === id);
  const pct = (a, b) => (b ? Math.round((100 * a) / b) : 0);
  // Two-tap confirm (window.confirm is blocked in sandboxed frames)
  function armed(btn, label) {
    if (btn.dataset.armed) return true;
    btn.dataset.armed = "1"; const old = btn.textContent; btn.textContent = label || "Tap again to confirm";
    setTimeout(() => { if (btn.isConnected) { delete btn.dataset.armed; btn.textContent = old; } }, 3000);
    return false;
  }
  function toast(msg) {
    const t = document.createElement("div");
    t.className = "toast"; t.textContent = msg; document.body.appendChild(t);
    setTimeout(() => t.remove(), 2200);
  }
  const commons = (file, w) => "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(file) + (w ? "?width=" + w : "");
  const commonsPage = (file) => "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(file);
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  // ---------- spaced repetition (Leitner) ----------
  const INTERVALS = [0, 1, 3, 7, 14, 30]; // days by box
  function schedule(rec, ok, conf) {
    rec = rec || { box: 0, due: 0 };
    if (!ok) rec.box = 1;
    else if (conf === "sure") rec.box = Math.min(Math.max(rec.box + 1, 2), INTERVALS.length - 1);
    else rec.box = Math.max(1, rec.box); // fragile correct: keep it close
    rec.due = today0() + INTERVALS[rec.box] * DAY;
    return rec;
  }
  const isDue = (rec) => rec && rec.due <= today0() + DAY - 1;
  function dueQuestions() { return QUESTIONS.filter((q) => isDue(S.srs[q.id])); }
  function dueMisses() { return S.misses.filter((m) => !m.done && m.due <= today0() + DAY - 1); }

  // ---------- header countdown ----------
  function renderCountdown() {
    const el = $("#countdown");
    const due = dueQuestions().length + dueMisses().length;
    let txt = due ? due + " due" : "";
    if (S.settings.shelfDate) {
      const days = Math.ceil((new Date(S.settings.shelfDate + "T08:00:00").getTime() - now()) / DAY);
      txt = (days >= 0 ? days + "d to shelf" : "Shelf done") + (txt ? " · " + txt : "");
    }
    el.textContent = txt;
  }

  // ---------- router ----------
  function route() {
    const [tab, arg] = (location.hash.replace(/^#/, "") || "guide").split("/");
    document.querySelectorAll(".tabs button").forEach((b) => b.setAttribute("aria-current", b.dataset.tab === tab ? "page" : "false"));
    window.scrollTo(0, 0);
    if (tab === "guide") arg ? renderTopic(arg) : renderGuide();
    else if (tab === "atlas") renderAtlas();
    else if (tab === "lookalikes") arg ? renderLook(arg) : renderLooks();
    else if (tab === "quiz") renderQuizHome();
    else if (tab === "weak") renderWeak();
    else renderGuide();
    renderCountdown();
  }
  document.querySelectorAll(".tabs button").forEach((b) => b.addEventListener("click", () => {
    if (location.hash === "#" + b.dataset.tab) route(); else location.hash = b.dataset.tab;
  }));
  window.addEventListener("hashchange", route);

  // ---------- shared: system chips ----------
  function chips(selected, onPick, withAll = true, multi = false) {
    const wrap = document.createElement("div");
    wrap.className = "chips";
    const items = (withAll ? [{ id: "all", name: "All" }] : []).concat(SYSTEMS);
    items.forEach((s) => {
      const b = document.createElement("button");
      b.className = "chip"; b.textContent = s.name;
      const on = multi ? selected.includes(s.id) : selected === s.id;
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.onclick = () => onPick(s.id);
      wrap.appendChild(b);
    });
    return wrap;
  }

  // =====================================================================
  // GUIDE
  // =====================================================================
  let guideSys = "all", guideQ = "";
  function renderGuide() {
    const st = systemStats();
    const answered = S.attempts.length, solidN = S.attempts.filter((x) => x.ok && x.conf === "sure").length;
    const dueN = dueQuestions().length + dueMisses().length;
    const days = S.settings.shelfDate ? Math.max(0, Math.ceil((new Date(S.settings.shelfDate + "T08:00:00").getTime() - now()) / DAY)) : null;
    view.innerHTML = `
      ${islandScene(st)}
      <div class="tiles">
        <div class="tile"><div class="k">Shelf in</div><div class="n">${days == null ? "—" : days}<small>${days == null ? "set date" : "days"}</small></div></div>
        <div class="tile"><div class="k">Answered</div><div class="n">${answered}<small>Qs</small></div></div>
        <div class="tile"><div class="k">Solid</div><div class="n">${pct(solidN, answered)}<small>% sure + right</small></div></div>
        <div class="tile"><div class="k">Due today</div><div class="n">${dueN}<small>reviews</small></div></div>
      </div>
      <h2>Today</h2>
      ${dueN ? `<div class="card tap today" id="dueCard" style="--sys:var(--s-periop)"><div class="ic">↻</div><div><div class="title">Review what's due</div><div class="small muted">${dueN} item${dueN > 1 ? "s" : ""} on the spacing schedule</div></div></div>` : ""}
      <div class="hero" id="ladderCard">
        <div class="kicker">Read before every block</div>
        <div class="title">The management ladder</div>
        <div class="one small">Least invasive that <b>works</b> — and when to climb.</div>
      </div>
      <div class="duo">
        <div class="card tap" id="mythCard" style="--sys:var(--s-trauma)">
          <div class="kicker"><span class="dot"></span>Your NBMEs</div>
          <div class="title">Misconceptions, fixed</div>
          <div class="small muted">${(window.MISCONCEPTIONS || []).length} one-liners</div>
        </div>
        <div class="card tap" id="nbmeQuiz" style="--sys:var(--s-endo)">
          <div class="kicker"><span class="dot"></span>Quiz</div>
          <div class="title">Your NBME traps</div>
          <div class="small muted">${QUESTIONS.filter((q) => q.nbme).length} questions</div>
        </div>
      </div>
      <h2>Topics</h2>
      <p class="sub">Mechanism → one-liner → management ladder → traps → check yourself.</p>
      <input class="search" id="gsearch" placeholder="Search topics (e.g. HIT, volvulus, Parkland)" value="${esc(guideQ)}">
      <div id="gchips"></div>
      <div id="glist"></div>`;
    $("#ladderCard").onclick = () => { location.hash = "guide/ladder"; };
    $("#mythCard").onclick = () => { location.hash = "guide/myths"; };
    if ($("#dueCard")) $("#dueCard").onclick = () => { location.hash = "weak"; };
    if (!S.settings.shelfDate) document.querySelector(".tile").onclick = () => { location.hash = "weak"; };
    $("#nbmeQuiz").onclick = () => startQuiz(shuffle(QUESTIONS.filter((q) => q.nbme)).map((q) => q.id));
    const draw = () => {
      $("#gchips").innerHTML = ""; $("#gchips").appendChild(chips(guideSys, (id) => { guideSys = id; draw(); }));
      const q = guideQ.toLowerCase();
      const list = GUIDE.filter((t) => (guideSys === "all" || t.system === guideSys) &&
        (!q || (t.title + " " + t.one + " " + t.traps.join(" ") + " " + t.mech.join(" ")).toLowerCase().includes(q)));
      $("#glist").innerHTML = list.map((t) => {
        const st = S.topics[t.id];
        const badge = st ? `<span class="badge ${st.status === "got" ? "ok" : "bad"}">${st.status === "got" ? "Got it" : "Shaky"}</span>` : "";
        const nQ = QUESTIONS.filter((x) => x.topic === t.id).length;
        return `<div class="card tap" data-id="${t.id}" style="--sys:var(--s-${t.system})">
          <div class="row"><span class="kicker"><span class="dot"></span>${esc(sysName(t.system))}</span><span class="spacer"></span>${badge}</div>
          <div class="title">${esc(t.title)}</div>
          <div class="one small">${esc(t.one)}</div>
          ${nQ ? `<div class="small muted" style="margin-top:4px">${nQ} question${nQ > 1 ? "s" : ""}</div>` : ""}
        </div>`;
      }).join("") || `<div class="empty">Nothing matches.</div>`;
      document.querySelectorAll("#glist .card").forEach((c) => c.onclick = () => location.hash = "guide/" + c.dataset.id);
    };
    $("#gsearch").oninput = (e) => { guideQ = e.target.value; draw(); };
    draw();
  }

  // Grove-style floating island: one tree per system, grows with "solid" (sure + right) %.
  function islandScene(stats) {
    const W = 800, H = 450, cx = 400, cy = 235, rx = 270, ry = 72;
    let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    const stars = Array.from({ length: 40 }, () => `<circle cx="${(rnd() * W).toFixed(0)}" cy="${(rnd() * 170).toFixed(0)}" r="${(rnd() * 1.4 + 0.3).toFixed(1)}" fill="#fff" opacity="${(rnd() * 0.6 + 0.2).toFixed(2)}"/>`).join("");
    // jagged underside
    const under = []; const n = 16;
    for (let i = 0; i <= n; i++) { const t = i / n, x = cx - rx + t * 2 * rx; const d = Math.sin(t * Math.PI); under.push([x, cy + 10 + d * (150 + (i % 2 ? 22 : -8))]); }
    const top = []; for (let i = 0; i < 28; i++) { const t = (i / 28) * Math.PI * 2; top.push([cx + Math.cos(t) * rx * (1 + (i % 3 === 0 ? 0.02 : 0)), cy + Math.sin(t) * ry]); }
    const P = (pts) => pts.map((p) => p.map((v) => v.toFixed(1)).join(",")).join(" ");
    const sides = [[cx - rx, cy]].concat(under).concat([[cx + rx, cy]]);
    const slots = [[-200, -12], [-135, 30], [-70, -30], [-10, 24], [55, -34], [118, 22], [190, -8], [-175, 52], [45, 56], [160, 50]];
    const trees = SYSTEMS.map((s, i) => {
      const x = cx + slots[i][0], y = cy + slots[i][1];
      const stt = stats.find((z) => z.id === s.id) || { n: 0, solid: 0 };
      const k = stt.n ? 0.55 + stt.solid / 100 * 0.85 : 0.45;
      const col = `var(--s-${s.id})`;
      const h = 72 * k, w = 44 * k;
      return `<g opacity="${stt.n ? 1 : 0.55}">
        <rect x="${(x - 2.5 * k).toFixed(1)}" y="${(y - h * 0.55).toFixed(1)}" width="${(5 * k).toFixed(1)}" height="${(h * 0.55).toFixed(1)}" fill="#6b4a3a"/>
        <polygon points="${P([[x - w, y - h * 0.45], [x, y - h * 1.25], [x + w, y - h * 0.45]])}" fill="${col}"/>
        <polygon points="${P([[x, y - h * 1.25], [x + w, y - h * 0.45], [x + w * 0.2, y - h * 0.5]])}" fill="#000" opacity=".18"/>
        <ellipse cx="${x}" cy="${y + 1}" rx="${(w * 0.8).toFixed(1)}" ry="${(4 * k).toFixed(1)}" fill="#000" opacity=".15"/>
      </g>`;
    }).join("");
    const legend = SYSTEMS.map((s) => `<span><i style="background:var(--s-${s.id})"></i>${esc(s.name.split(/[ ,/]/)[0])}</span>`).join("");
    const any = stats.some((s) => s.n);
    return `<div class="scene" role="img" aria-label="Island with one tree per system; trees grow as your sure-and-right rate rises">
      <svg viewBox="100 40 600 420" preserveAspectRatio="xMidYMax meet">
        ${stars}
        <g class="bob">
          <polygon points="${P(sides)}" fill="#8a5a44"/>
          <polygon points="${P(sides.map(([x, y]) => [x, y < cy + 40 ? y : cy + (y - cy) * 0.45]))}" fill="#a87355"/>
          <rect x="${cx - rx + 40}" y="${cy + 8}" width="14" height="${H - cy}" fill="#8fd0e0" opacity=".75"/>
          <polygon points="${P(top)}" fill="#e7c9a0"/>
          <polygon points="${P(top.map(([x, y]) => [cx + (x - cx) * 0.96, cy + (y - cy) * 0.82 - 6]))}" fill="#f0d6b0"/>
          <path d="M ${cx - rx + 47} ${cy + 4} Q ${cx - 80} ${cy - 10} ${cx + 30} ${cy + 6}" stroke="#8fd0e0" stroke-width="9" fill="none" stroke-linecap="round" opacity=".9"/>
          ${trees}
        </g>
      </svg>
      <div class="cap"><b>Your shelf island</b><span>${any ? "Each tree grows with your sure-and-right rate." : "Answer questions to grow a tree for each system."}</span></div>
    </div>
    <div class="legend-row">${legend}</div>`;
  }

  function renderLadder() {
    view.innerHTML = `
      <button class="back" onclick="history.back()">← Back</button>
      <h1>The management ladder</h1>
      <p class="sub">Default to the least invasive option that actually fixes the problem. Climb when the stem gives you a reason.</p>
      <ol class="ladder">${LADDER_RULE.map((l) => `<li><b>${esc(l.step)}</b><span class="if">${esc(l.if)}</span></li>`).join("")}</ol>
      <div class="section"><div class="label">Every question, before the options</div>
        <div class="pearl">1. Read the last line: dx? next step? mechanism?<br>2. Name the dx out loud: <i>"Dx is ___, they're asking ___."</i><br>3. Stable or unstable?<br>4. Does my dx explain <b>every</b> abnormal finding?<br>5. Down to two → name the ONE word in the stem that kills one. Can't? Flag it.</div>
      </div>`;
  }

  function renderMyths() {
    view.innerHTML = `
      <button class="back" onclick="location.hash='guide'">← Guide</button>
      <h1>Misconceptions — fixed</h1>
      <p class="sub">Things you said out loud during NBME reviews. Cover the right side and say the correct version.</p>
      ${(window.MISCONCEPTIONS || []).map(([w, r]) => `<details class="check"><summary><s>${esc(w)}</s></summary>${esc(r)}</details>`).join("")}`;
  }
  function renderTopic(id) {
    if (id === "ladder") return renderLadder();
    if (id === "myths") return renderMyths();
    const t = topicById(id);
    if (!t) return renderGuide();
    const st = S.topics[t.id];
    const qs = QUESTIONS.filter((q) => q.topic === t.id);
    const looks = LOOKALIKES.filter((l) => l.system === t.system).slice(0, 4);
    view.innerHTML = `
      <button class="back" id="gback">← Guide</button>
      <div class="kicker muted small" style="--sys:var(--s-${t.system});display:flex;gap:6px;align-items:center"><span class="dot"></span>${esc(sysName(t.system))} · ${esc(t.ch)}</div>
      <h1>${esc(t.title)}</h1>
      <div class="pearl"><b>${esc(t.one)}</b></div>

      <div class="section"><div class="label">Mechanism — the why</div>
        <ul class="tight">${t.mech.map((m) => `<li>${esc(m)}</li>`).join("")}</ul></div>

      <div class="section"><div class="label">Management ladder</div>
        <ol class="ladder">${t.ladder.map((l) => `<li><b>${esc(l.step)}</b>${l.if ? `<span class="if">${esc(l.if)}</span>` : ""}</li>`).join("")}</ol></div>

      <div class="section"><div class="label">Exam traps</div>
        ${t.traps.map((x) => `<div class="trap">${esc(x)}</div>`).join("")}</div>

      ${t.pearls && t.pearls.length ? `<div class="section"><div class="label">Pearls</div>${t.pearls.map((x) => `<div class="pearl">${esc(x)}</div>`).join("")}</div>` : ""}

      <div class="section"><div class="label">Check yourself — answer before tapping</div>
        ${t.checks.map((c) => `<details class="check"><summary>${esc(c.q)}</summary>${esc(c.a)}</details>`).join("")}</div>

      <div class="section"><div class="label">How solid is this?</div>
        <div class="btn-row">
          <button class="btn ${st && st.status === "got" ? "" : "ghost"}" data-mark="got">Got it</button>
          <button class="btn ${st && st.status === "shaky" ? "" : "ghost"}" data-mark="shaky">Shaky — review again</button>
        </div></div>

      <div class="btn-row">
        ${qs.length ? `<button class="btn" id="tq">Quiz this topic (${qs.length})</button>` : ""}
        ${looks.length ? `<button class="btn ghost" id="tl">Related look-alikes</button>` : ""}
      </div>`;
    $("#gback").onclick = () => location.hash = "guide";
    document.querySelectorAll("[data-mark]").forEach((b) => b.onclick = () => {
      S.topics[t.id] = { status: b.dataset.mark, ts: now() }; save(); renderTopic(id);
      toast(b.dataset.mark === "got" ? "Marked solid" : "Added to your weak list");
    });
    if ($("#tq")) $("#tq").onclick = () => startQuiz(qs.map((q) => q.id));
    if ($("#tl")) $("#tl").onclick = () => { looksSys = t.system; location.hash = "lookalikes"; };
  }

  // =====================================================================
  // ATLAS
  // =====================================================================
  let atlasSys = "all", testMode = false;
  const revealed = new Set();
  function allAtlas() {
    return ATLAS.concat(S.images.map((u) => Object.assign({ user: true }, u)));
  }
  window.__imgFail = (img) => {
    const d = document.createElement("div");
    d.className = "fallback";
    d.textContent = "Image couldn't load (offline or blocked). Use the case link.";
    img.replaceWith(d);
  };
  function renderAtlas() {
    view.innerHTML = `
      <h1>Image atlas</h1>
      <p class="sub">Real images + exactly what to look for. Turn on <b>Test me</b> to hide the answer until you call it.</p>
      <div class="row">
        <button class="btn ${testMode ? "" : "ghost"} sm" id="tm">${testMode ? "Test me: ON" : "Test me: OFF"}</button>
        <span class="spacer"></span>
        <button class="btn ghost sm" id="addImg">+ Add your own</button>
      </div>
      <div id="achips"></div>
      <div id="addForm"></div>
      <div class="grid" id="agrid"></div>`;
    $("#tm").onclick = () => { testMode = !testMode; revealed.clear(); renderAtlas(); };
    $("#addImg").onclick = renderAddImage;
    $("#achips").appendChild(chips(atlasSys, (id) => { atlasSys = id; renderAtlas(); }));
    const items = allAtlas().filter((a) => atlasSys === "all" || a.system === atlasSys);
    $("#agrid").innerHTML = items.map((a) => {
      const hide = testMode && !revealed.has(a.id);
      const src = a.user ? a.src : a.file ? commons(a.file, 900) : null;
      const img = src
        ? `<img loading="lazy" src="${esc(src)}" alt="${hide ? "Unknown image" : esc(a.dx)}" data-full="${esc(a.user ? a.src : commons(a.file, 1600))}" onerror="window.__imgFail(this)">`
        : `<div class="fallback">No open-licence image for this one${a.link ? " —<br>tap “See case” for real examples" : ""}.</div>`;
      return `<div class="card" style="--sys:var(--s-${a.system})">
        <div class="imgwrap">${img}</div>
        ${hide
          ? `<button class="btn sm" style="margin-top:10px" data-reveal="${a.id}">What is it? Tap to reveal</button>`
          : `<div class="kicker" style="margin-top:10px"><span class="dot"></span>${esc(sysName(a.system))}${a.user ? " · yours" : ""}</div>
             <div class="title">${esc(a.dx)}</div>
             <div class="section"><div class="label">Look for</div><ul class="tight">${(a.look || []).map((l) => `<li>${esc(l)}</li>`).join("")}</ul></div>
             ${a.so ? `<div class="pearl small"><b>So what:</b> ${esc(a.so)}</div>` : ""}
             <div class="row small" style="margin-top:6px">
               ${a.link ? `<a href="${esc(a.link)}" target="_blank" rel="noopener">See case ↗</a>` : ""}
               ${a.user ? `<span class="spacer"></span><button class="btn ghost sm" data-del="${a.id}">Delete</button>` : ""}
             </div>
             ${a.file ? `<div class="credit"><a href="${commonsPage(a.file)}" target="_blank" rel="noopener">Wikimedia Commons</a> · ${esc(a.license)}</div>` : ""}`}
      </div>`;
    }).join("") || `<div class="empty">No images here yet.</div>`;
    document.querySelectorAll("[data-reveal]").forEach((b) => b.onclick = () => { revealed.add(b.dataset.reveal); renderAtlas(); });
    document.querySelectorAll("[data-del]").forEach((b) => b.onclick = () => {
      if (!armed(b)) return;
      S.images = S.images.filter((x) => x.id !== b.dataset.del); save(); renderAtlas();
    });
    document.querySelectorAll(".imgwrap img").forEach((im) => im.onclick = () => {
      const lb = $("#lightbox"); lb.innerHTML = `<img src="${esc(im.dataset.full)}" alt="">`; lb.hidden = false;
      lb.onclick = () => { lb.hidden = true; lb.innerHTML = ""; };
    });
  }

  function renderAddImage() {
    $("#addForm").innerHTML = `
      <div class="card form">
        <div class="title">Add an image (stays on this device)</div>
        <p class="small muted">Screenshot a UWorld/Amboss/NBME image you got wrong and write the features in your own words.</p>
        <label>Image</label><input type="file" accept="image/*" id="ifile">
        <label>Diagnosis</label><input id="idx" placeholder="e.g. Gallstone ileus">
        <label>System</label><select id="isys">${SYSTEMS.map((s) => `<option value="${s.id}">${esc(s.name)}</option>`).join("")}</select>
        <label>What to look for (one per line)</label><textarea id="ilook" rows="3" placeholder="Pneumobilia&#10;SBO&#10;Ectopic stone RLQ"></textarea>
        <label>So what (management)</label><input id="iso" placeholder="Enterolithotomy">
        <div class="btn-row"><button class="btn" id="isave">Save</button><button class="btn ghost" id="icancel">Cancel</button></div>
      </div>`;
    $("#icancel").onclick = () => { $("#addForm").innerHTML = ""; };
    $("#isave").onclick = () => {
      const f = $("#ifile").files[0], dx = $("#idx").value.trim();
      if (!f || !dx) return toast("Pick an image and name the diagnosis.");
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const max = 1000, k = Math.min(1, max / Math.max(img.width, img.height));
          const c = document.createElement("canvas"); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
          c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
          S.images.push({
            id: "u" + now(), dx, system: $("#isys").value, src: c.toDataURL("image/jpeg", 0.8),
            look: $("#ilook").value.split("\n").map((s) => s.trim()).filter(Boolean), so: $("#iso").value.trim()
          });
          save(); toast("Saved"); renderAtlas();
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(f);
    };
  }

  // =====================================================================
  // LOOK-ALIKES
  // =====================================================================
  let looksSys = "all";
  function renderLooks() {
    view.innerHTML = `
      <h1>Look-alikes</h1>
      <p class="sub">Side by side. The bold line at the bottom is the separator — the one feature that decides it on an NBME stem.</p>
      <div id="lchips"></div><div id="llist"></div>`;
    $("#lchips").appendChild(chips(looksSys, (id) => { looksSys = id; renderLooks(); }));
    const list = LOOKALIKES.filter((l) => looksSys === "all" || l.system === looksSys);
    $("#llist").innerHTML = list.map((l) => `<div class="card tap" data-id="${l.id}" style="--sys:var(--s-${l.system})">
      <div class="kicker"><span class="dot"></span>${esc(sysName(l.system))}</div><div class="title">${esc(l.title)}</div>
      <div class="one small muted">${esc(l.sep)}</div></div>`).join("") || `<div class="empty">None for this system yet.</div>`;
    document.querySelectorAll("#llist .card").forEach((c) => c.onclick = () => location.hash = "lookalikes/" + c.dataset.id);
  }
  function renderLook(id) {
    const l = LOOKALIKES.find((x) => x.id === id);
    if (!l) return renderLooks();
    view.innerHTML = `
      <button class="back" id="lback">← Look-alikes</button>
      <div class="kicker muted small">${esc(sysName(l.system))}</div>
      <h1>${esc(l.title)}</h1>
      <div class="card tablecard"><table class="cmp">
        <thead><tr><th></th>${l.cols.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead>
        <tbody>${l.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody>
      </table></div>
      <div class="sep">Separator: ${esc(l.sep)}</div>`;
    $("#lback").onclick = () => location.hash = "lookalikes";
  }

  // =====================================================================
  // QUIZ
  // =====================================================================
  let qSel = [], qMode = "all", qCount = 10;
  let session = null;
  function lastAttempt(qid) { for (let i = S.attempts.length - 1; i >= 0; i--) if (S.attempts[i].qid === qid) return S.attempts[i]; return null; }
  function pool() {
    let list = QUESTIONS.filter((q) => !qSel.length || qSel.includes(q.system));
    if (qMode === "due") list = list.filter((q) => isDue(S.srs[q.id]));
    if (qMode === "missed") list = list.filter((q) => { const a = lastAttempt(q.id); return a && (!a.ok || a.conf !== "sure"); });
    if (qMode === "unseen") list = list.filter((q) => !lastAttempt(q.id));
    if (qMode === "nbme") list = list.filter((q) => q.nbme);
    if (qMode === "weak") {
      const weakSys = systemStats().filter((s) => s.n >= 1 && s.acc < 70).map((s) => s.id);
      const shakyTopics = Object.keys(S.topics).filter((k) => S.topics[k].status === "shaky");
      list = list.filter((q) => weakSys.includes(q.system) || shakyTopics.includes(q.topic));
    }
    return list;
  }
  function renderQuizHome() {
    if (session && session.i < session.ids.length) return renderQ();
    const modes = [["all", "Mixed"], ["nbme", "From my NBME misses"], ["due", "Due for review"], ["weak", "My weak areas"], ["missed", "Missed / unsure before"], ["unseen", "Unseen"]];
    const p = pool();
    view.innerHTML = `
      <h1>Quiz</h1>
      <p class="sub">One at a time, NBME style. Name the dx before you look at the options, then commit with a confidence level. Every option gets explained.</p>
      <div class="label small muted" style="font-weight:700">MODE</div>
      <div class="chips">${modes.map(([k, n]) => `<button class="chip" data-mode="${k}" aria-pressed="${qMode === k}">${n}</button>`).join("")}</div>
      <div class="label small muted" style="font-weight:700">SYSTEMS (none = all)</div>
      <div id="qchips"></div>
      <div class="label small muted" style="font-weight:700">LENGTH</div>
      <div class="chips">${[5, 10, 20, 0].map((n) => `<button class="chip" data-count="${n}" aria-pressed="${qCount === n}">${n || "All"}</button>`).join("")}</div>
      <div class="card"><b>${p.length}</b> question${p.length === 1 ? "" : "s"} match.
        <div class="btn-row"><button class="btn" id="qstart" ${p.length ? "" : "disabled"}>Start</button></div></div>`;
    $("#qchips").appendChild(chips(qSel, (id) => {
      qSel = qSel.includes(id) ? qSel.filter((x) => x !== id) : qSel.concat(id); renderQuizHome();
    }, false, true));
    document.querySelectorAll("[data-mode]").forEach((b) => b.onclick = () => { qMode = b.dataset.mode; renderQuizHome(); });
    document.querySelectorAll("[data-count]").forEach((b) => b.onclick = () => { qCount = +b.dataset.count; renderQuizHome(); });
    $("#qstart").onclick = () => { const ids = shuffle(p).map((q) => q.id); startQuiz(qCount ? ids.slice(0, qCount) : ids); };
  }
  function startQuiz(ids) {
    session = { ids, i: 0, res: [] };
    if (location.hash !== "#quiz") location.hash = "quiz"; else renderQ();
  }
  function renderQ() {
    const q = qById(session.ids[session.i]);
    const order = session.order && session.order.qid === q.id ? session.order.idx : shuffle(q.options.map((_, i) => i));
    session.order = { qid: q.id, idx: order };
    let picked = null;
    view.innerHTML = `
      <div class="row small muted"><span>Q ${session.i + 1} / ${session.ids.length} · ${esc(sysName(q.system))}</span><span class="spacer"></span><button class="back" id="qquit">End</button></div>
      <div class="progress"><div style="width:${pct(session.i, session.ids.length)}%"></div></div>
      ${q.nbme ? `<div class="small muted" style="margin-bottom:4px">Built from your NBME ${esc(q.nbme)} — new vignette, same trap.</div>` : ""}
      <div class="card" style="--sys:var(--s-${q.system})"><div class="stem">${esc(q.stem)}</div>
        <input class="dxbox" id="dx" placeholder="Dx is ___ , they're asking ___ (before the options)">
        <div class="opts" id="opts">${order.map((oi, k) => `<button class="opt" data-oi="${oi}"><span class="l">${"ABCDEFG"[k]}.</span>${esc(q.options[oi].t)}</button>`).join("")}</div>
        <div id="confWrap"></div>
        <div id="after"></div>
      </div>`;
    $("#qquit").onclick = () => finishQuiz();
    document.querySelectorAll(".opt").forEach((b) => b.onclick = () => {
      if (b.disabled) return;
      picked = +b.dataset.oi;
      document.querySelectorAll(".opt").forEach((x) => x.classList.toggle("sel", x === b));
      $("#confWrap").innerHTML = `<div class="small muted" style="margin-top:12px">Lock it in — how sure?</div>
        <div class="conf"><button class="btn" data-conf="sure">Sure</button><button class="btn" data-conf="5050">Down to 2</button><button class="btn" data-conf="guess">Guess</button></div>`;
      document.querySelectorAll("[data-conf]").forEach((c) => c.onclick = () => submit(q, picked, c.dataset.conf));
    });
  }
  function submit(q, picked, conf) {
    const ok = picked === q.a;
    const dx = $("#dx").value.trim();
    S.attempts.push({ qid: q.id, ok, conf, dx, ts: now() });
    S.srs[q.id] = schedule(S.srs[q.id], ok, conf);
    save();
    session.res.push({ qid: q.id, ok, conf });
    $("#confWrap").innerHTML = "";
    $("#dx").disabled = true;
    document.querySelectorAll(".opt").forEach((b) => {
      const oi = +b.dataset.oi; b.disabled = true;
      if (oi === q.a) b.classList.add("right");
      else if (oi === picked) b.classList.add("wrong");
      b.insertAdjacentHTML("beforeend", `<span class="why">${esc(q.options[oi].why)}</span>`);
    });
    const fragile = ok && conf !== "sure";
    const t = topicById(q.topic);
    $("#after").innerHTML = `
      <div class="result ${ok ? "ok" : "bad"}">${ok ? (fragile ? "Correct — but fragile. It comes back soon." : "Correct.") : "Not quite."}</div>
      <div class="pearl" style="margin-top:10px"><b>Takeaway:</b> ${esc(q.takeaway)}</div>
      ${!ok ? `<div class="small muted" style="margin-top:8px">Why did you miss it?</div>
        <div class="chips">${ERR.map(([k, n]) => `<button class="chip" data-err="${k}">${n}</button>`).join("")}</div>` : ""}
      <div class="btn-row">
        <button class="btn" id="qnext">${session.i + 1 < session.ids.length ? "Next" : "Finish"}</button>
        ${t ? `<button class="btn ghost" id="qtopic">Review: ${esc(t.title)}</button>` : ""}
      </div>`;
    document.querySelectorAll("[data-err]").forEach((b) => b.onclick = () => {
      S.attempts[S.attempts.length - 1].err = b.dataset.err; save();
      document.querySelectorAll("[data-err]").forEach((x) => x.setAttribute("aria-pressed", x === b));
    });
    $("#qnext").onclick = () => { session.i++; session.i < session.ids.length ? renderQ() : finishQuiz(); };
    if ($("#qtopic")) $("#qtopic").onclick = () => { location.hash = "guide/" + q.topic; };
    $("#after").scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  function finishQuiz() {
    const r = session ? session.res : [];
    session = null;
    const ok = r.filter((x) => x.ok).length, fragile = r.filter((x) => x.ok && x.conf !== "sure").length;
    view.innerHTML = `
      <h1>Block done</h1>
      <div class="stat-grid">
        <div class="stat"><div class="n">${pct(ok, r.length)}%</div><div class="k">Correct</div></div>
        <div class="stat"><div class="n">${fragile}</div><div class="k">Fragile right</div></div>
        <div class="stat"><div class="n">${r.length - ok}</div><div class="k">Wrong</div></div>
      </div>
      <p class="sub" style="margin-top:12px">Fragile = right but not sure. Those count as weak — the shelf won't reuse the stem.</p>
      ${r.filter((x) => !x.ok || x.conf !== "sure").map((x) => { const q = qById(x.qid); return `<div class="card small"><span class="badge ${x.ok ? "warn" : "bad"}">${x.ok ? "fragile" : "wrong"}</span> ${esc(q.takeaway)}</div>`; }).join("")}
      <div class="btn-row"><button class="btn" onclick="location.hash='quiz'">New block</button><button class="btn ghost" onclick="location.hash='weak'">My weakness</button></div>`;
    renderCountdown();
  }

  // =====================================================================
  // WEAKNESS
  // =====================================================================
  const ERR = [["knowledge", "Didn't know it"], ["twoleft", "Down to two"], ["hijack", "Keyword hijack"], ["algo", "Wrong next step"], ["misread", "Misread stem"]];
  const errName = (k) => (ERR.find((e) => e[0] === k) || [k, k])[1];
  const UWORLD_BASELINE = [
    ["Cardiovascular", 35, 66], ["Gastrointestinal & Nutrition", 41, 166], ["Infectious Diseases", 41, 30],
    ["Nervous System", 44, 38], ["Rheum/Ortho & Sports", 44, 87], ["Pulmonary & Critical Care", 45, 57],
    ["ENT", 45, 28], ["Hematology & Oncology", 46, 24], ["Female Repro & Breast", 47, 19], ["Renal/Lytes", 50, 32], ["Endocrine", 59, 17]
  ];

  function latestPerQ() {
    const m = {}; S.attempts.forEach((a) => { m[a.qid] = a; }); return m;
  }
  function systemStats() {
    return SYSTEMS.map((s) => {
      const at = S.attempts.filter((a) => { const q = qById(a.qid); return q && q.system === s.id; });
      const ok = at.filter((a) => a.ok).length, sure = at.filter((a) => a.ok && a.conf === "sure").length;
      return { id: s.id, name: s.name, n: at.length, acc: pct(ok, at.length), solid: pct(sure, at.length) };
    });
  }

  function renderWeak() {
    const at = S.attempts;
    const ok = at.filter((a) => a.ok).length;
    const fragile = at.filter((a) => a.ok && a.conf !== "sure").length;
    const dueQ = dueQuestions(), dueM = dueMisses();
    const stats = systemStats().filter((s) => s.n).sort((a, b) => a.solid - b.solid);
    const errs = {};
    at.forEach((a) => { if (a.err) errs[a.err] = (errs[a.err] || 0) + 1; });
    S.misses.forEach((m) => { errs[m.err] = (errs[m.err] || 0) + 1; });
    const errTotal = Object.values(errs).reduce((a, b) => a + b, 0);
    const shaky = Object.keys(S.topics).filter((k) => S.topics[k].status === "shaky").map(topicById).filter(Boolean);

    view.innerHTML = `
      <h1>My weakness</h1>
      <p class="sub">What you miss, why, and when to see it again.</p>

      <div class="card form">
        <div class="row"><label for="shelf" style="flex:1">Shelf date</label>
        <input type="date" id="shelf" value="${esc(S.settings.shelfDate)}" style="width:auto"></div>
      </div>

      <div class="stat-grid">
        <div class="stat"><div class="n">${at.length}</div><div class="k">Answered</div></div>
        <div class="stat"><div class="n">${pct(ok, at.length)}%</div><div class="k">Correct</div></div>
        <div class="stat"><div class="n">${pct(ok - fragile, at.length)}%</div><div class="k">Solid (sure + right)</div></div>
      </div>

      <h2>NBME history</h2>
      ${(window.NBME_HISTORY || []).map((n) => `<div class="card">
        <div class="row"><span class="title">${esc(n.form)}</span><span class="spacer"></span>${n.score ? `<span class="badge ok">${esc(n.score)}</span>` : ""}</div>
        <div class="small muted">${esc(n.date)}</div>
        <p class="small">${esc(n.note)}</p>
        ${n.calib ? `<table class="cmp"><thead><tr><th>Your mark</th><th>Qs</th><th>Right</th></tr></thead><tbody>${n.calib.map(([k, q, r]) => `<tr><td>${esc(k)}</td><td>${q}</td><td>${r} (${pct(r, q)}%)</td></tr>`).join("")}</tbody></table>
        <p class="small muted">"Sure" = always right. Points leak on the 50s → on every 50, write the one finding you're choosing on.</p>` : ""}
      </div>`).join("")}
      <div class="btn-row"><button class="btn ghost sm" id="addNbme">+ Log a new NBME</button></div>
      <div id="nbmeForm"></div>
      ${(S.nbmes || []).map((n) => `<div class="card row"><span><b>${esc(n.form)}</b> · ${esc(n.date)}</span><span class="spacer"></span><span class="badge ok">${esc(n.score)}</span></div>`).join("")}

      <h2>Red flags across your NBMEs</h2>
      ${(window.RED_FLAGS || []).map((f) => `<div class="card">
        <div class="row"><span class="title">${esc(f.name)}</span><span class="spacer"></span><span class="badge ${/both|Form/.test(f.level) ? "bad" : "ok"}">${esc(f.level)}</span></div>
        <div class="row small" style="margin-top:6px">${f.topics.map((t) => topicById(t) ? `<button class="btn ghost sm" data-topic="${t}">${esc(topicById(t).title)}</button>` : "").join("")}</div>
      </div>`).join("")}

      <h2>Due today (${dueQ.length + dueM.length})</h2>
      ${dueQ.length ? `<div class="card row"><span>${dueQ.length} question${dueQ.length > 1 ? "s" : ""} due</span><span class="spacer"></span><button class="btn sm" id="doDue">Review now</button></div>` : ""}
      ${dueM.map((m) => missCard(m, true)).join("")}
      ${!dueQ.length && !dueM.length ? `<div class="empty">Nothing due. Do a new block or log your UWorld/NBME misses below.</div>` : ""}

      <h2>By system (this site)</h2>
      ${stats.length ? stats.map((s) => `<div class="bar"><span class="name">${esc(s.name)}</span><span class="track"><span class="fill" style="display:block;width:${s.solid}%"></span></span><span class="pct">${s.solid}% solid</span></div>`).join("") + `<p class="small muted">"Solid" = right AND sure. Sorted worst first.</p>` : `<div class="empty">Answer some questions to see this.</div>`}

      <h2>Why you miss</h2>
      ${errTotal ? ERR.filter(([k]) => errs[k]).sort((a, b) => errs[b[0]] - errs[a[0]]).map(([k, n]) => `<div class="bar"><span class="name">${n}</span><span class="track"><span class="fill" style="display:block;width:${pct(errs[k], errTotal)}%"></span></span><span class="pct">${errs[k]}</span></div>`).join("") : `<div class="empty">Tag the reason after each miss (quiz) or in the log below.</div>`}

      ${shaky.length ? `<h2>Topics you marked shaky</h2>${shaky.map((t) => `<div class="card tap" data-topic="${t.id}"><div class="title">${esc(t.title)}</div><div class="small muted">${esc(t.one)}</div></div>`).join("")}` : ""}

      <h2>Log a miss (UWorld / NBME / Amboss)</h2>
      <div class="card form">
        <label>Source</label><select id="msrc"><option>UWorld</option><option>NBME</option><option>Amboss</option><option>Ward / pimping</option><option>Other</option></select>
        <label>System</label><select id="msys">${SYSTEMS.map((s) => `<option value="${s.id}">${esc(s.name)}</option>`).join("")}</select>
        <label>Topic / dx</label><input id="mtopic" placeholder="e.g. Atheroembolism after cath">
        <label>Why I missed it</label><select id="merr">${ERR.map(([k, n]) => `<option value="${k}">${n}</option>`).join("")}</select>
        <label>The separator was… (one line, your words)</label><input id="mnote" placeholder="Pedal pulses PRESERVED → emboli, not thrombosis">
        <div class="btn-row"><button class="btn" id="madd">Add — review tomorrow</button></div>
      </div>
      ${S.misses.filter((m) => !m.done).length ? `<h3>Your miss log</h3>${S.misses.filter((m) => !m.done).slice().reverse().map((m) => missCard(m, false)).join("")}` : ""}

      <h2>UWorld baseline (28 Nov)</h2>
      <p class="small muted">Surgery: 44% overall, 10th percentile, 649/649 used. Worst systems by % correct:</p>
      ${UWORLD_BASELINE.map(([n, p, c]) => `<div class="bar"><span class="name">${esc(n)} <span class="muted">(${c})</span></span><span class="track"><span class="fill" style="display:block;width:${p}%"></span></span><span class="pct">${p}%</span></div>`).join("")}

      <h2>Your data</h2>
      <div class="btn-row">
        <button class="btn ghost sm" id="exp">Export backup</button>
        <label class="btn ghost sm" style="display:inline-block">Import backup<input type="file" id="imp" accept="application/json" hidden></label>
        <button class="btn ghost sm" id="rst">Reset</button>
      </div>
      <details class="check"><summary>Restore by pasting a backup</summary>
        <textarea id="pasteBox" rows="3" class="dxbox" placeholder="Paste backup text"></textarea>
        <div class="btn-row"><button class="btn sm" id="pasteImp">Restore</button></div></details>
      <p class="small muted">Saved in this browser only. Export (downloads a file and copies it) to move it to another device.</p>`;

    $("#addNbme").onclick = () => {
      $("#nbmeForm").innerHTML = `<div class="card form">
        <label>Form</label><input id="nf" placeholder="Surgery Form 8">
        <label>Score</label><input id="ns" placeholder="44/50">
        <div class="btn-row"><button class="btn sm" id="nsave">Save</button></div></div>`;
      $("#nsave").onclick = () => {
        if (!$("#nf").value.trim()) return toast("Name the form.");
        S.nbmes = (S.nbmes || []).concat({ form: $("#nf").value.trim(), score: $("#ns").value.trim(), date: new Date().toISOString().slice(0, 10) });
        save(); renderWeak();
      };
    };
    $("#shelf").onchange = (e) => { S.settings.shelfDate = e.target.value; save(); renderCountdown(); };
    if ($("#doDue")) $("#doDue").onclick = () => startQuiz(shuffle(dueQ).map((q) => q.id));
    document.querySelectorAll("[data-topic]").forEach((c) => c.onclick = () => location.hash = "guide/" + c.dataset.topic);
    $("#madd").onclick = () => {
      const topic = $("#mtopic").value.trim();
      if (!topic) return toast("Name the topic.");
      S.misses.push({ id: "m" + now(), src: $("#msrc").value, system: $("#msys").value, topic, err: $("#merr").value,
        note: $("#mnote").value.trim(), ts: now(), box: 1, due: today0() + DAY, done: false });
      save(); toast("Logged — due tomorrow"); renderWeak();
    };
    document.querySelectorAll("[data-mgot]").forEach((b) => b.onclick = () => {
      const m = S.misses.find((x) => x.id === b.dataset.mgot);
      m.box = Math.min(m.box + 1, INTERVALS.length - 1); m.due = today0() + INTERVALS[m.box] * DAY;
      if (m.box >= INTERVALS.length - 1) m.done = true;
      save(); renderWeak();
    });
    document.querySelectorAll("[data-mmiss]").forEach((b) => b.onclick = () => {
      const m = S.misses.find((x) => x.id === b.dataset.mmiss);
      m.box = 1; m.due = today0() + DAY; save(); renderWeak();
    });
    document.querySelectorAll("[data-mdel]").forEach((b) => b.onclick = () => {
      S.misses = S.misses.filter((x) => x.id !== b.dataset.mdel); save(); renderWeak();
    });
    $("#exp").onclick = () => {
      const blob = new Blob([JSON.stringify(S, null, 1)], { type: "application/json" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
      a.download = "surgery-shelf-backup-" + new Date().toISOString().slice(0, 10) + ".json";
      try { a.click(); } catch (e) {}
      if (navigator.clipboard) navigator.clipboard.writeText(JSON.stringify(S)).then(() => toast("Backup also copied to clipboard"), () => {});
    };
    $("#pasteImp").onclick = () => {
      const t = $("#pasteBox").value.trim(); if (!t) return toast("Paste a backup first.");
      try { S = Object.assign(blank(), JSON.parse(t)); save(); toast("Imported"); renderWeak(); } catch (e) { toast("That didn't parse."); }
    };
    $("#imp").onchange = (e) => {
      const f = e.target.files[0]; if (!f) return;
      f.text().then((t) => { S = Object.assign(blank(), JSON.parse(t)); save(); toast("Imported"); renderWeak(); }).catch(() => toast("That file didn't parse."));
    };
    $("#rst").onclick = (e) => { if (armed(e.currentTarget, "Tap again to erase everything")) { S = blank(); save(); renderWeak(); } };
  }
  function missCard(m, isDueCard) {
    const d = new Date(m.due);
    return `<div class="card">
      <div class="row"><span class="kicker">${esc(m.src)} · ${esc(sysName(m.system))}</span><span class="spacer"></span><span class="badge bad">${esc(errName(m.err))}</span></div>
      <div class="title">${esc(m.topic)}</div>
      ${m.note ? (isDueCard ? `<details class="check"><summary>What was the separator? (say it, then tap)</summary>${esc(m.note)}</details>` : `<div class="small">${esc(m.note)}</div>`) : ""}
      <div class="row small" style="margin-top:6px">
        ${isDueCard ? `<button class="btn sm" data-mgot="${m.id}">Knew it</button><button class="btn ghost sm" data-mmiss="${m.id}">Still shaky</button>` : `<span class="muted">Next review ${d.toLocaleDateString(undefined, { month: "short", day: "numeric" })}</span>`}
        <span class="spacer"></span><button class="back" data-mdel="${m.id}">Delete</button>
      </div></div>`;
  }

  route();
})();
