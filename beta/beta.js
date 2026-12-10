// BETA ONLY. Loaded after ../site.js. Adds: beta banner, evidence and region wording, product scoping,
// reading preference helpers and the per-page first-visit guide. Nothing here contacts any service.
window.Beta = (function () {
  const el = Site.el, V = window.VENDORS || [], P = window.PRODUCTS || [], O = window.OFFERINGS || [];

  // Status in words (never colour alone). "none" = no record: not researched.
  const STATUS = {
    yes: { t: "Available", i: "✓" }, partial: { t: "Limited or preview", i: "◐" },
    no: { t: "Not offered", i: "✕" }, unknown: { t: "Unclear", i: "?" }, none: { t: "Not researched", i: "–" }
  };
  const PLAN = { free: "Free", paid: "Paid (entry plan)", premium: "Premium", team: "Business", edu: "Education" };
  const EVIDENCE = {
    verified: { t: "Vendor documentation", d: "The linked vendor page states this." },
    reported: { t: "Independent report", d: "Press or other secondary source; not confirmed by the vendor." },
    synthesis: { t: "Inference", d: "Our own reading of the sources; no source states it directly." }
  };

  // Regional answer for Martin's market. Availability in other EU countries never counts as Denmark.
  function where(o) {
    if (!o || o.status === "no") return { code: "na", t: "—" };
    if (o.dk === "yes") return { code: "yes", t: "Available in Denmark" };
    if (o.dk === "rollout") return { code: "part", t: "Rolling out / preview in Denmark" };
    if (o.dk === "no") return { code: "no", t: "Not in Denmark" + (o.markets ? " · selected markets only" : "") };
    if (o.eu === "yes") return { code: "eu", t: "EU/EEA: available · Denmark not confirmed" };
    if (o.eu === "partial") return { code: "part", t: "Selected EU markets only" };
    if (o.eu === "delayed") return { code: "part", t: "EU/EEA: later or rolling out" };
    if (o.eu === "no") return { code: "no", t: "Not available in the EU/EEA" };
    return { code: "unk", t: "Region not checked" };
  }

  // The vendor's principal end-user assistant (column default in Compare).
  const mainProduct = vid => P.find(p => p.vendor === vid && p.type === "assistant") || null;
  // Offerings for one feature and vendor: main assistant only, or every product (one record each, never merged).
  function offerings(fid, vid, related) {
    const main = mainProduct(vid), all = O.filter(o => o.feature === fid && o.vendor === vid);
    return related ? all.sort((a, b) => (b.product === (main && main.id)) - (a.product === (main && main.id))) : all.filter(o => main && o.product === main.id);
  }
  const productName = o => { const p = Site.product(o.product); return p ? p.name : (Site.vendor(o.vendor) || {}).product; };
  const lastRun = () => Site.lastUpdate();
  const ref = (o, fid) => (Site.vendor(o.vendor) || {}).name + " · " + productName(o) + " · " + ((window.FEATURES || {})[fid || o.feature] || { technical: [fid] }).technical[0];

  // Stored preferences (beta keys, so the live site keeps its own settings).
  const store = {
    get(k, d) { try { const v = localStorage.getItem("aiLandscapeBeta:" + k); return v === null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("aiLandscapeBeta:" + k, v); } catch (e) {} }
  };

  // Beta banner and footer link back to the live site.
  const nav0 = Site.nav;
  Site.nav = function (current) {
    nav0(current);
    const b = el("div", "betabar"), i = el("div", "in");
    i.appendChild(el("b", "", "Beta"));
    i.appendChild(document.createTextNode(" Test version with a new Compare, clearer evidence and guides. "));
    const a = el("a", "", "Back to the current site"); a.href = "../" + current + location.search; i.appendChild(a);
    b.appendChild(i); document.querySelector(".topbar").after(b);
    const f = document.querySelector(".foot .in"); if (f) { const l = el("a", "", "Current (non-beta) site"); l.href = "../index.html"; f.appendChild(l); }
  };

  // Evidence block for one offering: label, what it means, dates, narrow source link, copyable reference.
  function evidence(o, fid) {
    const box = el("div", "evi"), e = EVIDENCE[o.confidence] || EVIDENCE.synthesis;
    const h = el("div", "evi-h"); h.appendChild(el("span", "ev ev-" + o.confidence, e.t)); h.appendChild(document.createTextNode(" " + e.d)); box.appendChild(h);
    const d = el("div", "evi-d", "Last checked " + (o.asOf || "unknown") + " · source publication date not recorded · catalogue last updated " + lastRun());
    if (Site.isStale(o.asOf)) d.appendChild(el("b", "", " · older than 90 days"));
    box.appendChild(d);
    if (o.source) {
      const a = Site.link(o.source, "Source for " + productName(o) + " (" + host(o.source) + ")"); a.className = "srclink";
      const p = el("div"); p.appendChild(a); box.appendChild(p);
    } else box.appendChild(el("div", "", "No source link recorded."));
    const r = el("div", "evi-r"), code = ref(o, fid);
    r.appendChild(document.createTextNode("Spotted an error? Reference: "));
    r.appendChild(el("code", "", code));
    const c = el("button", "linkbtn", "Copy"); c.type = "button";
    c.onclick = () => { try { navigator.clipboard.writeText(code); c.textContent = "Copied"; } catch (x) {} };
    r.appendChild(c); r.appendChild(document.createTextNode(" "));
    const gh = Site.link("https://github.com/MnStorgaard/ai-landscape/issues", "report it on GitHub"); r.appendChild(gh);
    box.appendChild(r);
    return box;
  }
  const host = u => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch (e) { return "link"; } };

  // Modal dialog with focus handling: native <dialog>, Escape closes, focus returns to the opener.
  function dialog(title, fill) {
    const opener = document.activeElement;
    const d = el("dialog", "bdialog"); d.setAttribute("aria-labelledby", "bdlg-t");
    const head = el("div", "bdialog-h"); const h = el("h2", "", title); h.id = "bdlg-t"; head.appendChild(h);
    const x = el("button", "", "Close"); x.type = "button"; x.onclick = () => d.close(); head.appendChild(x);
    d.appendChild(head); fill(d);
    d.addEventListener("close", () => { d.remove(); if (opener && opener.focus) opener.focus(); });
    d.addEventListener("click", e => { if (e.target === d) d.close(); });
    document.body.appendChild(d); d.showModal(); x.focus();
    return d;
  }

  // Per-page first-visit guide: inline, skippable, remembered per page, replayable with "Show me how".
  // steps: [{ text, action?: { label, run() } }]. Guides only explain and navigate; they never send or schedule anything.
  function guide(page, steps, opts) {
    opts = opts || {};
    const key = "guide:" + page, host = opts.target || document.querySelector("main");
    let box = null, i = 0;
    const replay = el("button", "showme", "Show me how"); replay.type = "button"; replay.setAttribute("aria-label", "Show the guide for this page again");
    replay.onclick = () => { i = 0; open(true); };
    (opts.replayIn || document.querySelector("main h1") || host).after(replay);
    function close() { if (box) box.remove(); box = null; store.set(key, "done"); replay.hidden = false; replay.focus(); }
    function open(focus) {
      if (box) box.remove();
      box = el("section", "guide"); box.setAttribute("aria-label", "Guide for this page");
      replay.hidden = true;
      const s = steps[i];
      box.appendChild(el("div", "g-n", "Guide · step " + (i + 1) + " of " + steps.length));
      box.appendChild(el("p", "", s.text));
      const bar = el("div", "g-bar");
      if (s.action) { const a = el("button", "primary", s.action.label); a.type = "button"; a.onclick = () => { s.action.run(); if (i < steps.length - 1) { i++; open(true); } else close(); }; bar.appendChild(a); }
      if (i > 0) { const b = el("button", "", "Back"); b.type = "button"; b.onclick = () => { i--; open(true); }; bar.appendChild(b); }
      if (i < steps.length - 1) { const n = el("button", s.action ? "" : "primary", "Next"); n.type = "button"; n.onclick = () => { i++; open(true); }; bar.appendChild(n); }
      const sk = el("button", "linkbtn", i < steps.length - 1 ? "Skip guide" : "Done"); sk.type = "button"; sk.onclick = close; bar.appendChild(sk);
      box.appendChild(bar);
      box.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
      replay.after(box);
      if (focus) box.querySelector("button").focus();
    }
    if (store.get(key) !== "done" && !opts.skip) open(false); else replay.hidden = false;
  }

  return { STATUS, PLAN, EVIDENCE, where, mainProduct, offerings, productName, evidence, dialog, guide, store, ref };
})();
