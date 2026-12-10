// Renders the map from the data files. No build step, no server needed.
(function () {
  const C = window.COMPONENTS, L = window.LAYERS, M = window.MAP_META, V = window.VENDORS;
  const map = document.getElementById("map");
  let cur = null, mode = "exec";
  const picker = Terms.picker(true, () => { applyTerms(); if (cur) show(cur); });
  let terms = picker.mode();
  document.getElementById("terms").appendChild(picker.el);
  const label = id => Terms.component(id, C[id], terms);

  document.getElementById("title").textContent = M.title;
  document.getElementById("meta").textContent = "Content as of " + M.asOf + ". Click a block; switch between executive and technical detail.";

  L.forEach(layer => {
    const lay = document.createElement("div"); lay.className = "lay";
    const lab = document.createElement("div"); lab.className = "lab";
    lab.dataset.layer = layer.id;
    const row = document.createElement("div"); row.className = "row";
    Object.entries(C).filter(([, c]) => c.layer === layer.id).forEach(([id, c]) => {
      const ch = document.createElement("div");
      ch.className = "ch" + (c.kind === "base" ? "" : " " + c.kind);
      ch.dataset.id = id;
      ch.onclick = () => (cur === id ? clear() : show(id));
      row.appendChild(ch);
    });
    lay.appendChild(lab); lay.appendChild(row); map.appendChild(lay);
  });
  applyTerms();

  // Writes block and row labels in the chosen terminology.
  function applyTerms() {
    terms = picker.mode();
    document.querySelectorAll(".lab").forEach(lab => {
      const t = Terms.layer(L.find(l => l.id === lab.dataset.layer), terms);
      lab.textContent = t.label; lab.appendChild(document.createElement("br"));
      lab.appendChild(document.createTextNode(t.sub));
    });
    document.querySelectorAll(".ch").forEach(ch => {
      const t = label(ch.dataset.id);
      ch.textContent = t.title;
      const s = document.createElement("small"); s.textContent = t.sub; ch.appendChild(s);
      ch.classList.toggle("fb", !!t.fallback);
      ch.classList.toggle("missing", !!t.missing);
    });
  }

  // Second click on the selected block: back to the start state.
  const startTitle = document.getElementById("dt").textContent, startBody = document.getElementById("db").textContent;
  function clear() {
    cur = null; map.classList.remove("dim");
    document.querySelectorAll(".ch").forEach(c => c.classList.remove("sel", "rel"));
    document.getElementById("dt").textContent = startTitle;
    const dc = document.getElementById("dc"); dc.className = ""; dc.textContent = "";
    document.getElementById("db").textContent = startBody;
    document.getElementById("dv").textContent = ""; document.getElementById("dl").innerHTML = "";
  }

  function show(id) {
    cur = id; const d = C[id];
    document.querySelectorAll(".ch").forEach(c => {
      c.classList.toggle("sel", c.dataset.id === id);
      c.classList.toggle("rel", d.links.includes(c.dataset.id));
    });
    map.classList.add("dim");
    document.getElementById("dt").textContent = label(id).title;
    const dc = document.getElementById("dc");
    dc.className = "conf " + d.confidence; dc.textContent = d.confidence + " · " + d.asOf;
    document.getElementById("db").textContent = mode === "exec" ? d.exec : d.tech;
    document.getElementById("dv").textContent = "Vendor names: " + vendorText(d);
    const dl = document.getElementById("dl"); dl.innerHTML = "";
    const h = document.createElement("div"); h.textContent = "Connects to:"; h.style.marginBottom = "6px"; dl.appendChild(h);
    d.links.forEach(r => {
      const p = document.createElement("span"); p.className = "pill";
      p.textContent = label(r).title; p.onclick = () => show(r); dl.appendChild(p);
    });
  }

  // Builds the vendor line from byVendor; falls back to the free-text field.
  function vendorText(d) {
    if (!d.byVendor || !V) return d.vendors;
    const parts = V.filter(v => d.byVendor[v.id]).map(v => {
      const e = d.byVendor[v.id];
      let t = v.product + ": " + (e.status === "no" ? "not offered" : (e.name || e.note || "unnamed"));
      if (e.status === "partial") t += " (partial)";
      if (e.confidence !== d.confidence) t += " [" + e.confidence + "]";
      return t;
    });
    return parts.length ? parts.join(" · ") : d.vendors;
  }

  const bx = document.getElementById("bx"), bt = document.getElementById("bt");
  bx.onclick = () => { mode = "exec"; bx.classList.add("on"); bt.classList.remove("on"); if (cur) show(cur); };
  bt.onclick = () => { mode = "tech"; bt.classList.add("on"); bx.classList.remove("on"); if (cur) show(cur); };

  const src = document.getElementById("sources");
  const h = document.createElement("div"); h.textContent = "Sources"; h.style.fontWeight = "500"; src.appendChild(h);
  M.sources.forEach(s => {
    const a = document.createElement("a"); a.href = s.url; a.target = "_blank"; a.rel = "noopener"; a.textContent = s.name;
    const div = document.createElement("div"); div.appendChild(a); src.appendChild(div);
  });
})();
