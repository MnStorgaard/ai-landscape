// BETA copy of ../app.js. Changes: reading level and vendor names are separate (AL-07); selection keeps other
// blocks readable, stories reveal one step at a time, an exit and a Back trail are always visible (AL-09); per-page guide (AL-08).
// Deep links: map.html#<block id> opens a block, map.html#story-<id> opens a story. Browser Back works between them.
(function () {
  const C = window.COMPONENTS, L = window.LAYERS, M = window.MAP_META, V = window.VENDORS;
  const G = window.FEATURE_GROUPS || [], PATHS = (window.MAP_PATHS || []).slice();
  const el = Site.el, B = window.Beta;
  Site.nav("map.html");
  // Beta-only example story with per-step explanations (read-only: this site never schedules or sends anything).
  PATHS.unshift({ id: "daily", label: "Daily website check", blocks: ["sched", "loop", "brow", "mem", "msg"],
    text: "How an assistant could check a web page every morning and tell you when it changes. An example only: this site runs nothing.",
    steps: {
      sched: "A schedule starts the job, for example every day at 08:00. You set it once; it runs without you.",
      loop: "The agent loop plans the job: open the page, look for changes, decide whether it matters.",
      brow: "A browsing tool opens the website and reads it, the way you would in a browser.",
      mem: "Memory holds what the page looked like yesterday, so the agent can tell what changed.",
      msg: "If something changed, it sends you a notification, for example in a chat app."
    } });
  const map = document.getElementById("map"), panel = document.getElementById("panel");
  let cur = null, path = null, step = 0, booted = false;
  const picker = Terms.picker(true, () => { applyTerms(); redraw(); });
  document.getElementById("terms").appendChild(picker.el);
  const label = id => Terms.component(id, C[id]);
  const count = Object.keys(C).length;

  document.getElementById("title").textContent = M.title;
  document.getElementById("meta").textContent = count + " feature types, " + (V || []).length +
    " vendors. Map layout as of " + M.asOf + "; catalogue last updated " + Site.lastUpdate() + ".";

  L.forEach(layer => {
    const ids = Object.keys(C).filter(id => C[id].layer === layer.id);
    if (!ids.length) return;
    const lay = el("div", "lay"), lab = el("div", "lab"); lab.dataset.layer = layer.id;
    const row = el("div", "row");
    ids.forEach(id => {
      const c = C[id], ch = el("button", "ch" + (c.kind === "base" ? "" : " " + c.kind));
      ch.type = "button"; ch.dataset.id = id;
      ch.onclick = () => (cur === id ? go("") : go(id));
      row.appendChild(ch);
    });
    lay.appendChild(lab); lay.appendChild(row); map.appendChild(lay);
  });

  const pathBox = document.getElementById("paths");
  PATHS.forEach(p => {
    const b = el("button", "", p.label); b.type = "button"; b.dataset.path = p.id;
    b.onclick = () => (path === p.id && !cur ? go("") : go("story-" + p.id));
    pathBox.appendChild(b);
  });
  applyTerms();

  function applyTerms() {
    document.querySelectorAll(".lab").forEach(lab => {
      const t = Terms.layer(L.find(l => l.id === lab.dataset.layer));
      lab.innerHTML = ""; lab.appendChild(el("b", "", t.label)); lab.appendChild(document.createTextNode(" " + t.sub));
    });
    document.querySelectorAll(".ch").forEach(ch => {
      const t = label(ch.dataset.id);
      ch.textContent = t.title; ch.appendChild(el("small", "", t.sub));
      ch.classList.toggle("fb", !!t.fallback);
      ch.classList.toggle("missing", !!t.missing);
      ch.setAttribute("aria-label", t.title + ". " + t.sub);
    });
  }
  function redraw() { if (cur) show(cur); else if (path) story(path, step); else clear(); }
  function mark(sel, rel, steps) {
    document.querySelectorAll(".ch").forEach(c => {
      const id = c.dataset.id;
      c.classList.toggle("sel", sel.includes(id));
      c.classList.toggle("rel", rel.includes(id));
      c.setAttribute("aria-pressed", String(sel.includes(id)));
      if (steps && steps.includes(id) && !sel.includes(id)) { c.classList.add("step"); c.dataset.step = steps.indexOf(id) + 1; }
      else { c.classList.remove("step"); delete c.dataset.step; }
    });
    map.classList.toggle("dim", sel.length > 0);
    document.querySelectorAll("#paths button").forEach(b => { b.classList.toggle("on", b.dataset.path === path); b.setAttribute("aria-pressed", String(b.dataset.path === path)); });
  }
  // User navigation adds a history entry, so browser Back returns to the previous selection.
  function go(h) {
    const want = h ? "#" + h : location.pathname + location.search;
    if (("#" + decodeURIComponent(location.hash.slice(1))) !== "#" + h) { try { history.pushState(null, "", want); } catch (e) {} }
    route();
  }
  function exitBar() {
    const p = el("div", "exit");
    const x = el("button", "", "✕ Clear selection, explore freely"); x.type = "button"; x.onclick = () => go(""); p.appendChild(x);
    if (history.length > 1 && booted) { const b = el("button", "linkbtn", "← Back"); b.type = "button"; b.onclick = () => history.back(); p.appendChild(b); }
    panel.appendChild(p);
  }

  function clear() {
    cur = null; path = null; mark([], []);
    panel.innerHTML = "";
    panel.appendChild(el("h3", "", "How to use the map"));
    const ol = el("ol", "vlist"); ol.style.fontSize = "13px"; ol.style.color = "var(--text)";
    ["Click any block to see what it does, what it connects to and what each vendor calls it.",
     "Follow a story above to see, step by step, which blocks work together.",
     "Reading level switches plain language and technical terms. Vendor names adds one vendor's own names on top.",
     "To compare products side by side, open Compare."].forEach(t => ol.appendChild(el("li", "", t)));
    panel.appendChild(ol);
  }

  function story(id, at) {
    const p = PATHS.find(x => x.id === id); if (!p) return clear();
    cur = null; path = id; step = Math.max(0, Math.min(at || 0, p.blocks.length - 1));
    const now = p.blocks[step];
    mark([now], p.blocks.slice(0, step), p.blocks);
    panel.innerHTML = "";
    const h = el("h3", "", p.label); h.appendChild(el("span", "conf synthesis", "Inference")); panel.appendChild(h);
    panel.appendChild(el("p", "meta", p.text));
    panel.appendChild(el("div", "sub", "Step " + (step + 1) + " of " + p.blocks.length + ": " + (C[now] ? label(now).title : now)));
    const t = (p.steps && p.steps[now]) || (C[now] && (Terms.reading() === "layman" ? C[now].exec || C[now].tech : C[now].tech || C[now].exec)) || "";
    panel.appendChild(el("p", "", t)).style.fontSize = "14px";
    const nav = el("div", "g-bar");
    if (step > 0) { const b = el("button", "", "← Previous step"); b.type = "button"; b.onclick = () => story(id, step - 1); nav.appendChild(b); }
    if (step < p.blocks.length - 1) { const n = el("button", "primary", "Next step →"); n.type = "button"; n.onclick = () => story(id, step + 1); nav.appendChild(n); }
    const d = el("button", "linkbtn", "Open this block"); d.type = "button"; d.onclick = () => go(now); nav.appendChild(d);
    panel.appendChild(nav);
    exitBar(); reveal();
  }

  function show(id) {
    const d = C[id]; if (!d) return clear();
    cur = id; path = null; mark([id], d.links);
    panel.innerHTML = "";
    const h = el("h3", "", label(id).title);
    h.appendChild(el("span", "conf " + d.confidence, (B.EVIDENCE[d.confidence] || B.EVIDENCE.synthesis).t + " · " + d.asOf));
    panel.appendChild(h);
    const txt = Terms.reading() === "layman" ? (d.exec || d.tech) : (d.tech || d.exec);
    if (txt) { const p = el("p", "", txt); p.style.fontSize = "14px"; panel.appendChild(p); }

    const kv = el("div", "kv");
    const t = Terms.feature(d.feature || id, "technical"), pl = Terms.feature(d.feature || id, "layman");
    const row = (k, v) => { const r = el("div"); r.appendChild(el("span", "k", k)); r.appendChild(typeof v === "string" ? document.createTextNode(v) : v); kv.appendChild(r); };
    if (d.feature) { row("Plain", pl.title + " (" + pl.sub + ")"); row("Technical", t.title + " (" + t.sub + ")"); }
    const v = Terms.vendor(), lv = label(id);
    if (v) row(v.product + " calls it", lv.vendorName ? lv.title : lv.sub);
    panel.appendChild(kv);

    panel.appendChild(el("div", "sub", "What vendors call it"));
    const ul = el("ul", "vlist"), list = vendorList(d);
    if (list.length) list.forEach(x => ul.appendChild(el("li", "", x))); else ul.appendChild(el("li", "", d.vendors || "Not researched yet."));
    panel.appendChild(ul);
    if (d.feature) {
      const a = el("a", "", "Compare products for this feature →"); a.href = "matrix.html?f=" + encodeURIComponent(d.feature);
      const p = el("p", ""); p.style.fontSize = "13px"; p.appendChild(a); panel.appendChild(p);
    }
    if (d.links.length) { panel.appendChild(el("div", "sub", "Connects to")); pills(d.links); }
    exitBar(); reveal();
  }
  function reveal() { if (window.innerWidth <= 980 && booted) panel.scrollIntoView({ behavior: "smooth", block: "start" }); }
  function pills(ids) {
    const box = el("div");
    ids.filter(r => C[r]).forEach(r => { const p = el("button", "pill", label(r).title); p.type = "button"; p.onclick = () => go(r); box.appendChild(p); });
    panel.appendChild(box);
  }
  // A missing own name ("no own name") is kept apart from "not offered".
  function vendorList(d) {
    if (!d.byVendor || !V) return [];
    return V.filter(v => d.byVendor[v.id]).map(v => {
      const e = d.byVendor[v.id];
      let t = v.product + ": " + (e.status === "no" ? "not offered" : e.status === "unknown" ? "unclear" : (e.name || "has it, no own name"));
      if (e.status === "partial") t += " (limited)";
      if (e.confidence === "reported") t += " [independent report]";
      if (e.confidence === "synthesis") t += " [inference]";
      return t;
    });
  }

  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (h.startsWith("story-")) story(h.slice(6), 0); else if (C[h]) show(h); else clear();
  }
  window.addEventListener("popstate", route);
  window.addEventListener("hashchange", route);
  route();
  booted = true;
  Site.sources(document.getElementById("sources"), M.sources);

  // First-visit guide. A deep link (#block or #story-) wins over the default example.
  B.guide("map", [
    { text: "Each block is one kind of feature. Rows run from what you see (top) to what runs underneath (bottom). Let's follow one example.",
      action: { label: "Start: how a daily website check works", run: () => go("story-daily") } },
    { text: "Use 'Next step' in the side panel to reveal the schedule, the checking tool and the notification one by one. Other blocks stay readable." },
    { text: "Click any block to explore freely, or use 'Clear selection' to see the full map. Reading level and Vendor names are separate settings above the map." }
  ], { skip: location.hash.length > 1 });
})();
