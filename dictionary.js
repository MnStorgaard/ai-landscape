// Dictionary page: renders data/dictionary.js as a tree with a detail panel, glossary table and vendor-name index.
// Deep links: dictionary.html#<term id>.
(function () {
  Site.nav("dictionary.html");
  const el = Site.el, TY = window.DICTIONARY_TYPES || {}, META = window.DICTIONARY_META || { sources: {} };
  const F = window.FEATURES || {};
  const by = {}, all = (window.DICTIONARY || []).map(t => (by[t.id] = Object.assign({ uses: [], alsoKindOf: [], covers: [], vendorNames: [], kids: [] }, t)));
  all.forEach(n => { if (n.parent && by[n.parent]) by[n.parent].kids.push(n); });
  all.forEach(n => {
    n.usedBy = all.filter(m => m.uses.includes(n.id)).map(m => m.id);
    n.coveredBy = all.filter(m => m.covers.includes(n.id)).map(m => m.id);
    n.alsoOf = all.filter(m => m.alsoKindOf.includes(n.id)).map(m => m.id);
  });
  const root = all.find(n => !n.parent);
  const tree = document.getElementById("tree"), panel = document.getElementById("panel");
  const confLabel = c => c === "synthesis" ? "own analysis" : c;

  // Key
  const key = document.getElementById("key");
  Object.entries(TY).forEach(([k, v]) => key.appendChild(el("span", "dt dt-" + k, v)));
  key.appendChild(el("span", "", "◆ also on the map"));
  key.appendChild(el("span", "", "dashed = disputed placement"));

  // Tree
  function node(n) {
    const li = el("li");
    const b = el("button", "dn" + (n.category ? " cat" : "") + (n.uncertain ? " unsure" : ""));
    b.dataset.id = n.id; b.appendChild(el("span", "", n.name)); b.appendChild(el("span", "dt dt-" + n.type, TY[n.type] || n.type));
    if (n.feature || n.mapStory) b.appendChild(el("span", "dm", "◆"));
    li.appendChild(b);
    if (n.kids.length) {
      const ul = el("ul"); let last = "";
      n.kids.forEach(k => { if (k.subgroup && k.subgroup !== last) { const s = el("li"); s.appendChild(el("div", "dsub", k.subgroup)); ul.appendChild(s); last = k.subgroup; } ul.appendChild(node(k)); });
      li.appendChild(ul);
    }
    return li;
  }
  const top = el("ul", "dtree"); if (root) top.appendChild(node(root)); tree.appendChild(top);

  const path = n => { const a = []; let p = by[n.parent]; while (p) { a.unshift(p.name); p = by[p.parent]; } return a.join(" › "); };
  const chips = ids => { const d = el("div"); ids.forEach(i => { if (!by[i]) return; const c = el("button", "dchip", by[i].name); c.dataset.go = i; d.appendChild(c); }); return d; };
  function source(k) { const s = META.sources[k]; if (!s) return document.createTextNode(k || ""); return s.url ? Site.link(s.url, s.name) : document.createTextNode(s.name); }

  function pick(id, scroll) {
    const n = by[id]; if (!n) return;
    const out = new Set([...n.uses, ...n.covers, ...n.alsoKindOf]), inc = new Set([...n.usedBy, ...n.coveredBy, ...n.alsoOf]);
    tree.querySelectorAll(".dn").forEach(b => {
      const i = b.dataset.id;
      b.classList.toggle("on", i === id); b.classList.toggle("out", out.has(i)); b.classList.toggle("in", inc.has(i));
      b.classList.toggle("dim", (out.size + inc.size) > 0 && i !== id && !out.has(i) && !inc.has(i));
    });
    panel.innerHTML = "";
    panel.appendChild(el("h3", "", n.name));
    panel.appendChild(el("p", "dpath", !n.parent ? "Top of the tree" : (n.type === "umbrella" && !n.category ? "Listed under: " : "Is a kind of: ") + path(n)));
    panel.appendChild(el("span", "dt dt-" + n.type, TY[n.type] || n.type));
    panel.appendChild(el("p", "", n.definition));
    panel.appendChild(el("p", "dplain", "In plain words: " + n.plain));
    const dl = el("dl");
    const row = (k, v) => { if (!v) return; dl.appendChild(el("dt", "", k)); const dd = el("dd"); dd.appendChild(v); dl.appendChild(dd); };
    const ch = ids => ids.length ? chips(ids) : null;
    row("Also a kind of", ch(n.alsoKindOf)); row("Covers", ch(n.covers)); row("Covered by", ch(n.coveredBy));
    row("Uses", ch(n.uses)); row("Used by", ch(n.usedBy));
    if (n.vendorNames.length) { const d = el("div"); n.vendorNames.forEach(v => d.appendChild(el("div", "", v))); row("Vendor names", d); }
    if (n.feature && F[n.feature]) {
      const d = el("div"), a = el("a", "", "Map: " + F[n.feature].technical[0]); a.href = "map.html#" + n.feature; d.appendChild(a);
      d.appendChild(document.createTextNode(" · ")); const c = el("a", "", "Compare vendors"); c.href = "matrix.html?f=" + encodeURIComponent(n.feature); d.appendChild(c);
      row("On the site", d);
    } else if (n.mapStory) { const a = el("a", "", "Map story"); a.href = "map.html#story-" + n.mapStory; row("On the site", a); }
    row("Source", source(n.source));
    row("Confidence", document.createTextNode(confLabel(n.confidence) + " · checked " + n.asOf));
    panel.appendChild(dl);
    if (n.uncertain) panel.appendChild(el("p", "dflag", "Disputed: the definition explains the alternatives."));
    if (narrow()) { const a = el("a", "", "↑ Back to the tree"); a.href = "#"; a.onclick = ev => { ev.preventDefault(); const b = tree.querySelector('[data-id="' + id + '"]'); (b || tree).scrollIntoView({ behavior: "smooth", block: "center" }); }; const p = el("p", ""); p.style.fontSize = "13px"; p.appendChild(a); panel.appendChild(p); }
    if (location.hash.slice(1) !== id) history.replaceState(null, "", "#" + id);
    if (scroll) { const b = tree.querySelector('[data-id="' + id + '"]'); if (b) b.scrollIntoView({ block: "nearest", behavior: "smooth" }); }
  }
  // On narrow screens the panel sits below the tree: jump to it after a click, and keep chip clicks in the panel.
  const narrow = () => matchMedia("(max-width:900px)").matches;
  tree.addEventListener("click", e => { const b = e.target.closest(".dn"); if (b) { pick(b.dataset.id); if (narrow()) panel.scrollIntoView({ behavior: "smooth" }); } });
  panel.addEventListener("click", e => { const c = e.target.closest("[data-go]"); if (c) pick(c.dataset.go, !narrow()); });

  // Search: names and vendor names
  document.getElementById("q").addEventListener("input", e => {
    const q = e.target.value.trim().toLowerCase(); let first = null;
    tree.querySelectorAll(".dn").forEach(b => {
      const n = by[b.dataset.id], hit = q.length > 1 && (n.name.toLowerCase().includes(q) || n.vendorNames.some(v => v.toLowerCase().includes(q)));
      b.classList.toggle("hit", hit); if (hit && !first) first = n.id;
    });
    if (first) pick(first, true);
  });

  // Glossary table
  const goBtn = n => { const b = el("button", "dlink", n.name); b.dataset.go = n.id; return b; };
  const td = (tr, v) => { const c = el("td"); if (typeof v === "string") c.textContent = v; else if (v) c.appendChild(v); tr.appendChild(c); return c; };
  const list = document.querySelector("#list tbody");
  all.filter(n => !n.category || n.id === "model" || n.id === "sys").forEach(n => {
    const tr = el("tr"); const c = td(tr, goBtn(n)); if (n.feature || n.mapStory) c.appendChild(el("span", "dm", " ◆"));
    td(tr, el("span", "dt dt-" + n.type, TY[n.type])); td(tr, n.parent && by[n.parent] ? by[n.parent].name : "—");
    td(tr, n.definition + (n.uncertain ? " (disputed)" : "")); td(tr, source(n.source)); td(tr, confLabel(n.confidence));
    list.appendChild(tr);
  });
  const vend = document.querySelector("#vend tbody");
  all.flatMap(n => n.vendorNames.map(v => [v, n])).sort((a, b) => a[0].localeCompare(b[0])).forEach(([v, n]) => { const tr = el("tr"); td(tr, v); td(tr, goBtn(n)); vend.appendChild(tr); });
  document.querySelectorAll("#list, #vend").forEach(t => t.addEventListener("click", e => {
    const b = e.target.closest("[data-go]"); if (b) { pick(b.dataset.go, true); tree.scrollIntoView({ behavior: "smooth" }); }
  }));
  // Mobile table labels
  document.querySelectorAll("table.stack").forEach(t => { const h = [...t.tHead.rows[0].cells].map(c => c.textContent); t.querySelectorAll("tbody tr").forEach(r => [...r.cells].forEach((c, i) => c.dataset.l = h[i])); });

  // Sources
  const src = document.getElementById("src");
  Object.values(META.sources).filter(s => s.url).forEach(s => { const d = el("div"); d.appendChild(Site.link(s.url, s.name)); src.appendChild(d); });
  src.appendChild(el("p", "meta", "The map’s feature names follow the Jisc NCAI feature comparison (3 Dec 2026). Jisc compares features and does not define this concept hierarchy, so the tree relies on ISO, the EU AI Act, NIST and the papers above."));

  const start = location.hash.slice(1);
  pick(by[start] ? start : "llm", !!by[start]);
  window.addEventListener("hashchange", () => { const h = location.hash.slice(1); if (by[h]) pick(h, true); });
})();
