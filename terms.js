// Terminology switcher shared by the map and the table.
// Modes: "technical", "layman", or "vendor:<vendorId>". The choice is remembered in the browser.
window.Terms = (function () {
  const T = window.TERMS || { layers: {}, components: {} };
  const V = window.VENDORS || [];
  const C = window.COMPONENTS || {};
  const KEY = "aiLandscapeTermMode";
  const CONF = { verified: "", reported: " · reported", synthesis: " · guess" };

  function getMode() { try { return localStorage.getItem(KEY) || "technical"; } catch (e) { return "technical"; } }
  function setMode(m) { try { localStorage.setItem(KEY, m); } catch (e) {} }
  function vendorOf(mode) { return mode.startsWith("vendor:") ? V.find(v => v.id === mode.slice(7)) : null; }

  // Vendors that have at least one researched entry (others would show only fallbacks).
  function vendorsWithData() { return V.filter(v => Object.values(C).some(c => c.byVendor && c.byVendor[v.id])); }

  function base(id, c, kind) {
    const t = T.components[id] && T.components[id][kind];
    return t ? { title: t[0], sub: t[1] } : { title: c.title, sub: c.sub };
  }

  // Returns { title, sub, fallback } for a component in the given mode.
  // fallback = true when the vendor has no own name and the technical term is shown instead.
  function component(id, c, mode) {
    if (mode === "layman") return base(id, c, "layman");
    const tech = base(id, c, "technical");
    const v = vendorOf(mode);
    if (!v) return tech;
    const e = c.byVendor && c.byVendor[v.id];
    if (e && e.name && e.status !== "no") {
      return { title: e.name, sub: tech.title + (e.status === "partial" ? " · partly" : "") + (CONF[e.confidence] || "") };
    }
    const why = !e ? "not researched for " + v.product
      : e.status === "no" ? "not offered by " + v.product
      : "no " + v.product + " name";
    return { title: tech.title, sub: why, fallback: true, missing: !e || e.status === "no" };
  }

  function layer(l, mode) {
    const kind = mode === "layman" ? "layman" : "technical";
    const t = T.layers[l.id] && T.layers[l.id][kind];
    return t ? { label: t[0], sub: t[1] } : { label: l.label, sub: l.sub };
  }

  // Builds a <select> like a language picker. withVendors=false for the table.
  function picker(withVendors, onChange) {
    const wrap = document.createElement("label"); wrap.className = "terms";
    wrap.appendChild(document.createTextNode("Terms: "));
    const s = document.createElement("select");
    const add = (parent, value, text) => { const o = document.createElement("option"); o.value = value; o.textContent = text; parent.appendChild(o); };
    add(s, "technical", "Technical");
    add(s, "layman", "Plain language");
    if (withVendors) {
      const g = document.createElement("optgroup"); g.label = "Vendor's own names";
      vendorsWithData().forEach(v => add(g, "vendor:" + v.id, v.product + " (" + v.name + ")"));
      s.appendChild(g);
    }
    let m = getMode();
    if (!withVendors && m.startsWith("vendor:")) m = "technical";
    if (![...s.options].some(o => o.value === m)) m = "technical";
    s.value = m;
    const note = document.createElement("span"); note.className = "terms-note";
    const upd = () => {
      note.textContent = s.value.startsWith("vendor:")
        ? "Dashed blocks: vendor has no own name, technical term shown."
        : "Draft labels, not yet reviewed.";
    };
    s.onchange = () => { setMode(s.value); upd(); onChange(s.value); };
    upd();
    wrap.appendChild(s); wrap.appendChild(note);
    return { el: wrap, mode: () => s.value };
  }

  // Catalog features and groups (data/catalog.js). mode "layman" = plain language, otherwise technical.
  function feature(fid, mode) {
    const f = (window.FEATURES || {})[fid]; if (!f) return { title: fid, sub: "" };
    const t = mode === "layman" ? f.plain : f.technical;
    return { title: t[0], sub: t[1], text: mode === "layman" ? f.plainDefinition : f.definition };
  }
  function group(g, mode) { return mode === "layman" ? g.plain : g.technical; }

  return { component, layer, picker, getMode, feature, group };
})();
