// Renders the feature map from the data files. No build step, no server needed.
// Deep links: map.html#<block id> opens a block, map.html#story-<id> opens a story.
(function () {
  const C = window.COMPONENTS, L = window.LAYERS, M = window.MAP_META, V = window.VENDORS;
  const G = window.FEATURE_GROUPS || [], PATHS = window.MAP_PATHS || [];
  const el = Site.el;
  Site.nav("map.html");
  const map = document.getElementById("map"), panel = document.getElementById("panel");
  let cur = null, path = null, booted = false;
  const picker = Terms.picker(true, () => { applyTerms(); redraw(); });
  let terms = picker.mode();
  document.getElementById("terms").appendChild(picker.el);
  const label = id => Terms.component(id, C[id], terms);
  const count = Object.keys(C).length;

  document.getElementById("title").textContent = M.title;
  document.getElementById("meta").textContent = count + " feature types, " + (V || []).length +
    " vendors. Map layout as of " + M.asOf + "; vendor names updated " + Site.lastUpdate() + ".";

  L.forEach(layer => {
    const ids = Object.keys(C).filter(id => C[id].layer === layer.id);
    if (!ids.length) return;
    const lay = el("div", "lay"), lab = el("div", "lab"); lab.dataset.layer = layer.id;
    const row = el("div", "row");
    ids.forEach(id => {
      const c = C[id], ch = el("button", "ch" + (c.kind === "base" ? "" : " " + c.kind));
      ch.type = "button"; ch.dataset.id = id;
      ch.onclick = () => (cur === id ? clear() : show(id));
      row.appendChild(ch);
    });
    lay.appendChild(lab); lay.appendChild(row); map.appendChild(lay);
  });

  const pathBox = document.getElementById("paths");
  PATHS.forEach(p => {
    const b = el("button", "", p.label); b.type = "button"; b.dataset.path = p.id;
    b.onclick = () => (path === p.id && !cur ? clear() : story(p.id));
    pathBox.appendChild(b);
  });
  applyTerms();

  // Writes block and row labels in the chosen terminology.
  function applyTerms() {
    terms = picker.mode();
    document.querySelectorAll(".lab").forEach(lab => {
      const t = Terms.layer(L.find(l => l.id === lab.dataset.layer), terms);
      lab.innerHTML = ""; lab.appendChild(el("b", "", t.label)); lab.appendChild(document.createTextNode(" " + t.sub));
    });
    document.querySelectorAll(".ch").forEach(ch => {
      const t = label(ch.dataset.id);
      ch.textContent = t.title; ch.appendChild(el("small", "", t.sub));
      ch.classList.toggle("fb", !!t.fallback);
      ch.classList.toggle("missing", !!t.missing);
    });
  }
  function redraw() { if (cur) show(cur); else if (path) story(path); else clear(); }
  function mark(sel, rel) {
    document.querySelectorAll(".ch").forEach(c => {
      c.classList.toggle("sel", sel.includes(c.dataset.id));
      c.classList.toggle("rel", rel.includes(c.dataset.id));
    });
    map.classList.toggle("dim", sel.length > 0);
    document.querySelectorAll("#paths button").forEach(b => b.classList.toggle("on", b.dataset.path === path));
  }
  function setHash(h) { try { history.replaceState(null, "", h ? "#" + h : location.pathname + location.search); } catch (e) {} }

  // Start state: how to read the map.
  function clear() {
    cur = null; path = null; mark([], []); setHash("");
    panel.innerHTML = "";
    panel.appendChild(el("h3", "", "How to use the map"));
    const ol = el("ol", "vlist"); ol.style.fontSize = "13px"; ol.style.color = "var(--text)";
    ["Click any block to see what it does, what it connects to and what each vendor calls it.",
     "Click a story above to see which blocks work together, for example in an always-on agent.",
     "Use Terms to switch between technical terms, plain language or one vendor's own names.",
     "To compare vendors side by side, open Compare."].forEach(t => ol.appendChild(el("li", "", t)));
    panel.appendChild(ol);
    panel.appendChild(el("p", "meta", "Tip: start with the purple core in the middle. Click a selected block again to reset."));
  }

  function story(id) {
    const p = PATHS.find(x => x.id === id); if (!p) return clear();
    cur = null; path = id; mark(p.blocks, []); setHash("story-" + id);
    panel.innerHTML = "";
    const h = el("h3", "", p.label); h.appendChild(el("span", "conf synthesis", "own analysis")); panel.appendChild(h);
    panel.appendChild(el("p", "", p.text)).style.fontSize = "14px";
    panel.appendChild(el("div", "sub", "Blocks in this story"));
    pills(p.blocks);
    backLink(); reveal();
  }

  function show(id) {
    const d = C[id]; if (!d) return clear();
    cur = id; mark([id], d.links); setHash(id);
    document.querySelectorAll("#paths button").forEach(b => b.classList.remove("on"));
    panel.innerHTML = "";
    const h = el("h3", "", label(id).title);
    h.appendChild(el("span", "conf " + d.confidence, (d.confidence === "synthesis" ? "own analysis" : d.confidence) + " · " + d.asOf));
    panel.appendChild(h);
    // Plain language shows the plain text; Technical and vendor modes show the technical text.
    const txt = terms === "layman" ? (d.exec || d.tech) : (d.tech || d.exec);
    if (txt) { const p = el("p", "", txt); p.style.fontSize = "14px"; panel.appendChild(p); }

    const kv = el("div", "kv");
    const t = Terms.feature(d.feature || id, "technical"), pl = Terms.feature(d.feature || id, "layman");
    const row = (k, v) => { const r = el("div"); r.appendChild(el("span", "k", k)); r.appendChild(typeof v === "string" ? document.createTextNode(v) : v); kv.appendChild(r); };
    if (d.feature) { row("Technical", t.title + " (" + t.sub + ")"); row("Plain", pl.title + " (" + pl.sub + ")"); }
    const g = G.find(x => x.id === d.group);
    if (g) {
      const a = el("a", "", g.technical); a.href = "matrix.html?f=" + encodeURIComponent(d.feature);
      row("Group", a);
    }
    panel.appendChild(kv);

    panel.appendChild(el("div", "sub", "What vendors call it"));
    const ul = el("ul", "vlist"), list = vendorList(d);
    if (list.length) list.forEach(x => ul.appendChild(el("li", "", x))); else ul.appendChild(el("li", "", d.vendors || "Not researched yet."));
    panel.appendChild(ul);
    if (d.feature) {
      const a = el("a", "", "Compare all 12 vendors for this feature →"); a.href = "matrix.html?f=" + encodeURIComponent(d.feature);
      const p = el("p", ""); p.style.fontSize = "13px"; p.appendChild(a); panel.appendChild(p);
      const term = (window.DICTIONARY || []).find(t => t.feature === d.feature);
      if (term) { const b = el("a", "", "What is " + term.name + "? See the Dictionary →"); b.href = "dictionary.html#" + term.id; const q = el("p", ""); q.style.fontSize = "13px"; q.appendChild(b); panel.appendChild(q); }
    }
    if (d.links.length) { panel.appendChild(el("div", "sub", "Connects to")); pills(d.links); }
    backLink(); reveal();
  }
  function backLink() {
    const a = el("a", "mobile-only", "↑ Back to the map"); a.href = "#";
    a.onclick = e => { e.preventDefault(); map.scrollIntoView({ behavior: "smooth", block: "start" }); };
    const p = el("p", ""); p.style.fontSize = "13px"; p.appendChild(a); panel.appendChild(p);
  }
  // On small screens the panel sits below the map: bring it into view after a click.
  function reveal() {
    if (window.innerWidth <= 980 && booted) panel.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function pills(ids) {
    const box = el("div");
    ids.filter(r => C[r]).forEach(r => { const p = el("button", "pill", label(r).title); p.type = "button"; p.onclick = () => show(r); box.appendChild(p); });
    panel.appendChild(box);
  }

  // One line per vendor with data, from byVendor; falls back to the free-text field.
  function vendorList(d) {
    if (!d.byVendor || !V) return [];
    return V.filter(v => d.byVendor[v.id]).map(v => {
      const e = d.byVendor[v.id];
      let t = v.product + ": " + (e.status === "no" ? "not offered" : (e.name || e.note || "unnamed"));
      if (e.status === "partial") t += " (partly)";
      if (e.confidence === "reported") t += " [reported]";
      if (e.confidence === "synthesis") t += " [guess]";
      return t;
    });
  }

  function fromHash() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (h.startsWith("story-")) story(h.slice(6)); else if (C[h]) show(h); else clear();
  }
  window.addEventListener("hashchange", fromHash);
  fromHash();
  booted = true;
  Site.sources(document.getElementById("sources"), M.sources);
})();
