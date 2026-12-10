// Shared helpers for all pages: header and footer, catalog lookups, sources list, first-visit welcome.
window.Site = (function () {
  const V = window.VENDORS || [], P = window.PRODUCTS || [], O = window.OFFERINGS || [];
  const PAGES = [["index.html", "Home"], ["map.html", "Map"], ["matrix.html", "Compare"], ["vendor.html", "Vendors"], ["updates.html", "Updates"], ["about.html", "About"]];
  const STALE_DAYS = 90;
  const DISCLAIMER = "Independent overview, researched and written by AI (Claude) and updated automatically every week without human review. It can contain errors: check the linked source before relying on anything.";

  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };

  // Same header and footer on every page, so the layout never jumps between pages.
  function nav(current) {
    const bar = el("header", "topbar"), inner = el("nav", "in");
    const brand = el("a", "brand", "AI Landscape"); brand.href = "index.html"; inner.appendChild(brand);
    PAGES.forEach(([href, label]) => {
      if (href === "about.html") inner.appendChild(el("span", "spacer"));
      const a = el("a", href === current ? "on" : "", label); a.href = href; inner.appendChild(a);
    });
    bar.appendChild(inner); document.body.prepend(bar);

    const foot = el("footer", "foot"), fi = el("div", "in");
    const p = el("p", "", DISCLAIMER + " "); const more = el("a", "", "About this site and its sources"); more.href = "about.html"; p.appendChild(more);
    fi.appendChild(p);
    fi.appendChild(el("span", "", "Last updated " + lastUpdate()));
    foot.appendChild(fi); document.body.appendChild(foot);
  }

  // One-time welcome box for first-time visitors. Dismissal is remembered in the browser.
  function welcome(target) {
    const KEY = "aiLandscapeWelcomed";
    try { if (localStorage.getItem(KEY)) return; } catch (e) {}
    const box = el("div", "callout");
    box.appendChild(el("p", "", "New here? This site explains what today's AI assistants can do, what the features are called, and which of 12 vendors offer them."));
    const p = el("p", "");
    p.appendChild(document.createTextNode("Start with the map, compare vendors in Compare, or read "));
    const a = el("a", "", "how to use the site"); a.href = "about.html"; p.appendChild(a);
    p.appendChild(document.createTextNode(". All content is AI generated: check the sources."));
    box.appendChild(p);
    const x = el("button", "x", "×"); x.title = "Hide"; x.setAttribute("aria-label", "Hide welcome");
    x.onclick = () => { box.remove(); try { localStorage.setItem(KEY, "1"); } catch (e) {} };
    box.appendChild(x);
    target.prepend(box);
  }

  const vendor = id => V.find(v => v.id === id);
  const product = id => P.find(p => p.id === id);
  const offerings = (feature, vendorId) => O.filter(o => o.feature === feature && o.vendor === vendorId);
  const isStale = d => d && (Date.now() - Date.parse(d)) / 864e5 > STALE_DAYS;
  function lastUpdate() { const l = window.UPDATE_LOG || []; return l.length ? l[0].date : (window.CATALOG_META || {}).asOf; }

  function sources(target, list) {
    if (!target || !list || !list.length) return;
    const h = el("div", "", "Sources"); h.style.fontWeight = "500"; target.appendChild(h);
    list.forEach(s => { const d = el("div"); d.appendChild(link(s.url, s.name)); target.appendChild(d); });
  }
  function link(url, text) {
    const a = el("a", "", text); a.href = url; a.target = "_blank"; a.rel = "noopener"; return a;
  }
  return { nav, welcome, vendor, product, offerings, isStale, lastUpdate, sources, link, el, DISCLAIMER };
})();
