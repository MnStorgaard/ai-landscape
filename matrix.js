// Features x vendors table, built from data/catalog.js (FEATURE_GROUPS, FEATURES, OFFERINGS).
// A vendor with no offering for a feature shows "–" (not researched), never a guess.
(function () {
  const F = window.FEATURES, G = window.FEATURE_GROUPS, V = window.VENDORS;
  const STATUS = { yes: "Has it", partial: "Partly", no: "Not offered", unknown: "Unclear" };
  const RANK = { yes: 3, partial: 2, unknown: 1, no: 0 };
  const PLAN = { free: "Free", paid: "Paid", premium: "Premium", team: "Business", edu: "Education" };
  Site.nav("matrix.html");
  document.getElementById("meta").textContent = "Last updated " + Site.lastUpdate() +
    ". Each cell shows the vendor's own name for the feature. Click a name to open its source; hover for plan, EU and notes.";
  document.getElementById("disc").textContent = Site.DISCLAIMER;

  const picker = Terms.picker(false, () => render());
  document.getElementById("terms").appendChild(picker.el);
  const grpSel = document.getElementById("grp"), eu = document.getElementById("eu");
  G.forEach(g => { const o = document.createElement("option"); o.value = g.id; o.textContent = g.technical; grpSel.appendChild(o); });
  grpSel.onchange = render; eu.onchange = render;

  function cell(td, list) {
    if (!list.length) { td.className = "na"; td.textContent = "–"; td.title = "Not researched yet"; return; }
    const best = list.slice().sort((a, b) => RANK[b.status] - RANK[a.status])[0];
    const shown = list.filter(o => o.status !== "no");
    const names = (shown.length ? shown : [best]).map(o => o.name || (o.status === "yes" ? "Unnamed" : STATUS[o.status]));
    td.className = "st-" + best.status + " cf-" + best.confidence + (Site.isStale(best.asOf) ? " stale" : "");
    const notEu = list.some(o => o.eu === "no" || o.eu === "delayed") && !list.some(o => o.eu === "yes");
    if (eu.checked && notEu) td.classList.add("stale");
    const wrap = best.source ? Site.link(best.source, "") : document.createElement("span");
    if (best.source) wrap.className = "src";
    const n = document.createElement("div"); n.className = "nm"; n.textContent = names.join("; "); wrap.appendChild(n);
    td.appendChild(wrap);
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
        const h = r.insertCell(); h.className = "stick concept"; h.textContent = lb.title; h.title = lb.text || "";
        const s = document.createElement("small"); s.textContent = lb.sub; h.appendChild(s);
        V.forEach(v => cell(r.insertCell(), Site.offerings(id, v.id)));
      });
    });
  }
  render();
  Site.sources(document.getElementById("sources"), (window.CATALOG_META || {}).sources);
})();
