// Guided beginner site: renders everything from data/usecases.js; tool facts from ../data/catalog.js.
// Routes (hash): #home  #intro/<n>  #tasks  #about  #uc/<id>/<level>/<step>
// Simple cases (no `levels`) become one level with steps: ba -> prompt -> gtk. A "done" screen ends every level.
(function () {
  const app = document.getElementById("app");
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const BLUE = "#2f6fd6";
  const setColor = c => document.documentElement.style.setProperty("--c", c);
  const store = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };

  // Line icons (24x24, stroke = currentColor)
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
    down: '<path d="M12 5v14M6 13l6 6 6-6"/>',
    book: '<path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6M20 4v14h-6"/>',
    link: '<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    coin: '<circle cx="12" cy="12" r="9"/><path d="M15 9h-4a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4H9M12 6v2M12 16v2"/>',
    leaf: '<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15zM5 19l7-7"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    cart: '<path d="M3 4h2l2.5 11h11L21 8H7"/><circle cx="10" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',
    doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
    home: '<path d="M3 11l9-7 9 7v9H3z"/><path d="M10 20v-6h4v6"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/>',
    moon: '<path d="M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z"/>',
    food: '<path d="M4 11h16a8 8 0 0 1-16 0zM8 7c0-2 2-2 2-4M13 7c0-2 2-2 2-4"/>'
  };
  const icon = (n, size) => `<svg ${size ? `width="${size}" height="${size}"` : ""} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || P.spark}</svg>`;
  const dots = (n, at) => `<div class="dots" aria-label="Step ${at + 1} of ${n}">${Array.from({ length: n }, (_, i) => `<i class="${i === at ? "on" : i < at ? "past" : ""}"></i>`).join("")}</div>`;
  const go = h => { location.hash = h; };
  const btn = (label, to, ghost, style) => `<button class="btn ${ghost ? "ghost" : ""}" data-go="${to}" ${style ? `style="${style}"` : ""}>${label}</button>`;

  // "After" pictures for before/after steps
  const ART = {  // images marked in usecases.js with their source
    party: `<div class="invite"><img class="art" src="img/garden-party-768.webp" srcset="img/garden-party-768.webp 768w, img/garden-party.webp 1536w" sizes="(max-width: 760px) 100vw, 720px" width="1536" height="1024" alt="AI-generated photo: a garden birthday table at golden hour with a colourful cake, string lights, flowers and pastel balloons"><div class="inv-text" aria-label="Invitation text: You're invited! Emma turns 8. Saturday 14 June, 14:00. Our garden"><span class="inv-a">You're invited!</span><span class="inv-b">Emma turns 8</span><span class="inv-c">Saturday 14 June · 14:00 · Our garden</span></div></div>`
  };

  // ---------- Tool cards ----------
  function catalogTool(vendorId, featureId) {
    const V = (window.VENDORS || []).find(v => v.id === vendorId);
    const o = (window.OFFERINGS || []).find(x => x.vendor === vendorId && x.feature === featureId && x.status !== "no");
    if (!V || !o) return "";
    const prod = (window.PRODUCTS || []).find(p => p.id === o.product) || {};
    const chat = (window.OFFERINGS || []).find(x => x.vendor === vendorId && x.feature === "chat") || {};
    const plan = o.minPlan === "free" ? '<span class="badge ok">Free to start</span>' : o.minPlan ? '<span class="badge">Paid plan</span>' : '<span class="badge">Plan: not checked</span>';
    const eu = o.eu === "yes" ? "Available in the EU" : o.eu === "no" ? "Not in the EU" : o.eu === "delayed" ? "Delayed in the EU"
      : chat.eu === "yes" ? "App available in the EU" : "EU: not checked";
    const feat = o.name && o.name !== (prod.name || V.product) ? `<span class="small">Look for: ${esc(o.name)}</span>` : "";
    return `<a class="tool" href="${esc(prod.url || "#")}" target="_blank" rel="noopener">
      <b>${esc(prod.name || V.product)}</b><span class="small">by ${esc(V.name)}</span>${feat}${plan}
      <span class="facts">${eu}<br>${esc(o.confidence)} · checked ${esc(o.asOf)}</span></a>`;
  }
  function extraTool(id) {
    const t = (window.EXTRA_TOOLS || {})[id];
    if (!t) return "";
    return `<a class="tool" href="${esc(t.url)}" target="_blank" rel="noopener">
      <b>${esc(t.name)}</b><span class="badge ok">Free to start</span>
      <span class="small">${esc(t.free)}. ${esc(t.paid)}.</span>
      <span class="facts">${t.eu === "yes" ? "Available in the EU" : "EU: not checked"}<br>${esc(t.confidence)} · checked ${esc(t.asOf)}</span></a>`;
  }

  // ---------- Pages ----------
  function home() {
    setColor(BLUE);
    const ready = window.USE_CASES.filter(u => u.ready).slice(0, 6);
    app.innerHTML = `<section class="screen center pop">
      <div class="hero-icons">${["chat", "plane", "bulb", "app", "image"].map((n, i) => `<span style="animation-delay:${i * 90}ms">${icon(n)}</span>`).join("")}</div>
      <h1>AI, made easy.</h1>
      <p class="sub">Pick a guide. See what AI does. Try it yourself in 2 minutes. No tech talk.</p>
      <div class="btns">${btn("Start the tour", "#intro/0")}${btn("Browse the guides", "#guides", true)}</div>
      <div class="explore">
        <button class="xt" style="--c:#7F77DD" data-go="#quiz">${icon("bulb")}<b>Quiz</b><span>8 quick questions</span></button>
        <button class="xt" style="--c:#2f6fd6" data-go="#words">${icon("book")}<b>Words</b><span>AI terms in plain English</span></button>
        <button class="xt" style="--c:#1D9E75" data-go="#rules">${icon("shield")}<b>Your rights</b><span>EU rules, made simple</span></button>
      </div>
      <div class="strip">${ready.map(u => `<button class="chip" style="--c:${u.color}" data-go="#uc/${u.id}/0/0">${icon(u.icon, 18)} ${esc(u.title)}</button>`).join("")}</div>
    </section>`;
  }

  function intro(n) {
    const I = window.INTRO, s = I[n];
    setColor(BLUE);
    const last = n === I.length - 1;
    app.innerHTML = `<section class="screen center pop float">
      ${dots(I.length, n)}
      <div class="bubble">${icon(s.icon)}</div>
      <h1>${esc(s.title)}</h1><p class="sub">${esc(s.text)}</p>
      <div class="btns">${n > 0 ? btn("Back", "#intro/" + (n - 1), true) : ""}${btn(last ? "Pick a guide" : "Next", last ? "#guides" : "#intro/" + (n + 1))}</div>
      ${last ? "" : '<p><button class="link" data-go="#guides">Skip intro</button></p>'}
    </section>`;
  }

  function tasks() {
    setColor(BLUE);
    app.innerHTML = `<section class="screen">
      <div class="step">Guides</div><h1>What do you want help with?</h1><p class="sub">Short how-tos for everyday life. Most take about 2 minutes.</p>
      <div class="tiles">${window.USE_CASES.map((u, i) => {
        const done = store.get("guide-done-" + u.id);
        const tag = !u.ready ? '<span class="tag">Coming soon</span>' : done ? '<span class="tag ok">Done ✓</span>' : u.levels ? `<span class="tag lv">${u.levels.length} levels</span>` : "";
        return `<button class="tile ${u.ready ? "" : "soon"}" style="--c:${u.color};animation-delay:${i * 60}ms" ${u.ready ? `data-go="#uc/${u.id}/0/0"` : "disabled"}>
          ${tag}<div class="ic">${icon(u.icon)}</div><b>${esc(u.title)}</b><span>${esc(u.hook)}</span></button>`;
      }).join("")}</div>
      <p class="small" style="margin-top:22px">Want the full picture: every assistant, feature and term? <a href="../index.html">Dive deeper</a></p>
    </section>`;
  }

  function about() {
    setColor(BLUE);
    app.innerHTML = `<section class="screen prose">
      <h1>About</h1>
      <p class="sub">A friendly first step into AI, for busy people who don't care about the tech.</p>
      <h3>How it works</h3>
      <p>Pick a guide, see a typical result, copy a first prompt and try it in a free tool. Some guides have levels, so you can go further when you're ready.</p>
      <h3>Can I trust it?</h3>
      <p>Everything here is written with AI and not checked by a person. It will contain mistakes. Example answers are just examples. Tool facts (free plan, EU) show a date and how sure we are: <b>verified</b> means from the tool maker's own pages, <b>reported</b> means from news or reviews, <b>synthesis</b> means our own reading.</p>
      <p>AI assistants are designed to be helpful and keep you engaged. That is not the same as being right. Check anything that matters.</p>
      <h3>Want more depth?</h3>
      <p>This site is the easy door into <a href="../index.html">AI Landscape</a>, a detailed map of AI assistants, features and terms.</p>
      <div class="btns" style="justify-content:flex-start">${btn("Pick a guide", "#guides")}</div>
    </section>`;
  }


  // ---------- Quiz (questions from ../data/quiz.js) ----------
  let QZ = null;
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const k = Math.floor(Math.random() * (i + 1)); [a[i], a[k]] = [a[k], a[i]]; } return a; };
  function newRound() {
    const cfg = window.GUIDE_QUIZ, all = window.QUESTIONS || [];
    let qs = [];
    Object.entries(cfg.mix).forEach(([lvl, n]) => { qs = qs.concat(shuffle(all.filter(q => q.level === lvl)).slice(0, n)); });
    QZ = { qs: qs.map(q => ({ q, opts: shuffle([q.right].concat(q.wrong)) })), i: 0, score: 0, answered: false };
  }
  function quiz() {
    setColor("#7F77DD");
    if (!QZ) {
      app.innerHTML = `<section class="screen center pop float">
        <div class="bubble">${icon("bulb")}</div>
        <h1>How much do you know about AI?</h1>
        <p class="sub">${window.GUIDE_QUIZ.roundSize} quick questions. No tricks. You'll learn something either way.</p>
        <div class="btns">${btn("Start the quiz", "#quiz/go")}</div>
        <p class="small">Want it harder? <a href="../quiz.html">5 levels on the full quiz</a></p></section>`;
      return;
    }
    const n = QZ.qs.length;
    if (QZ.i >= n) {
      const s = QZ.score, pct = s / n;
      const [emo, msg] = pct === 1 ? ["🏆", "Perfect score! You know your AI."] : pct >= .75 ? ["🎉", "Great job! You're ahead of most people."] : pct >= .5 ? ["👍", "Good start. You're learning fast."] : ["🌱", "Everyone starts somewhere. Try a guide to learn by doing."];
      app.innerHTML = `<section class="screen center"><div class="confetti">${emo}</div>
        <h1>${s} of ${n} right</h1><p class="sub">${msg}</p>
        <div class="btns">${btn("Play again", "#quiz/go")}${btn("Learn the words", "#words", true)}</div>
        <p class="small" style="margin-top:22px">Ready for harder questions? <a href="../quiz.html">Try the full quiz</a></p></section>`;
      return;
    }
    const cur = QZ.qs[QZ.i], q = cur.q;
    app.innerHTML = `<section class="screen">${dots(n, QZ.i)}
      <div class="step">Question ${QZ.i + 1} of ${n} · ${q.level === "beginner" ? "Easy" : "Medium"}</div>
      <h2 class="qq">${esc(q.q)}</h2>
      <div class="opts">${cur.opts.map((o, k) => `<button class="opt" data-k="${k}">${esc(o)}</button>`).join("")}</div>
      <div id="fb"></div></section>`;
    app.querySelectorAll(".opt").forEach(b => b.onclick = () => {
      if (QZ.answered) return;
      QZ.answered = true;
      const pick = cur.opts[+b.dataset.k], ok = pick === q.right;
      if (ok) QZ.score++;
      app.querySelectorAll(".opt").forEach(x => { const t = cur.opts[+x.dataset.k]; x.disabled = true; if (t === q.right) x.classList.add("right"); else if (x === b) x.classList.add("wrong"); });
      const srcs = ((window.QUIZ_SOURCES || {})[q.id] || [q.source]).filter(Boolean);
      document.getElementById("fb").innerHTML = `<div class="fb ${ok ? "ok" : "no"}">
        <b>${ok ? "Correct! " : "Not quite. "}</b>${esc(q.why)}
        <div class="small srcs">Sources: ${srcs.map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)}</a>`).join(" · ")}</div></div>
        <div class="btns">${btn(QZ.i === n - 1 ? "See my score" : "Next question", "#quiz/next")}</div>`;
    });
  }

  // ---------- Words (meanings from ../data/dictionary.js) ----------
  let wordFilter = "all";
  function words() {
    setColor("#2f6fd6");
    const D = {}; (window.DICTIONARY || []).forEach(t => { D[t.id] = t; });
    const G = window.GUIDE_WORD_GROUPS, W = window.GUIDE_WORDS;
    app.innerHTML = `<section class="screen">
      <h1>AI words, made simple</h1><p class="sub">${W.length} words you'll hear everywhere. One line each, with an everyday example.</p>
      <input id="wq" class="search" type="search" placeholder="Search a word..." aria-label="Search words">
      <div class="chips"><button class="fchip on" data-f="all">All</button>${G.map(g => `<button class="fchip" data-f="${g.id}" style="--c:${g.color}">${esc(g.name)}</button>`).join("")}</div>
      <div class="words" id="wl"></div>
      <p class="small" style="margin-top:20px">Meanings come from our <a href="../dictionary.html">full Dictionary</a>, with ${(window.DICTIONARY || []).length} terms, precise definitions and sources.</p></section>`;
    const card = (w, i) => { const g = G.find(x => x.id === w.group) || {}; const d = D[w.id] || {};
      return `<div class="word" style="--c:${g.color};animation-delay:${i * 30}ms"><div class="ic">${icon(w.icon)}</div>
        <div><b>${esc(w.word)}</b><p class="mean">${esc(d.plain || "")}</p><p class="ex">${esc(w.example)}</p>
        <a class="small" href="../dictionary.html#${esc(w.id)}">Full definition →</a></div></div>`; };
    const draw = () => {
      const raw = (document.getElementById("wq").value || "").trim(), s = raw.toLowerCase();
      const out = document.getElementById("wl");
      const local = W.filter(w => (wordFilter === "all" || w.group === wordFilter))
        .filter(w => !s || (w.word + " " + ((D[w.id] || {}).plain || "") + " " + w.example).toLowerCase().includes(s));
      if (local.length || !s) { out.innerHTML = local.map(card).join(""); return; }
      // Not among our words: search the full Dictionary
      const full = (window.DICTIONARY || []).filter(t => [t.name, t.plain, t.definition].concat(t.vendorNames || []).join(" ").toLowerCase().includes(s))
        .sort((a, b) => (b.name.toLowerCase().includes(s) ? 1 : 0) - (a.name.toLowerCase().includes(s) ? 1 : 0)).slice(0, 6);
      if (full.length) {
        out.innerHTML = `<div class="found"><div class="step">Found in the full Dictionary</div>
          <p class="small" style="margin:2px 0 10px">Not one of our ${W.length} everyday words, but our detailed Dictionary has it.</p></div>` +
          full.map((t, i) => `<div class="word" style="--c:#5F6B7A;animation-delay:${i * 40}ms"><div class="ic">${icon("book")}</div>
            <div><b>${esc(t.name)}</b><p class="mean">${esc(t.plain || "")}</p>
            <a class="small" href="../dictionary.html#${esc(t.id)}">Dive deeper: read it in the full Dictionary →</a></div></div>`).join("");
        return;
      }
      // Not found anywhere: suggest asking a chatbot
      const prompt = `Explain "${raw}" in plain English for a complete beginner. Use 3 short sentences and one everyday example. If it's an AI term, tell me where I might come across it.`;
      out.innerHTML = `<div class="ask"><div class="ic">${icon("chat")}</div>
        <div><b>We don't have "${esc(raw)}" yet</b>
        <p class="mean">Ask your favourite chatbot. Copy this and paste it in:</p>
        <div class="prompt small-prompt"><span id="ptext">${esc(prompt)}</span><button class="btn copy" id="copy">Copy</button></div>
        <p class="small">Tip: ask it to name its sources if the answer matters.</p></div></div>`;
      wire();
    };
    document.getElementById("wq").oninput = draw;
    app.querySelectorAll(".fchip").forEach(b => b.onclick = () => { wordFilter = b.dataset.f; app.querySelectorAll(".fchip").forEach(x => x.classList.toggle("on", x === b)); draw(); });
    app.querySelectorAll(".fchip").forEach(x => x.classList.toggle("on", x.dataset.f === wordFilter));
    draw();
  }

  // ---------- Rules (facts and sources from ../data/rules.js) ----------
  const fmtDate = d => new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  function rules() {
    setColor("#1D9E75");
    const S = (window.RULES_META || {}).sources || {}, today = new Date().toISOString().slice(0, 10);
    const T = window.GUIDE_RULES_TIMELINE;
    app.innerHTML = `<section class="screen">
      <h1>Your rights with AI in the EU</h1>
      <p class="sub">The EU has rules for AI. Here's what they mean for you, in 2 minutes.</p>
      <div class="tline">${T.map((t, i) => `<div class="tl" style="animation-delay:${i * 200}ms"><span class="ty">${esc(t.year)}</span><span>${esc(t.text)}</span></div>`).join('<i class="tlx"></i>')}</div>
      <div class="rights">${window.GUIDE_RIGHTS.map((r, i) => { const src = S[r.source] || {}; const past = r.since <= today;
        return `<div class="rcard" style="--c:${r.color};animation-delay:${i * 80}ms">
          <div class="rh"><div class="ic">${icon(r.icon)}</div><span class="badge ${past ? "ok" : ""}">${past ? "Since" : "From"} ${fmtDate(r.since)}</span></div>
          <b>${esc(r.title)}</b><p>${esc(r.text)}</p><p class="ex">${esc(r.example)}</p>
          ${r.note ? `<p class="small">${esc(r.note)}</p>` : ""}
          <p class="small src">Source: <a href="${esc(src.url || "#")}" target="_blank" rel="noopener">${esc(src.name || r.source)}</a> · ${esc(r.confidence)}</p></div>`; }).join("")}</div>
      <p class="small">A learning page, not legal advice. Checked ${esc((window.RULES_META || {}).asOf || "")}.
        Want the details: risk levels, fines and related laws? <a href="../rules.html">See the full Rules page</a>.</p></section>`;
  }

  // ---------- Use cases ----------
  function levelsOf(u) {
    if (u.levels) return u.levels;
    return [{ name: u.title, title: u.title, steps: [
      { type: "ba", heading: u.title, before: u.before, after: u.after },
      { type: "prompt", heading: "Copy this, paste it into an AI assistant", prompt: u.prompt, tips: u.tips, feature: u.feature, tools: u.tools, toolsNote: "Any of these works. Pick one you already have." },
      { type: "gtk", items: u.goodToKnow }
    ] }];
  }

  const KIND = { concept: "Get it", ba: "See it", prompt: "Try it", gtk: "Good to know", ideas: "Get inspired", howto: "Do it" };

  function renderStep(u, s) {
    switch (s.type) {
      case "concept":
        return `<h2>${esc(s.heading)}</h2><div class="flow">${s.cards.map((c, i) => `
          <div class="fcard" style="animation-delay:${i * 200}ms"><div class="ic">${icon(c.icon)}</div><b>${esc(c.title)}</b><span>${esc(c.text)}</span></div>`).join("")}</div>`;
      case "ba": {
        const after = s.after.art ? ART[s.after.art] || "" : s.after.mock
          ? `<div class="mock"><div class="mock-bar"><span>${esc(s.after.mock.title)}</span><span id="score">0/${s.after.mock.items.length}</span></div>${s.after.mock.items.map(it => `<label class="mrow"><input type="checkbox"><span>${esc(it)}</span></label>`).join("")}</div>`
          : `<div id="typed" data-text="${esc(s.after.text)}"></div>`;
        return `<h2>${esc(s.heading)}</h2><div class="ba">
          <div class="card before"><div class="lab">${esc(s.before.label)}</div>${esc(s.before.text)}</div>
          <div class="arrow">${icon("down", 28)}</div>
          <div class="card after"><div class="lab">${icon("spark", 16)} ${esc(s.after.label)}</div>${after}</div>
        </div><p class="small center">Example of a typical result. Real answers vary.</p>`;
      }
      case "prompt": {
        const cards = (s.tools || []).map(v => { const [vid, f] = v.split(":"); return catalogTool(vid, f || s.feature); }).concat((s.extraTools || []).map(extraTool)).join("");
        return `<h2>${esc(s.heading)}</h2>
          <div class="prompt"><span id="ptext">${esc(s.prompt)}</span><button class="btn copy" id="copy">Copy</button></div>
          <ul class="tips">${(s.tips || []).map(t => `<li>${esc(t)}</li>`).join("")}</ul>
          <h3 class="th">Where to try it</h3>${s.toolsNote ? `<p class="small" style="margin:0">${esc(s.toolsNote)}</p>` : ""}
          <div class="tools">${cards}</div>
          <p class="small">"verified" = the maker's own pages, "reported" = news or reviews, "synthesis" = our own reading. Prices and limits change often.</p>`;
      }
      case "gtk":
        return `<h2>Use it smart</h2><div class="gtk">${s.items.map((t, i) => `<div style="animation-delay:${i * 150}ms">${icon(i ? "shield" : "eye")}<span>${esc(t)}</span></div>`).join("")}</div>`;
      case "ideas":
        return `<h2>${esc(s.heading)}</h2><div class="ideas">${s.items.map((c, i) => `
          <div class="idea" style="animation-delay:${i * 70}ms"><div class="ic">${icon(c.icon)}</div><b>${esc(c.title)}</b><span>${esc(c.text)}</span></div>`).join("")}</div>`;
      case "howto":
        return `<h2>${esc(s.heading)}</h2><ol class="howto">${s.items.map((t, i) => `<li style="animation-delay:${i * 90}ms"><span class="n">${i + 1}</span><span>${esc(t)}</span></li>`).join("")}</ol>`;
    }
    return "";
  }

  function levelBar(u, L, li) {
    if (L.length < 2) return "";
    return `<div class="levels">${L.map((l, i) => `<button class="lvl ${i === li ? "on" : i < li ? "past" : ""}" data-go="#uc/${u.id}/${i}/0">
      <span class="ln">${i < li ? "✓" : i + 1}</span><span class="lt">${esc(l.name)}</span></button>`).join('<i class="lline"></i>')}</div>`;
  }

  function useCase(id, li, si) {
    const u = window.USE_CASES.find(x => x.id === id && x.ready);
    if (!u) return go("#guides");
    setColor(u.color);
    const L = levelsOf(u);
    li = Math.max(0, Math.min(L.length - 1, li));
    const lvl = L[li], n = lvl.steps.length;
    si = Math.max(0, Math.min(n, si));
    const top = levelBar(u, L, li);
    const prevHref = si > 0 ? `#uc/${u.id}/${li}/${si - 1}` : li > 0 ? `#uc/${u.id}/${li - 1}/${L[li - 1].steps.length}` : "#guides";
    let html;
    if (si < n) {
      const s = lvl.steps[si];
      const label = L.length > 1 ? `Level ${li + 1} · ${KIND[s.type]}` : `${si + 1} · ${KIND[s.type]}`;
      const next = si === 0 && s.type === "ba" && L.length === 1 ? "I want this" : si === n - 1 ? "Got it" : "Next";
      html = `${top}${dots(n + 1, si)}<div class="step">${label}</div>${renderStep(u, s)}
        <div class="btns">${btn("Back", prevHref, true)}${btn(next, `#uc/${u.id}/${li}/${si + 1}`)}</div>`;
    } else {
      const nextLevel = L[li + 1];
      if (!nextLevel) store.set("guide-done-" + u.id, "1");
      const others = window.USE_CASES.filter(x => x.ready && x.id !== u.id);
      const other = others.find(x => !store.get("guide-done-" + x.id)) || others[0];
      html = `${top}<div class="center">${dots(n + 1, n)}<div class="confetti">${nextLevel ? "⭐" : "🎉"}</div>
        <h1>${nextLevel ? `Level ${li + 1} done!` : "You're ready to try it."}</h1>
        <p class="sub">${nextLevel ? `Try what you have, or go on to level ${li + 2}: ${esc(nextLevel.title.toLowerCase())}.` : "Open an assistant, paste the prompt, and see what you get."}</p>
        <div class="btns">
          ${nextLevel ? btn(`Level ${li + 2}: ${esc(nextLevel.name)}`, `#uc/${u.id}/${li + 1}/0`) : other ? btn(`Next: ${esc(other.title)}`, `#uc/${other.id}/0/0`, false, `--c:${other.color}`) : ""}
          ${btn("All guides", "#guides", true)}
        </div>
        <p class="small" style="margin-top:22px">Curious how it works? <a href="../index.html">Dive deeper</a></p></div>`;
    }
    app.innerHTML = `<section class="screen">${html}</section>`;
    wire();
  }

  // ---------- Interactions after render ----------
  function typeOut(el, text) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = text; return; }
    let i = 0; el.classList.add("caret");
    const t = setInterval(() => {
      if (!document.body.contains(el)) return clearInterval(t);
      i += 2; el.textContent = text.slice(0, i);
      if (i >= text.length) { clearInterval(t); el.classList.remove("caret"); }
    }, 18);
  }
  function wire() {
    const typed = document.getElementById("typed");
    if (typed) setTimeout(() => typeOut(typed, typed.getAttribute("data-text")), 500);
    const score = document.getElementById("score");
    if (score) app.querySelectorAll(".mrow input").forEach(cb => cb.onchange = () => {
      const all = app.querySelectorAll(".mrow input"), on = [...all].filter(x => x.checked).length;
      score.textContent = `${on}/${all.length}` + (on === all.length ? " 🎉" : "");
    });
    const c = document.getElementById("copy");
    if (c) c.onclick = () => {
      const text = document.getElementById("ptext").textContent;
      const done = () => { c.textContent = "Copied ✓"; setTimeout(() => { c.textContent = "Copy"; }, 1800); };
      (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(done, () => {
        const r = document.createRange(); r.selectNodeContents(document.getElementById("ptext"));
        const s = getSelection(); s.removeAllRanges(); s.addRange(r); c.textContent = "Press Ctrl/Cmd+C";
      });
    };
  }

  // ---------- Theme: light by default, dark on request ----------
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    const b = document.getElementById("theme");
    if (b) { b.innerHTML = icon(t === "dark" ? "sun" : "moon", 18); b.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode"); }
  }
  applyTheme(store.get("guide-theme") || "light");
  const tb = document.getElementById("theme");
  if (tb) tb.onclick = () => { const t = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark"; store.set("guide-theme", t); applyTheme(t); };

  // ---------- Router ----------
  function route() {
    const [a, b, c, d] = location.hash.replace(/^#/, "").split("/");
    window.scrollTo(0, 0);
    const page = a === "pick" || a === "uc" || a === "tasks" ? "guides" : a === "intro" ? "home" : (a || "home");
    document.querySelectorAll(".g-nav a[href^='#']").forEach(x => x.classList.toggle("on", x.getAttribute("href") === "#" + page));
    if (a === "quiz") { if (b === "go") { newRound(); history.replaceState(null, "", "#quiz/q"); } else if (b === "next" && QZ) { QZ.i++; QZ.answered = false; history.replaceState(null, "", "#quiz/q"); } else if (!b) QZ = null; return quiz(); }
    if (a === "words") return words();
    if (a === "rules") return rules();
    if (a === "guides" || a === "tasks" || a === "pick") tasks();
    else if (a === "about") about();
    else if (a === "intro") intro(Math.max(0, Math.min(window.INTRO.length - 1, +b || 0)));
    else if (a === "uc") useCase(b, +c || 0, +d || 0);
    else home();
  }

  document.addEventListener("click", e => {
    const t = e.target.closest("[data-go]");
    if (!t) return;
    e.preventDefault();
    go(t.getAttribute("data-go"));
  });
  window.addEventListener("hashchange", route);
  route();
})();
