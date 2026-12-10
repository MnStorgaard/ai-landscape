// BETA terminology: two separate preferences.
//   Reading level: "layman" (plain language, default for first-time readers) or "technical". Shared by all pages.
//   Vendor names: off or one vendor (map only). Shown alongside the shared term, never instead of its meaning.
window.Terms = (function () {
  const T = window.TERMS || { layers: {}, components: {} };
  const V = window.VENDORS || [], C = window.COMPONENTS || {};
  const st = window.Beta.store;
  const reading = () => st.get("reading", "layman") === "technical" ? "technical" : "layman";
  const vendorId = () => st.get("vendorNames", "");
  const vendorOf = () => V.find(v => v.id === vendorId()) || null;

  function base(id, c, kind) {
    const t = T.components[id] && T.components[id][kind];
    return t ? { title: t[0], sub: t[1] } : { title: c.title, sub: c.sub };
  }
  // { title, sub, fallback, missing, vendorName }. fallback = vendor has no distinct label (capability may still exist);
  // missing = not offered or not researched. The two are kept apart on purpose.
  function component(id, c) {
    const shared = base(id, c, reading() === "layman" ? "layman" : "technical"), v = vendorOf();
    if (!v) return shared;
    const e = c.byVendor && c.byVendor[v.id];
    if (e && e.name && e.status !== "no") return { title: e.name, sub: shared.title + (e.status === "partial" ? " · limited" : ""), vendorName: true };
    const why = !e ? "not researched for " + v.product : e.status === "no" ? "not offered by " + v.product
      : e.status === "unknown" ? "unclear for " + v.product : "has it, no own name at " + v.product;
    return { title: shared.title, sub: why, fallback: true, missing: !e || e.status === "no" };
  }
  function layer(l) {
    const t = T.layers[l.id] && T.layers[l.id][reading() === "layman" ? "layman" : "technical"];
    return t ? { label: t[0], sub: t[1] } : { label: l.label, sub: l.sub };
  }
  const vendorsWithData = () => V.filter(v => Object.values(C).some(c => c.byVendor && c.byVendor[v.id]));

  // Reading-level toggle (two buttons) and, with withVendors, a separate vendor-names select.
  // Returns { el, mode() } where mode() is "layman" | "technical" (same contract as the live Terms.picker).
  function picker(withVendors, onChange) {
    const wrap = document.createElement("div"); wrap.className = "prefs";
    const g = document.createElement("div"); g.className = "seg"; g.setAttribute("role", "group"); g.setAttribute("aria-label", "Reading level");
    const lab = document.createElement("span"); lab.className = "seg-l"; lab.textContent = "Reading level"; wrap.appendChild(lab);
    [["layman", "Plain language"], ["technical", "Technical"]].forEach(([m, t]) => {
      const b = document.createElement("button"); b.type = "button"; b.textContent = t; b.dataset.m = m;
      b.onclick = () => { st.set("reading", m); sync(); onChange(m); };
      g.appendChild(b);
    });
    wrap.appendChild(g);
    function sync() { g.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.m === reading()))); }
    sync();
    if (withVendors) {
      const l = document.createElement("label"); l.className = "terms"; l.appendChild(document.createTextNode("Vendor names: "));
      const s = document.createElement("select");
      const add = (v, t) => { const o = document.createElement("option"); o.value = v; o.textContent = t; s.appendChild(o); };
      add("", "Off (shared terms only)");
      vendorsWithData().forEach(v => add(v.id, v.product + " (" + v.name + ")"));
      s.value = vendorOf() ? vendorId() : "";
      s.onchange = () => { st.set("vendorNames", s.value); onChange(reading()); };
      l.appendChild(s); wrap.appendChild(l);
    }
    return { el: wrap, mode: reading, vendor: vendorOf };
  }

  function feature(fid, mode) {
    const f = (window.FEATURES || {})[fid]; if (!f) return { title: fid, sub: "" };
    const m = mode || reading(), t = m === "layman" ? f.plain : f.technical;
    return { title: t[0], sub: t[1], text: m === "layman" ? f.plainDefinition : f.definition };
  }
  function group(g, mode) { return (mode || reading()) === "layman" ? g.plain : g.technical; }
  return { component, layer, picker, getMode: reading, reading, vendor: vendorOf, feature, group };
})();
