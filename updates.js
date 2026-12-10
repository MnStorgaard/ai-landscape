// Update log (UPDATE_LOG: one entry per weekly run) and vendor news timeline (CHANGES).
(function () {
  Site.nav("updates.html");
  document.getElementById("disc").textContent = Site.DISCLAIMER;
  const log = document.getElementById("log");
  (window.UPDATE_LOG || []).forEach(run => {
    const r = document.createElement("div"); r.className = "run";
    const h = document.createElement("h3"); h.textContent = run.date; r.appendChild(h);
    const s = document.createElement("div"); s.textContent = run.summary; s.style.fontSize = "13px"; r.appendChild(s);
    const ul = document.createElement("ul");
    (run.items || []).forEach(i => {
      const li = document.createElement("li");
      const t = document.createElement("span"); t.className = "type"; t.textContent = i.type || "changed"; li.appendChild(t);
      if (i.vendor) { const v = document.createElement("span"); v.className = "vtag"; v.textContent = (Site.vendor(i.vendor) || {}).name || i.vendor; li.appendChild(v); }
      li.appendChild(document.createTextNode(i.text + " "));
      if (i.source) li.appendChild(Site.link(i.source, "source"));
      ul.appendChild(li);
    });
    r.appendChild(ul); log.appendChild(r);
  });

  const vf = document.getElementById("vf"), news = document.getElementById("news");
  (window.VENDORS || []).forEach(v => { const o = document.createElement("option"); o.value = v.id; o.textContent = v.name; vf.appendChild(o); });
  vf.onchange = draw;
  function draw() {
    news.innerHTML = "";
    (window.CHANGES || []).filter(c => !vf.value || c.vendor === vf.value).forEach(c => {
      const it = document.createElement("div"); it.className = "it";
      const d = document.createElement("div"); d.className = "d"; d.textContent = c.date; it.appendChild(d);
      const t = document.createElement("div");
      const v = document.createElement("span"); v.className = "vtag"; v.textContent = (Site.vendor(c.vendor) || {}).name || c.vendor; t.appendChild(v);
      t.appendChild(document.createTextNode(c.text + " "));
      if (c.source) t.appendChild(Site.link(c.source, "source"));
      it.appendChild(t); news.appendChild(it);
    });
  }
  draw();
})();
