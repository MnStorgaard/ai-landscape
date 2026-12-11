// Shared helpers for all pages: header and footer, catalog lookups, sources list, first-visit welcome.
window.Site = (function () {
  const V = window.VENDORS || [], P = window.PRODUCTS || [], O = window.OFFERINGS || [];
  const PAGES = [["index.html", "Home"], ["map.html", "Map"], ["dictionary.html", "Dictionary"], ["rules.html", "Rules"], ["matrix.html", "Compare"], ["vendor.html", "Vendors"], ["updates.html", "Updates"], ["quiz.html", "Quiz"], ["about.html", "About"]];
  const STALE_DAYS = 90;
  const DISCLAIMER = "Written by AI, not checked by a human. It will contain mistakes: do not rely on anything here without checking the linked source. This site gives an overview to learn from, not the complete truth about AI.";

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
    const p = el("p", "warnline"); p.appendChild(el("b", "", "Caution: ")); p.appendChild(document.createTextNode(DISCLAIMER + " ")); const more = el("a", "", "Read the full disclaimer"); more.href = "about.html#disclaimer"; p.appendChild(more);
    fi.appendChild(p);
    fi.appendChild(el("span", "", "Last updated " + lastUpdate()));
    const beta = el("a", "beta-link", "Try the beta →"); beta.href = "beta/" + current + location.search; fi.appendChild(beta);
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
