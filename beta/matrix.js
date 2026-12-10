// BETA Compare: a task-first quick compare (default) and the full features x vendors grid.
// URL: ?f=<feature>&p=<vendor,vendor>&view=grid&rel=1  (shareable; the map links here with ?f=).
// Each answer belongs to one product offering; badges are never merged across products.
(function () {
  const F = window.FEATURES, G = window.FEATURE_GROUPS, V = window.VENDORS, B = window.Beta, el = Site.el;
  const C = window.COMPONENTS || {};
  const mapId = fid => { const f = F[fid]; return f && (f.mapComponent || fid); };
  Site.nav("matrix.html");
  const qs = new URLSearchParams(location.search);
  const state = {
    f: F[qs.get("f")] ? qs.get("f") : null,
    p: (qs.get("p") || "openai,anthropic").split(",").filter(id => Site.vendor(id)).slice(0, 3),
    view: qs.get("view") === "grid" ? "grid" : "quick",
    rel: qs.get("rel") === "1"
  };
  const $ = id => document.getElementById(id);
  const picker = Terms.picker(false, () => render());
  $("terms").appendChild(picker.el);
  $("rel").checked = state.rel;
  $("rel").onchange = () => { state.rel = $("rel").checked; render(); };
  $("v-quick").onclick = () => { state.view = "quick"; render(); };
  $("v-grid").onclick = () => { state.view = "grid"; render(); };
  G.forEach(g => { const o = el("option", "", g.technical); o.value = g.id; $("grp").appendChild(o); });
  if (state.f) $("grp").value = F[state.f].group;
  $("grp").onchange = render;
  $("q").oninput = hits;

  function syncUrl() {
    const p = new URLSearchParams();
    if (state.f) p.set("f", state.f);
    if (state.view === "quick") p.set("p", state.p.join(",")); else p.set("view", "grid");
    if (state.rel) p.set("rel", "1");
    try { history.replaceState(null, "", "?" + p.toString()); } catch (e) {}
  }

  // ---------- shared pieces ----------
  const status = o => B.STATUS[o ? o.status : "none"] || B.STATUS.unknown;
  const firstSentence = t => !t ? "" : t.length <= 170 ? t : t.slice(0, t.lastIndexOf(" ", 165)) + "… (more in details)";
  function statusTag(o, cls) {
    const s = status(o), t = el("span", "stx st-" + (o ? o.status : "none") + (cls ? " " + cls : ""));
    t.appendChild(el("span", "ic", s.i)); t.appendChild(document.createTextNode(" " + s.t)); return t;
  }
  // Full detail for a list of offerings (one section per product) in a modal.
  function openDetail(fid, vid, list) {
    const v = Site.vendor(vid), lb = Terms.feature(fid);
    B.dialog(v.product + ": " + lb.title, d => {
      const t = Terms.feature(fid, "technical"), p = Terms.feature(fid, "layman");
      d.appendChild(el("p", "meta", "Plain: " + p.title + " · Technical: " + t.title));
      if (!list.length) d.appendChild(el("p", "", "Not researched yet for " + v.product + ". This is not the same as 'not offered'."));
      list.forEach(o => {
        const s = el("section", "dsec");
        s.appendChild(el("h3", "", B.productName(o) + (o.name ? ": " + o.name : "")));
        s.appendChild(statusTag(o));
        const kv = el("dl", "dkv");
        const row = (k, val) => { if (!val) return; kv.appendChild(el("dt", "", k)); kv.appendChild(el("dd", "", val)); };
        row("Vendor's name", o.name || (o.status === "yes" || o.status === "partial" ? "No distinct name" : null));
        row("Lowest plan", o.status !== "no" && o.minPlan ? B.PLAN[o.minPlan] : o.status !== "no" ? "Not checked" : null);
        row("Where", B.where(o).t);
        row("Markets", o.markets);
        row("Caveat", o.note);
        s.appendChild(kv);
        s.appendChild(B.evidence(o, fid));
        d.appendChild(s);
      });
    });
  }

  // ---------- quick compare ----------
  const words = s => (s || "").toLowerCase().split(/[^a-z0-9+]+/).filter(w => w.length > 1);
  function score(fid, ws) {
    const f = F[fid], hay = [f.technical.join(" "), f.plain.join(" "), f.definition, f.plainDefinition,
      (window.OFFERINGS || []).filter(o => o.feature === fid && o.name).map(o => o.name).join(" ")].join(" ").toLowerCase();
    return ws.reduce((n, w) => n + (hay.includes(w) ? (f.plain.join(" ").toLowerCase().includes(w) || f.technical.join(" ").toLowerCase().includes(w) ? 3 : 1) : 0), 0);
  }
  function hits() {
    const box = $("hits"); box.innerHTML = "";
    const ws = words($("q").value);
    let ids = Object.keys(F);
    if (ws.length) ids = ids.map(id => [id, score(id, ws)]).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]).map(x => x[0]).slice(0, 8);
    else ids = ["sched", "res", "img", "video", "brow", "mem"].filter(id => F[id]);
    if (state.f && !ids.includes(state.f)) ids.unshift(state.f);
    if (!ws.length) box.appendChild(el("div", "meta", "Popular:"));
    if (ws.length && !ids.length) box.appendChild(el("div", "meta", "No match. Try other words, or browse the full grid."));
    ids.forEach(id => {
      const lb = Terms.feature(id), b = el("button", "hit" + (id === state.f ? " on" : ""));
      b.type = "button"; b.setAttribute("role", "listitem"); b.setAttribute("aria-pressed", String(id === state.f));
      b.appendChild(el("b", "", lb.title)); b.appendChild(el("small", "", lb.sub));
      b.onclick = () => { state.f = id; render(); $("qtitle").focus(); };
      box.appendChild(b);
    });
  }
  function chips() {
    const box = $("chips"); box.innerHTML = "";
    V.forEach(v => {
      const l = el("label", "chip"), c = el("input"); c.type = "checkbox"; c.checked = state.p.includes(v.id);
      c.disabled = !c.checked && state.p.length >= 3;
      c.onchange = () => { state.p = c.checked ? state.p.concat(v.id) : state.p.filter(x => x !== v.id); render(); document.querySelectorAll("#chips input")[V.indexOf(v)].focus(); };
      l.appendChild(c); l.appendChild(document.createTextNode(" " + v.product)); box.appendChild(l);
    });
  }
  function quick() {
    hits(); chips();
    const res = $("results"); res.innerHTML = "";
    const title = $("qtitle"); title.tabIndex = -1;
    if (!state.f) { title.textContent = "Pick a capability above"; $("qdef").textContent = "Or open the full comparison grid to see everything at once."; return; }
    const lb = Terms.feature(state.f);
    title.textContent = lb.title; $("qdef").textContent = lb.text || "";
    const mid = mapId(state.f);
    if (C[mid]) { const a = el("a", "", "See it on the map →"); a.href = "map.html#" + mid; $("qdef").appendChild(document.createTextNode(" ")); $("qdef").appendChild(a); }
    if (!state.p.length) { res.appendChild(el("p", "meta", "Choose at least one product in step 2.")); return; }
    state.p.forEach(vid => {
      const v = Site.vendor(vid), list = B.offerings(state.f, vid, state.rel);
      const card = el("article", "res");
      card.appendChild(el("h3", "", v.product)); card.appendChild(el("div", "meta", v.name));
      if (!list.length) {
        card.appendChild(statusTag(null, "big"));
        card.appendChild(el("p", "meta", state.rel ? "No product researched for this capability." : "Main assistant not researched for this. Try 'Show related products'."));
      }
      list.forEach((o, i) => {
        const blk = el("div", "ans" + (i ? " more" : ""));
        if (state.rel || i) blk.appendChild(el("div", "prod", B.productName(o)));
        blk.appendChild(statusTag(o, "big"));
        if (o.name) blk.appendChild(el("div", "", "Called: " + o.name));
        if (o.status !== "no") {
          blk.appendChild(el("div", "", "Plan: " + (o.minPlan ? B.PLAN[o.minPlan] : "not checked")));
          const w = B.where(o); blk.appendChild(el("div", "where w-" + w.code, w.t));
        }
        if (o.note) blk.appendChild(el("div", "limit", firstSentence(o.note)));
        const ev = B.EVIDENCE[o.confidence] || B.EVIDENCE.synthesis;
        blk.appendChild(el("div", "meta", ev.t + " · checked " + o.asOf));
        card.appendChild(blk);
      });
      const btn = el("button", "", "Evidence and details"); btn.type = "button";
      btn.setAttribute("aria-haspopup", "dialog");
      btn.onclick = () => openDetail(state.f, vid, list); card.appendChild(btn);
      res.appendChild(card);
    });
    const p = el("p", "meta"), a = el("button", "linkbtn", "Show all 12 vendors in the full grid");
    a.type = "button"; a.onclick = () => { state.view = "grid"; render(); }; p.appendChild(a); res.appendChild(p);
  }

  // ---------- full grid ----------
  function legend() {
    const l = $("legend"); l.innerHTML = "";
    ["yes", "partial", "no", "unknown", "none"].forEach(k => { const s = el("span"); s.appendChild(statusTag(k === "none" ? null : { status: k })); l.appendChild(s); });
    l.appendChild(el("span", "", "Evidence: Vendor documentation · Independent report · Inference"));
    l.appendChild(el("span", "", "Cells show the main assistant" + (state.rel ? " plus related products, each on its own line." : ". Tick 'Show related products' for the rest.")));
  }
  function cell(td, fid, v) {
    const list = B.offerings(fid, v.id, state.rel);
    if (!list.length) { td.className = "na"; td.appendChild(statusTag(null)); return; }
    const b = el("button", "cellbtn"); b.type = "button"; b.setAttribute("aria-haspopup", "dialog");
    list.forEach(o => {
      const line = el("span", "cl");
      line.appendChild(statusTag(o));
      if (state.rel && list.length > 1) line.appendChild(el("small", "", B.productName(o)));
      if (o.name && o.status !== "no") line.appendChild(el("span", "nm", o.name));
      const w = B.where(o);
      if (o.status !== "no") line.appendChild(el("small", "w-" + w.code, (o.minPlan ? B.PLAN[o.minPlan].replace(" (entry plan)", "") + " · " : "") + w.t.replace(" · Denmark not confirmed", " (DK?)")));
      b.appendChild(line);
    });
    b.setAttribute("aria-label", v.product + ", " + Terms.feature(fid).title + ": " + list.map(o => B.productName(o) + " " + status(o).t).join("; ") + ". Open details.");
    b.onclick = () => openDetail(fid, v.id, list);
    td.appendChild(b);
  }
  function grid() {
    legend();
    const t = $("tbl"); [...t.querySelectorAll("thead,tbody")].forEach(x => x.remove());
    const head = t.createTHead().insertRow();
    const th0 = el("th", "stick", "Feature"); th0.scope = "col"; head.appendChild(th0);
    V.forEach(v => {
      const th = el("th"); th.scope = "col"; const a = el("a", "", v.product); a.href = "vendor.html?v=" + v.id; a.style.color = "inherit";
      th.appendChild(a); th.appendChild(el("small", "", v.name)); head.appendChild(th);
    });
    const body = t.createTBody();
    G.filter(g => !$("grp").value || g.id === $("grp").value).forEach(g => {
      const ids = Object.keys(F).filter(id => F[id].group === g.id); if (!ids.length) return;
      const gr = body.insertRow(); gr.className = "grp"; const gc = gr.insertCell(); gc.colSpan = V.length + 1; gc.textContent = Terms.group(g);
      ids.forEach(id => {
        const r = body.insertRow(), lb = Terms.feature(id);
        const h = el("th", "stick concept"); h.scope = "row"; r.appendChild(h);
        const a = el("a", "", lb.title); a.href = "?f=" + id + "&p=" + state.p.join(","); a.title = "Quick compare this feature";
        h.appendChild(a); h.appendChild(el("small", "", lb.sub));
        if (C[mapId(id)]) { const m = el("a", "maplink", "map"); m.href = "map.html#" + mapId(id); m.setAttribute("aria-label", "See " + lb.title + " on the map"); h.appendChild(m); }
        if (id === state.f) { r.className = "focus"; setTimeout(() => r.scrollIntoView({ block: "center" }), 0); }
        V.forEach(v => cell(r.insertCell(), id, v));
      });
    });
  }

  function render() {
    $("v-quick").setAttribute("aria-pressed", String(state.view === "quick"));
    $("v-grid").setAttribute("aria-pressed", String(state.view === "grid"));
    $("quick").hidden = state.view !== "quick"; $("grid").hidden = state.view !== "grid";
    if (state.view === "quick") quick(); else grid();
    syncUrl();
  }
  render();
  Site.sources($("sources"), (window.CATALOG_META || {}).sources);

  // First-visit guide for Compare (skipped when a shared link already names a feature).
  B.guide("compare", [
    { text: "Type what you want an assistant to do in ordinary words, for example 'run on a schedule'. Then pick the matching capability.",
      action: { label: "Show me with 'scheduled tasks'", run: () => { state.view = "quick"; state.f = F.sched ? "sched" : Object.keys(F)[0]; $("q").value = "schedule"; render(); } } },
    { text: "Tick two or three products. Each card answers: can it do it, on which plan, and is it available in Denmark. The main limitation sits right under the answer." },
    { text: "Every answer has 'Evidence and details'. It says whether the vendor's own documentation states it, a news report says it, or it's our inference, and links the source." },
    { text: "Want everything at once? 'Full comparison grid' shows all 12 vendors. On a phone, Quick compare avoids sideways scrolling." }
  ], { skip: !!qs.get("f") });
})();
