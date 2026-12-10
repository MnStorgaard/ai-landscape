// Shared helpers for all pages: top navigation, catalog lookups, sources list.
window.Site = (function () {
  const V = window.VENDORS || [], P = window.PRODUCTS || [], O = window.OFFERINGS || [];
  const PAGES = [["index.html", "Map"], ["matrix.html", "Compare"], ["vendor.html", "Vendors"], ["updates.html", "Updates"]];
  const STALE_DAYS = 90;

  function nav(current) {
    const n = document.createElement("nav"); n.className = "topnav";
    const b = document.createElement("span"); b.className = "brand"; b.textContent = "AI Landscape"; n.appendChild(b);
    PAGES.forEach(([href, label]) => {
      const a = document.createElement("a"); a.href = href; a.textContent = label;
      if (href === current) a.className = "on"; n.appendChild(a);
    });
    document.querySelector("main").prepend(n);
  }
  const vendor = id => V.find(v => v.id === id);
  const product = id => P.find(p => p.id === id);
  const offerings = (feature, vendorId) => O.filter(o => o.feature === feature && o.vendor === vendorId);
  const isStale = d => d && (Date.now() - Date.parse(d)) / 864e5 > STALE_DAYS;
  const lastUpdate = () => { const l = window.UPDATE_LOG || []; return l.length ? l[0].date : (window.CATALOG_META || {}).asOf; };

  function sources(el, list) {
    if (!el || !list || !list.length) return;
    const h = document.createElement("div"); h.textContent = "Sources"; h.style.fontWeight = "500"; el.appendChild(h);
    list.forEach(s => {
      const a = document.createElement("a"); a.href = s.url; a.target = "_blank"; a.rel = "noopener"; a.textContent = s.name;
      const d = document.createElement("div"); d.appendChild(a); el.appendChild(d);
    });
  }
  function link(url, text) {
    const a = document.createElement("a"); a.href = url; a.target = "_blank"; a.rel = "noopener"; a.textContent = text; return a;
  }
  const DISCLAIMER = "Independent overview, compiled with AI assistance from vendor pages and press. It can contain errors; every cell links to its source and shows when it was checked.";
  return { nav, vendor, product, offerings, isStale, lastUpdate, sources, link, DISCLAIMER };
})();
