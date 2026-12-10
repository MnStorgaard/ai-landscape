// Joins the catalog (data/catalog.js) to the map and table views.
// For every map block that matches a feature, it fills in the texts, the two term sets
// and the per-vendor names (byVendor) from the catalog, so the catalog is the single source of truth.
(function () {
  const F = window.FEATURES || {}, O = window.OFFERINGS || [], C = window.COMPONENTS || {};
  const T = window.TERMS = window.TERMS || { layers: {}, components: {} };
  T.components = T.components || {};
  Object.entries(F).forEach(([fid, f]) => {
    const c = C[f.mapComponent || fid];
    if (!c) return;
    const id = f.mapComponent || fid;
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
