// Renders the concept-by-vendor table from the shared data file.
// Reads window.VENDORS and each component's `byVendor` map (see data/agent-architecture.js).
// A missing vendor entry means "not researched yet" and is shown as such, never guessed.
(function () {
  const C = window.COMPONENTS, L = window.LAYERS, M = window.MAP_META;
  const V = window.VENDORS || [];
  const STATUS = { yes: "Has it", partial: "Partly", no: "Not offered", unknown: "Unclear" };

  document.getElementById("meta").textContent = "Content as of " + M.asOf +
    ". Each cell shows what the vendor calls the concept. Hover a cell for source quality and notes.";

  const hasData = V.length && Object.values(C).some(c => c.byVendor);
  if (!hasData) {
    document.getElementById("empty").hidden = false;
    document.querySelector(".wrap").hidden = true;
    return;
  }

  const picker = Terms.picker(false, () => relabel());
  document.getElementById("terms").appendChild(picker.el);
  function relabel() {
    const m = picker.mode();
    document.querySelectorAll("td.concept").forEach(h => {
      const lb = Terms.component(h.dataset.id, C[h.dataset.id], m);
      h.textContent = lb.title; const s = document.createElement("small"); s.textContent = lb.sub; h.appendChild(s);
    });
    document.querySelectorAll("tr.grp td").forEach(g => {
      const lb = Terms.layer(L.find(l => l.id === g.dataset.layer), m);
      g.textContent = lb.label + " · " + lb.sub;
    });
  }

  const t = document.getElementById("tbl");
  const head = t.createTHead().insertRow();
  const th0 = document.createElement("th"); th0.textContent = "Concept"; th0.className = "stick"; head.appendChild(th0);
  V.forEach(v => {
    const th = document.createElement("th");
    th.textContent = v.product || v.name;
    if (v.product && v.product !== v.name) { const s = document.createElement("small"); s.textContent = v.name; th.appendChild(s); }
    head.appendChild(th);
  });

  const body = t.createTBody();
  L.forEach(layer => {
    const comps = Object.entries(C).filter(([, c]) => c.layer === layer.id);
    if (!comps.length) return;
    const gr = body.insertRow(); gr.className = "grp";
    const gc = gr.insertCell(); gc.colSpan = V.length + 1; gc.dataset.layer = layer.id;
    comps.forEach(([id, c]) => {
      const r = body.insertRow();
      const h = r.insertCell(); h.className = "stick concept";
      h.dataset.id = id;
      V.forEach(v => {
        const cell = r.insertCell();
        const e = c.byVendor && c.byVendor[v.id];
        if (!e) { cell.className = "na"; cell.textContent = "–"; cell.title = "Not researched yet"; return; }
        cell.className = "st-" + (e.status || "unknown") + " cf-" + (e.confidence || "synthesis");
        const n = document.createElement("div"); n.className = "nm";
        n.textContent = e.name || (e.status === "yes" ? "Unnamed" : STATUS[e.status] || "?");
        cell.appendChild(n);
        const b = document.createElement("span"); b.className = "badge";
        b.textContent = e.confidence === "verified" ? "verified" : e.confidence === "reported" ? "reported" : "guess";
        cell.appendChild(b);
        cell.title = [STATUS[e.status] || "Unclear", "Source quality: " + (e.confidence || "synthesis"), e.note].filter(Boolean).join("\n");
      });
    });
  });

  relabel();

  const src = document.getElementById("sources");
  const sh = document.createElement("div"); sh.textContent = "Sources"; sh.style.fontWeight = "500"; src.appendChild(sh);
  M.sources.forEach(s => {
    const a = document.createElement("a"); a.href = s.url; a.target = "_blank"; a.rel = "noopener"; a.textContent = s.name;
    const d = document.createElement("div"); d.appendChild(a); src.appendChild(d);
  });
})();
