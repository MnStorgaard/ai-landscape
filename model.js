// Joins the catalog (data/catalog.js) to the map and table views.
// For every map block that matches a feature, it fills in the texts, the two term sets
// and the per-vendor names (byVendor) from the catalog, so the catalog is the single source of truth.
// Catalog features without a block get one automatically, in the row GROUP_LAYER gives their group.
(function () {
  const F = window.FEATURES || {}, O = window.OFFERINGS || [], C = window.COMPONENTS || {};
  const GL = window.GROUP_LAYER || {}, L = window.LAYERS || [];
  const T = window.TERMS = window.TERMS || { layers: {}, components: {} };
  T.components = T.components || {};
  const placed = new Set(Object.values(F).map(f => f.mapComponent).filter(Boolean));
  Object.entries(F).forEach(([fid, f]) => {
    if (C[f.mapComponent || fid] || placed.has(fid)) return;
    const layer = GL[f.group];
    if (!layer || !L.some(l => l.id === layer)) return;
    C[fid] = { layer, kind: layer === "core" ? "core" : "cap", title: f.technical[0], sub: f.technical[1],
      links: [], confidence: "synthesis", asOf: f.asOf || null, auto: true };
  });
  Object.entries(F).forEach(([fid, f]) => {
    const c = C[f.mapComponent || fid];
    if (!c) return;
    const id = f.mapComponent || fid;
    c.feature = fid; c.group = f.group;
    c.exec = f.plainDefinition; c.tech = f.definition;
    T.components[id] = { technical: f.technical, layman: f.plain };
    const by = {};
    O.filter(o => o.feature === fid).forEach(o => {
      const prev = by[o.vendor];
      if (!prev) { by[o.vendor] = { name: o.name, status: o.status, confidence: o.confidence, note: o.note || undefined }; return; }
      // Several products of one vendor: join their names.
      prev.name = [prev.name, o.name].filter(Boolean).join("; ") || null;
      if (o.status === "yes") prev.status = "yes";
    });
    if (Object.keys(by).length) c.byVendor = by;
  });
})();
