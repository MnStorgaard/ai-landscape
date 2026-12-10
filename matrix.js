// Features x vendors table, built from data/catalog.js (FEATURE_GROUPS, FEATURES, OFFERINGS).
// A vendor with no offering for a feature shows "–" (not researched), never a guess.
(function () {
  const F = window.FEATURES, G = window.FEATURE_GROUPS, V = window.VENDORS;
  const STATUS = { yes: "Has it", partial: "Partly", no: "Not offered", unknown: "Unclear" };
  const RANK = { yes: 3, partial: 2, unknown: 1, no: 0 };
  const PLAN = { free: "Free", paid: "Paid", premium: "Premium", team: "Business", edu: "Education" };
  Site.nav("matrix.html");
  // ?f=<feature id> opens the table on that feature's group and highlights its row.
  const focus = new URLSearchParams(location.search).get("f");
  const C = window.COMPONENTS || {};
  const mapId = fid => { const f = F[fid]; return f && (f.mapComponent || fid); };

  const picker = Terms.picker(false, () => render());
  document.getElementById("terms").appendChild(picker.el);
  const grpSel = document.getElementById("grp"), eu = document.getElementById("eu");
  G.forEach(g => { const o = document.createElement("option"); o.value = g.id; o.textContent = g.technical; grpSel.appendChild(o); });
  if (focus && F[focus]) grpSel.value = F[focus].group;
  grpSel.onchange = render; eu.onchange = render;

  // Cell details in a small card: works on touch screens too, unlike hover.
  let box = null;
  function detail(list) {
    if (box) box.remove();
    box = Site.el("div", "panel detail");
    const x = Site.el("button", "x", "×"); x.style.cssText = "float:right;border:0;font-size:18px;padding:0 6px"; x.onclick = () => { box.remove(); box = null; };
    box.appendChild(x);
    list.forEach((o, i) => {
      const pr = Site.product(o.product), v = Site.vendor(o.vendor);
      const h = Site.el("h3", "", (pr ? pr.name : v.product) + ": " + (o.name || STATUS[o.status]));
      if (i) h.style.marginTop = "10px"; box.appendChild(h);
      const lines = [STATUS[o.status], o.status !== "no" && o.minPlan ? "Lowest plan: " + PLAN[o.minPlan] : null,
        "EU: " + ({ yes: "available", no: "not available", delayed: "later" }[o.eu] || "not checked"),
        (o.confidence === "synthesis" ? "Own analysis" : o.confidence[0].toUpperCase() + o.confidence.slice(1)) + ", checked " + o.asOf, o.note].filter(Boolean);
      box.appendChild(Site.el("div", "", lines.join("\n")));
      if (o.source) { const d = Site.el("div"); d.appendChild(Site.link(o.source, "Open source")); box.appendChild(d); }
    });
    document.body.appendChild(box);
  }
  document.addEventListener("keydown", e => { if (e.key === "Escape" && box) { box.remove(); box = null; } });

  function cell(td, list) {
    if (!list.length) { td.className = "na"; td.textContent = "–"; td.title = "Not researched yet"; return; }
    const best = list.slice().sort((a, b) => RANK[b.status] - RANK[a.status])[0];
    const shown = list.filter(o => o.status !== "no");
    const names = (shown.length ? shown : [best]).map(o => o.name || (o.status === "yes" ? "Unnamed" : STATUS[o.status]));
    td.className = "st-" + best.status + " cf-" + best.confidence + (Site.isStale(best.asOf) ? " stale" : "");
    const notEu = list.some(o => o.eu === "no" || o.eu === "delayed") && !list.some(o => o.eu === "yes");
    if (eu.checked && notEu) td.classList.add("stale");
    const n = document.createElement("div"); n.className = "nm"; n.textContent = names.join("; "); td.appendChild(n);
    td.classList.add("pick"); td.onclick = () => detail(list);
    const b = document.createElement("span"); b.className = "badge";
    b.textContent = best.confidence === "synthesis" ? "guess" : best.confidence; td.appendChild(b);
    if (best.minPlan && best.status !== "no") { const p = document.createElement("span"); p.className = "plan"; p.textContent = PLAN[best.minPlan]; td.appendChild(p); }
    if (notEu) { const f = document.createElement("span"); f.className = "flag"; f.textContent = list.some(o => o.eu === "delayed") ? "EU later" : "not EU"; td.appendChild(f); }
    td.title = list.map(o => {
      const pr = Site.product(o.product);
      return [(pr ? pr.name + ": " : "") + (o.name || STATUS[o.status]), STATUS[o.status],
        o.minPlan ? "Lowest plan: " + PLAN[o.minPlan] : null,
        o.eu ? "EU: " + o.eu : "EU: not checked",
        "Source: " + o.confidence + ", checked " + o.asOf, o.note].filter(Boolean).join("\n");
    }).join("\n\n");
  }

  function render() {
    const m = picker.mode(), t = document.getElementById("tbl"); t.innerHTML = "";
    if (box) { box.remove(); box = null; }
    const head = t.createTHead().insertRow();
    const th0 = document.createElement("th"); th0.textContent = "Feature"; th0.className = "stick"; head.appendChild(th0);
    V.forEach(v => {
      const th = document.createElement("th"); const a = document.createElement("a");
      a.href = "vendor.html?v=" + v.id; a.textContent = v.product; a.style.color = "inherit"; th.appendChild(a);
      const s = document.createElement("small"); s.textContent = v.name; th.appendChild(s); head.appendChild(th);
    });
    const body = t.createTBody();
    G.filter(g => !grpSel.value || g.id === grpSel.value).forEach(g => {
      const ids = Object.keys(F).filter(id => F[id].group === g.id);
      if (!ids.length) return;
      const gr = body.insertRow(); gr.className = "grp";
      const gc = gr.insertCell(); gc.colSpan = V.length + 1; gc.textContent = Terms.group(g, m);
      ids.forEach(id => {
        const r = body.insertRow(), lb = Terms.feature(id, m);
        const h = r.insertCell(); h.className = "stick concept"; h.title = lb.text || "";
        if (C[mapId(id)]) { const a = Site.el("a", "", lb.title); a.href = "index.html#" + mapId(id); h.appendChild(a); }
        else h.textContent = lb.title;
        const s = document.createElement("small"); s.textContent = lb.sub; h.appendChild(s);
        if (id === focus) { r.className = "focus"; setTimeout(() => r.scrollIntoView({ block: "center" }), 0); }
        V.forEach(v => cell(r.insertCell(), Site.offerings(id, v.id)));
      });
    });
  }
  render();
  Site.sources(document.getElementById("sources"), (window.CATALOG_META || {}).sources);
})();
