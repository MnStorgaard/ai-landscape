// Rules page: renders data/rules.js. Timeline states are computed from today's date, so the page ages without edits.
// Deep links: rules.html#<step id> or #law-<law id>.
(function () {
  Site.nav("rules.html");
  const el = Site.el, META = window.RULES_META || { sources: {} }, S = META.sources;
  const dict = {}; (window.DICTIONARY || []).forEach(t => dict[t.id] = t);
  const LAWS = window.RULES_LAWS || [], lawName = { aiact: "AI Act" }; LAWS.forEach(l => lawName[l.id] = l.name);
  const confLabel = c => c === "synthesis" ? "own analysis" : c;
  const ymd = d => { const [y, m, dd] = d.split("-").map(Number); return new Date(y, m - 1, dd); };
  const fmt = d => ymd(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  const today = new Date(); today.setHours(0, 0, 0, 0);

  // Source link with its type label (official / interpretation)
  function src(key) {
    const s = S[key], span = el("span", "rsrc");
    if (!s) { span.textContent = key; return span; }
    span.appendChild(el("span", "rtype rtype-" + s.type, s.type));
    span.appendChild(s.url ? Site.link(s.url, s.name) : document.createTextNode(s.name));
    return span;
  }
  function facts(item) {
    const p = el("div", "rfacts");
    p.appendChild(el("span", "conf " + item.confidence, confLabel(item.confidence)));
    p.appendChild(document.createTextNode(" checked " + item.asOf));
    return p;
  }
  function sourceBlock(item) {
    const d = el("div", "rsources");
    [item.source].concat(item.more || []).forEach(k => d.appendChild(src(k)));
    d.appendChild(facts(item));
    return d;
  }

  // Timeline with filter
  const M = (window.RULES_MILESTONES || []).slice().sort((a, b) => a.date.localeCompare(b.date));
  const filters = [["all", "All"], ["aiact", "AI Act"], ["other", "Other laws"]];
  let filter = "all";
  const fbar = document.getElementById("tl-filter");
  filters.forEach(([k, label]) => { const b = el("button", k === filter ? "on" : "", label); b.onclick = () => { filter = k; fbar.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); drawTl(); }; fbar.appendChild(b); });
  function drawTl() {
    const ol = document.getElementById("tl"); ol.innerHTML = "";
    const list = M.filter(m => filter === "all" || (filter === "aiact" ? m.law === "aiact" : m.law !== "aiact"));
    let first = null;
    list.forEach(m => {
      const days = Math.round((today - ymd(m.date)) / 864e5);
      const state = days >= 0 && days < 60 ? "now" : days >= 0 ? "past" : "";
      if (!first && days < 0) first = m;
      const li = el("li", state);
      const t = el("time", "", fmt(m.date)); t.dateTime = m.date; li.appendChild(t);
      li.appendChild(el("span", "rdot " + state));
      li.appendChild(el("span", "rlaw", lawName[m.law] || m.law));
      li.appendChild(el("b", "", m.title));
      li.appendChild(el("span", "rtxt", m.text));
      if (m.moved) li.appendChild(el("span", "rmoved", "Moved from " + fmt(m.moved)));
      const s = el("span", "rtsrc"); s.appendChild(src(m.source)); s.appendChild(el("span", "conf " + m.confidence, confLabel(m.confidence))); li.appendChild(s);
      ol.appendChild(li);
    });
    const next = document.getElementById("tl-next");
    if (first) { const n = Math.round((ymd(first.date) - today) / 864e5); next.textContent = "Next: " + first.title + " (" + (lawName[first.law] || first.law) + "), " + fmt(first.date) + ", in " + n + " days."; }
    else next.textContent = "";
    const box = ol.parentElement, cur = ol.querySelector("li:not(.past)");
    if (cur) box.scrollLeft = Math.max(0, cur.offsetLeft);
  }
  drawTl();

  // AI Act steps (unfold)
  const steps = document.getElementById("steps");
  (window.RULES_STEPS || []).forEach((st, i) => {
    const d = el("details", "rstep"); d.id = st.id;
    const sm = el("summary"); sm.appendChild(el("span", "rnum", String(i + 1))); sm.appendChild(el("span", "", st.q)); d.appendChild(sm);
    const body = el("div", "rbody");
    body.appendChild(el("p", "rplain", st.plain));
    const ul = el("ul", "rpoints");
    st.points.forEach(p => {
      const li = el("li"); const h = el("div", "rpt"); h.appendChild(el("b", "", p.t)); if (p.art) h.appendChild(el("span", "rart", p.art)); li.appendChild(h);
      li.appendChild(el("div", "", p.d));
      if (p.source && p.source !== st.source) { const s = el("div", "rsources"); s.appendChild(src(p.source)); li.appendChild(s); }
      ul.appendChild(li);
    });
    body.appendChild(ul);
    const terms = (st.dict || []).filter(id => dict[id]);
    if (terms.length) {
      const p = el("p", "rdict"); p.appendChild(document.createTextNode("Definitions in the Dictionary: "));
      terms.forEach((id, j) => { if (j) p.appendChild(document.createTextNode(" · ")); const a = el("a", "", dict[id].name); a.href = "dictionary.html#" + id; p.appendChild(a); });
      body.appendChild(p);
    }
    body.appendChild(sourceBlock(st));
    d.appendChild(body); steps.appendChild(d);
  });

  // Law cards
  const kindLabel = { law: "law", standard: "standard", proposal: "proposal", withdrawn: "withdrawn" };
  const lawlist = document.getElementById("lawlist");
  LAWS.forEach(l => {
    const c = el("div", "rcard k-" + l.kind); c.id = "law-" + l.id;
    const h = el("div", "rch"); h.appendChild(el("h3", "", l.name)); h.appendChild(el("span", "rkind", kindLabel[l.kind] || l.kind)); c.appendChild(h);
    c.appendChild(el("p", "", l.what));
    const w = el("p"); w.appendChild(el("b", "", "Why it matters for AI: ")); w.appendChild(document.createTextNode(l.ai)); c.appendChild(w);
    if (l.concepts.length) { const k = el("div", "rconcepts"); l.concepts.forEach(x => k.appendChild(el("span", "", x))); c.appendChild(k); }
    const s = el("p"); s.appendChild(el("b", "", "Status: ")); s.appendChild(document.createTextNode(l.status)); c.appendChild(s);
    if (l.dk) { const dk = el("p"); dk.appendChild(el("b", "", "Denmark: ")); dk.appendChild(document.createTextNode(l.dk)); c.appendChild(dk); }
    c.appendChild(sourceBlock(l));
    lawlist.appendChild(c);
  });

  // Example
  const EX = window.RULES_EXAMPLE;
  if (EX) {
    document.getElementById("ex-intro").textContent = EX.intro;
    const tb = document.querySelector("#ex tbody");
    EX.rows.forEach(r => { const tr = el("tr"); const a = el("td"); a.appendChild(el("b", "", r.law)); tr.appendChild(a); tr.appendChild(el("td", "", r.applies)); tb.appendChild(tr); });
  }

  // Moving parts
  const wl = document.getElementById("watchlist");
  (window.RULES_WATCH || []).forEach(x => { const c = el("div", "rcard k-proposal"); c.appendChild(el("h3", "", x.title)); c.appendChild(el("p", "", x.text)); c.appendChild(sourceBlock(x)); wl.appendChild(c); });

  // Mobile table labels
  document.querySelectorAll("table.stack").forEach(t => { const h = [...t.tHead.rows[0].cells].map(c => c.textContent); t.querySelectorAll("tbody tr").forEach(r => [...r.cells].forEach((c, i) => c.dataset.l = h[i])); });

  // Sources, grouped by type
  const box = document.getElementById("src");
  [["official", "Official sources"], ["interpretation", "Interpretations"]].forEach(([t, label]) => {
    const list = Object.values(S).filter(s => s.type === t && s.url); if (!list.length) return;
    box.appendChild(el("h3", "rsrc-h", label));
    list.forEach(s => { const d = el("div"); d.appendChild(Site.link(s.url, s.name)); box.appendChild(d); });
  });

  // Deep links open the matching step or card
  function go() {
    const h = location.hash.slice(1); if (!h) return;
    const t = document.getElementById(h); if (!t) return;
    if (t.tagName === "DETAILS") t.open = true;
    t.scrollIntoView({ block: "start" });
  }
  go(); window.addEventListener("hashchange", go);
})();
