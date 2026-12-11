// Guided beginner version: renders the tour from data/usecases.js and tool facts from ../data/catalog.js.
// Routes (hash): #intro/<n>  #pick  #uc/<id>/<step>   (steps: 0 see it, 1 try it, 2 good to know, 3 done)
(function () {
  const app = document.getElementById("app");
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // Simple line icons (24x24, stroke = currentColor)
  const P = {
    chat: '<path d="M4 5h16v11H9l-5 4z"/>',
    wand: '<path d="M4 20 15 9M14 4v3M19 9h-3M18 5l-2 2M12 6h-2M6 12V10"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    rocket: '<path d="M12 3c4 2 6 6 5 11l-3 3h-4l-3-3c-1-5 1-9 5-11z"/><circle cx="12" cy="10" r="2"/><path d="M8 17l-2 4M16 17l2 4"/>',
    plane: '<path d="M2 14l20-8-6 16-4-6z"/><path d="M12 16l10-10"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10c1 1 1 2 1 3h6c0-1 0-2 1-3a6 6 0 0 0-4-10z"/>',
    case: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 13h18"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',
    app: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10 18h4M9 7h6M9 11h4"/>',
    plug: '<path d="M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0zM12 17v5"/>',
    check: '<path d="M5 12l4 4 10-10"/>',
    shield: '<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/>',
    down: '<path d="M12 5v14M6 13l6 6 6-6"/>'
  };
  const icon = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${P[n] || P.spark}</svg>`;
  const dots = (n, at) => `<div class="dots">${Array.from({ length: n }, (_, i) => `<i class="${i === at ? "on" : ""}"></i>`).join("")}</div>`;
  const go = h => { location.hash = h; };

  // Tool facts from the catalog: one card per vendor, with plan, EU status, confidence and date
  function toolCard(vendorId, featureId) {
    const V = (window.VENDORS || []).find(v => v.id === vendorId);
    const offs = (window.OFFERINGS || []).filter(o => o.vendor === vendorId && o.feature === featureId && o.status !== "no");
    const o = offs[0];
    if (!V || !o) return "";
    const prod = (window.PRODUCTS || []).find(p => p.id === o.product) || {};
    const chat = (window.OFFERINGS || []).find(x => x.vendor === vendorId && x.feature === "chat") || {};
    const plan = o.minPlan === "free" ? '<span class="badge ok">Free to start</span>' : '<span class="badge">Paid plan</span>';
    const eu = o.eu === "yes" ? "Available in the EU" : o.eu === "no" ? "Not in the EU" : o.eu === "delayed" ? "Delayed in the EU"
      : chat.eu === "yes" ? "App available in the EU" : "EU: not checked";
    return `<a class="tool" href="${esc(prod.url || "#")}" target="_blank" rel="noopener">
      <b>${esc(prod.name || V.product)}</b><span class="small">by ${esc(V.name)}</span>${plan}
      <span class="facts">${eu}<br>${esc(o.confidence)} · checked ${esc(o.asOf)}</span></a>`;
  }

  function intro(n) {
    const I = window.INTRO, s = I[n];
    document.documentElement.style.setProperty("--c", "#2f6fd6");
    const last = n === I.length - 1;
    app.innerHTML = `<section class="screen center ${s.anim === "pop" ? "pop float" : "pop float"}" key="${n}">
      ${dots(I.length, n)}
      <div class="bubble">${icon(s.icon)}</div>
      <h1>${esc(s.title)}</h1><p class="sub">${esc(s.text)}</p>
      <div class="btns">
        ${n > 0 ? `<button class="btn ghost" data-go="#intro/${n - 1}">Back</button>` : ""}
        <button class="btn" data-go="${last ? "#pick" : "#intro/" + (n + 1)}">${last ? "Pick a task" : "Next"}</button>
      </div>
      ${n === 0 ? '<p><button class="link" data-go="#pick">Skip intro</button></p>' : ""}
    </section>`;
  }

  function pick() {
    document.documentElement.style.setProperty("--c", "#2f6fd6");
    app.innerHTML = `<section class="screen">
      <h1>What do you want help with?</h1><p class="sub">Pick one. Each takes about 2 minutes.</p>
      <div class="tiles">${window.USE_CASES.map((u, i) => `
        <button class="tile ${u.ready ? "" : "soon"}" style="--c:${u.color};animation-delay:${i * 60}ms" ${u.ready ? `data-go="#uc/${u.id}/0"` : "disabled"}>
          ${u.ready ? "" : '<span class="tag">Coming soon</span>'}
          <div class="ic">${icon(u.icon)}</div><b>${esc(u.title)}</b><span>${esc(u.hook)}</span>
        </button>`).join("")}</div>
      <p class="small" style="margin-top:22px">Want the full picture: every assistant, feature and term? <a href="../index.html">Dive deeper</a></p>
    </section>`;
  }

  function typeOut(el, text) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = text; return; }
    let i = 0; el.classList.add("caret");
    const t = setInterval(() => {
      if (!document.body.contains(el)) return clearInterval(t);
      i += 2; el.textContent = text.slice(0, i);
      if (i >= text.length) { clearInterval(t); el.classList.remove("caret"); }
    }, 18);
  }

  function useCase(id, step) {
    const u = window.USE_CASES.find(x => x.id === id && x.ready);
    if (!u) return go("#pick");
    document.documentElement.style.setProperty("--c", u.color);
    const nav = (back, next, label) => `<div class="btns">
      <button class="btn ghost" data-go="${back}">Back</button><button class="btn" data-go="${next}">${label}</button></div>`;
    const head = (k, h) => `${dots(4, step)}<div class="step">${k}</div><h2>${h}</h2>`;
    let html = "";
    if (step === 0) {
      html = `${head("1 · See it", esc(u.title))}
        <div class="ba">
          <div class="card before"><div class="lab">${esc(u.before.label)}</div>${esc(u.before.text)}</div>
          <div class="arrow">${icon("down").replace("<svg", '<svg width="28" height="28"')}</div>
          <div class="card after"><div class="lab">${icon("spark").replace("<svg", '<svg width="16" height="16"')} ${esc(u.after.label)}</div><div id="typed"></div></div>
        </div><p class="small center">Example of a typical answer. Real answers vary.</p>${nav("#pick", `#uc/${u.id}/1`, "I want this")}`;
    } else if (step === 1) {
      html = `${head("2 · Try it", "Copy this, paste it into an AI assistant")}
        <div class="prompt"><span id="ptext">${esc(u.prompt)}</span><button class="btn copy" id="copy">Copy</button></div>
        <ul class="tips">${u.tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
        <h3 style="margin:22px 0 2px;font-size:16px">Free tools that can do this</h3>
        <p class="small" style="margin:0">Any of these works. Pick one you already have.</p>
        <div class="tools">${u.tools.map(v => toolCard(v, u.feature)).join("")}</div>
        <p class="small">Facts from the AI Landscape catalog. "verified" = vendor's own docs, "synthesis" = our own reading, not confirmed.</p>
        ${nav(`#uc/${u.id}/0`, `#uc/${u.id}/2`, "Next")}`;
    } else if (step === 2) {
      html = `${head("3 · Good to know", "Use it smart")}
        <div class="gtk">${u.goodToKnow.map((t, i) => `<div>${icon(i ? "shield" : "eye")}<span>${esc(t)}</span></div>`).join("")}</div>
        ${nav(`#uc/${u.id}/1`, `#uc/${u.id}/3`, "Got it")}`;
    } else {
      const other = window.USE_CASES.find(x => x.ready && x.id !== u.id);
      html = `<div class="center">${dots(4, 3)}<div class="confetti">🎉</div>
        <h1>You're ready to try it.</h1><p class="sub">Open an assistant, paste the prompt, and see what you get.</p>
        <div class="btns">
          ${other ? `<button class="btn" style="--c:${other.color}" data-go="#uc/${other.id}/0">Next: ${esc(other.title)}</button>` : ""}
          <button class="btn ghost" data-go="#pick">All tasks</button>
        </div>
        <p class="small" style="margin-top:22px">Curious how it works? <a href="${esc(u.deeper.href)}">${esc(u.deeper.text)}</a> · <a href="../index.html">Dive deeper</a></p></div>`;
    }
    app.innerHTML = `<section class="screen">${html}</section>`;
    if (step === 0) setTimeout(() => { const el = document.getElementById("typed"); if (el) typeOut(el, u.after.text); }, 500);
    const c = document.getElementById("copy");
    if (c) c.onclick = () => {
      const done = () => { c.textContent = "Copied ✓"; setTimeout(() => { c.textContent = "Copy"; }, 1800); };
      (navigator.clipboard ? navigator.clipboard.writeText(u.prompt) : Promise.reject()).then(done, () => {
        const r = document.createRange(); r.selectNodeContents(document.getElementById("ptext"));
        const s = getSelection(); s.removeAllRanges(); s.addRange(r); c.textContent = "Press Ctrl/Cmd+C";
      });
    };
  }

  function route() {
    const [a, b, c] = location.hash.replace(/^#/, "").split("/");
    window.scrollTo(0, 0);
    if (a === "pick") pick();
    else if (a === "uc") useCase(b, Math.max(0, Math.min(3, +c || 0)));
    else intro(Math.max(0, Math.min(window.INTRO.length - 1, +b || 0)));
  }

  document.addEventListener("click", e => {
    const t = e.target.closest("[data-go]");
    if (!t) return;
    e.preventDefault();
    const h = t.getAttribute("data-go");
    go(h === "intro" ? "#intro/0" : h);
  });
  window.addEventListener("hashchange", route);
  route();
})();
