// BETA copy of ../vendor.js: region answer, evidence labels, main vs related products, guide.
// One vendor's page: products, features (with the vendor's names) and dated news. URL: vendor.html?v=<vendor id>
(function () {
  const V = window.VENDORS, F = window.FEATURES, G = window.FEATURE_GROUPS;
  const STATUS = { yes: "Has it", partial: "Partly", no: "Not offered", unknown: "Unclear" };
  const PLAN = { free: "Free", paid: "Paid", premium: "Premium", team: "Business", edu: "Education" };
  const TYPE = { assistant: "Assistant", coding: "Coding", agent: "Agent", browser: "Browser", media: "Media", api: "Developer API", enterprise: "Enterprise" };
  Site.nav("vendor.html");
  const id = new URLSearchParams(location.search).get("v") || V[0].id;
  const v = Site.vendor(id) || V[0];
  document.title = "AI Landscape: " + v.name;
  const mine = (window.OFFERINGS || []).filter(o => o.vendor === v.id);
  const has = new Set(mine.filter(o => o.status === "yes" || o.status === "partial").map(o => o.feature));
  document.getElementById("vlead").textContent = v.name + "'s main assistant is " + v.product + ". This page lists its products and " +
    has.size + " of the " + Object.keys(F).length + " features tracked here that it offers fully or partly, with " + v.name + "'s own names.";

  const grid = document.getElementById("vgrid");
  V.forEach(x => { const a = document.createElement("a"); a.href = "vendor.html?v=" + x.id; a.textContent = x.name; if (x.id === v.id) a.className = "on"; grid.appendChild(a); });
  document.getElementById("vname").textContent = v.name;
  document.getElementById("vmeta").textContent = [v.formerNames ? "Formerly " + v.formerNames.join(", ") : null, v.note].filter(Boolean).join(" · ");

  const pc = document.getElementById("products");
  (window.PRODUCTS || []).filter(p => p.vendor === v.id).forEach(p => {
    const main = Beta.mainProduct(v.id), isMain = main && main.id === p.id;
    const c = document.createElement("div"); c.className = "card" + (p.status === "retired" ? " stale" : "") + (isMain ? " mainprod" : "");
    const t = document.createElement("div"); t.className = "t"; t.textContent = (isMain ? "Main assistant · " : "Related · ") + (TYPE[p.type] || p.type) + (p.status && p.status !== "active" ? " · " + p.status : ""); c.appendChild(t);
    const h = document.createElement("h3"); h.textContent = p.name; c.appendChild(h);
    const lines = [p.formerNames && p.formerNames.length ? "Formerly " + p.formerNames.join(", ") : null, p.note].filter(Boolean);
    lines.forEach(l => { const d = document.createElement("div"); d.style.fontSize = "12px"; d.style.color = "var(--text2)"; d.textContent = l; c.appendChild(d); });
    if (p.url) { const d = document.createElement("div"); d.style.marginTop = "4px"; d.style.fontSize = "12px"; d.appendChild(Site.link(p.url, "Vendor page")); c.appendChild(d); }
    pc.appendChild(c);
  });

  const picker = Terms.picker(false, () => features());
  document.getElementById("terms").appendChild(picker.el);
  function features() {
    const m = picker.mode(), t = document.getElementById("feat"); t.innerHTML = "";
    const hr = t.createTHead().insertRow();
    ["Feature", v.name + " calls it", "Product", "Lowest plan", "Where (Denmark first)", "Evidence"].forEach((x, i) => { const th = document.createElement("th"); th.textContent = x; if (!i) th.className = "stick"; hr.appendChild(th); });
    const b = t.createTBody();
    G.forEach(g => {
      const ids = Object.keys(F).filter(f => F[f].group === g.id); if (!ids.length) return;
      const gr = b.insertRow(); gr.className = "grp"; const gc = gr.insertCell(); gc.colSpan = 6; gc.textContent = Terms.group(g, m);
      ids.forEach(fid => {
        const lb = Terms.feature(fid, m), list = Site.offerings(fid, v.id);
        (list.length ? list : [null]).forEach(o => {
          const r = b.insertRow();
          const h = r.insertCell(); h.className = "stick concept"; const fa = document.createElement("a"); fa.href = "matrix.html?f=" + fid + "&p=" + v.id + "&rel=1"; fa.textContent = lb.title; h.appendChild(fa); h.title = lb.text || "";
          const n = r.insertCell();
          if (!o) { n.className = "na"; n.textContent = "–"; n.colSpan = 5; return; }
          n.className = "st-" + o.status + " cf-" + o.confidence + (Site.isStale(o.asOf) ? " stale" : "");
          n.className = ""; n.appendChild(Beta.STATUS[o.status] ? (()=>{const x=document.createElement("span"); x.className="stx st-"+o.status; x.textContent=Beta.STATUS[o.status].i+" "+Beta.STATUS[o.status].t; return x;})() : document.createTextNode(""));
          if (o.name && o.status !== "no") n.appendChild(document.createTextNode(" " + o.name));
          if (o.note) n.title = o.note;
          const pr = Site.product(o.product), mp = Beta.mainProduct(v.id); r.insertCell().textContent = (pr ? pr.name : "") + (mp && pr && mp.id !== pr.id ? " (related)" : "");
          r.insertCell().textContent = o.status === "no" ? "" : (Beta.PLAN[o.minPlan] || "Not checked");
          r.insertCell().textContent = Beta.where(o).t;
          const s = r.insertCell();
          const ev = (Beta.EVIDENCE[o.confidence] || Beta.EVIDENCE.synthesis).t;
          if (o.source) s.appendChild(Site.link(o.source, ev + " (source)")); else s.textContent = ev;
          const d = document.createElement("small"); d.textContent = "checked " + o.asOf; s.appendChild(d);
        });
      });
    });
  }
  features();
  Beta.guide("vendors", [
    { text: "Each vendor has one main assistant (marked) and related products such as APIs, coding tools or agents. A feature in a related product does not mean the main assistant has it." },
    { text: "In the table, the Product column says which product each answer belongs to. Click a feature name to compare it with other vendors." , action: { label: "Open one in Compare", run: () => { const a = document.querySelector("#feat td a, #feat .concept a"); if (a) location.href = a.href; } } }
  ]);

  const news = document.getElementById("news");
  const items = (window.CHANGES || []).filter(c => c.vendor === v.id);
  if (!items.length) { news.textContent = "No dated news yet."; news.style.padding = "10px 12px"; }
  items.forEach(c => {
    const it = document.createElement("div"); it.className = "it";
    const d = document.createElement("div"); d.className = "d"; d.textContent = c.date; it.appendChild(d);
    const t = document.createElement("div"); t.textContent = c.text + " ";
    if (c.source) t.appendChild(Site.link(c.source, "source"));
    it.appendChild(t); news.appendChild(it);
  });
})();
