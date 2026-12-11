// Quiz page ("Do I know AI?"). Multiple-choice questions are generated from data/catalog.js each round,
// so they follow the weekly update. Block puzzles come from data/quiz.js (hand-written).
// Vendor facts are only taken from records marked "verified", and the question shows their date.
window.Quiz = (function () {
  const W = window, F = W.FEATURES || {}, V = W.VENDORS || [], P = W.PRODUCTS || [], O = W.OFFERINGS || [];
  const G = W.FEATURE_GROUPS || [];
  const vById = id => V.find(v => v.id === id), pById = id => P.find(p => p.id === id), gById = id => G.find(g => g.id === id);
  const fids = Object.keys(F).filter(id => id !== "model" && id !== "loop");
  const low = s => String(s || "").toLowerCase().trim();

  function make(rng) {
    rng = rng || Math.random;
    const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const one = a => a[Math.floor(rng() * a.length)];
    // Options: the right answer plus wrong ones with different labels. Null if there are not enough.
    function options(right, wrongPool, n) {
      const seen = new Set([low(right)]), wrong = [];
      for (const w of shuffle(wrongPool)) { if (wrong.length >= n - 1) break; if (w && !seen.has(low(w))) { seen.add(low(w)); wrong.push(w); } }
      if (wrong.length < n - 1) return null;
      return shuffle([{ label: right, correct: true }].concat(wrong.map(w => ({ label: w, correct: false }))));
    }
    const mapLink = id => ({ href: "map.html#" + id, text: "See it on the map" });
    const concept = "Concept from the map";
    const verified = d => "Verified fact, checked " + d;
    const firstSentence = s => (String(s).match(/^.*?[.!?](\s|$)/) || [s])[0].trim();

    // ---- Generators. Each returns a question or null. ----
    const GEN = {
      // Beginner: what features do, in plain words
      plainWhich() {
        const id = one(fids), f = F[id];
        const opts = options(f.plain[0], fids.filter(x => x !== id).map(x => F[x].plain[0]), 4);
        return opts && { key: "pw-" + id, prompt: "Which feature is this?", quote: f.plainDefinition, options: opts,
          why: f.plain[0] + " (" + f.plain[1] + "). The technical term is " + f.technical[0] + ".", links: [mapLink(id)], meta: concept };
      },
      plainGroup() {
        const id = one(fids), f = F[id], g = gById(f.group); if (!g) return null;
        const opts = options(g.plain, G.filter(x => x.id !== g.id).map(x => x.plain), 4);
        return opts && { key: "pg-" + id, prompt: "“" + f.plain[0] + "” (" + f.plain[1] + ") belongs to which area?", options: opts,
          why: f.plainDefinition + " On this site it sits under “" + g.plain + "”.", links: [mapLink(id)], meta: concept };
      },
      // Intermediate: terms and who makes what
      techToPlain() {
        const id = one(fids), f = F[id];
        const opts = options(f.plain[0], fids.filter(x => x !== id).map(x => F[x].plain[0]), 4);
        return opts && { key: "tp-" + id, prompt: "What does “" + f.technical[0] + "” mean in plain words?", options: opts,
          why: f.technical[0] + " = " + f.plain[0].toLowerCase() + ". " + f.plainDefinition, links: [mapLink(id)], meta: concept };
      },
      productVendor() {
        // Skip products whose name gives the answer away (e.g. "Grok Build").
        const pool = P.filter(p => p.confidence === "verified" && p.status === "active" && vById(p.vendor) && !giveaway(p.name, p.vendor));
        if (!pool.length) return null;
        const p = one(pool), v = vById(p.vendor);
        const opts = options(v.name, V.filter(x => x.id !== v.id).map(x => x.name), 4);
        return opts && { key: "pv-" + p.id, prompt: "Which company makes " + p.name + "?", options: opts,
          why: p.name + " is made by " + v.name + "." + (p.note ? " " + p.note + "." : ""),
          links: [{ href: "vendor.html?v=" + v.id, text: "See " + v.name + "'s products" }].concat(p.url ? [{ href: p.url, text: "Source", ext: true }] : []),
          meta: verified(p.asOf) };
      },
      formerName() {
        const pool = P.filter(p => p.confidence === "verified" && (p.formerNames || []).length);
        if (!pool.length) return null;
        const p = one(pool), right = p.formerNames[0], v = vById(p.vendor);
        // Wrong options: real current product names from other vendors, never a former name of this product.
        const wrong = P.filter(x => x.vendor !== p.vendor && !(p.formerNames || []).map(low).includes(low(x.name))).map(x => x.name);
        const opts = options(right, wrong, 4);
        return opts && { key: "fn-" + p.id, prompt: "What was " + v.name + "'s " + p.name + " called before?", options: opts,
          why: p.name + " was previously called " + p.formerNames.join(", ") + "." + (p.note ? " " + p.note + "." : ""),
          links: [{ href: "vendor.html?v=" + v.id, text: "See " + v.name + "'s products" }].concat(p.url ? [{ href: p.url, text: "Source", ext: true }] : []),
          meta: verified(p.asOf) };
      },
      // Advanced: how features work, and who offers what (verified, dated)
      definition() {
        const id = one(fids), f = F[id];
        const opts = options(firstSentence(f.definition), fids.filter(x => x !== id).map(x => firstSentence(F[x].definition)), 4);
        return opts && { key: "df-" + id, prompt: "How does “" + f.technical[0] + "” work?", options: opts,
          why: f.definition, links: [mapLink(id)], meta: concept, long: true };
      },
      vendorTerm() {
        // Names used by exactly one vendor in the whole catalog, so the answer is unambiguous.
        const count = {};
        O.forEach(o => { if (o.name) (count[low(o.name)] = count[low(o.name)] || new Set()).add(o.vendor); });
        const pool = O.filter(o => o.confidence === "verified" && o.status === "yes" && o.name && F[o.feature] &&
          count[low(o.name)].size === 1 && !giveaway(o.name, o.vendor, o.product));
        if (!pool.length) return null;
        const o = one(pool), v = vById(o.vendor), f = F[o.feature];
        const opts = options(v.name, V.filter(x => x.id !== v.id).map(x => x.name), 4);
        return opts && { key: "vt-" + o.vendor + o.feature, prompt: "Which company uses the name “" + o.name + "” for its " + f.technical[0].toLowerCase() + " (" + f.plain[0].toLowerCase() + ")?", options: opts,
          why: v.name + " calls it “" + o.name + "”." + (o.note ? " " + o.note + "." : ""),
          links: [{ href: "matrix.html?f=" + o.feature, text: "Compare all vendors" }].concat(o.source ? [{ href: o.source, text: "Source", ext: true }] : []),
          meta: verified(o.asOf) };
      },
      euAvailable() {
        const pool = O.filter(o => o.confidence === "verified" && o.status === "yes" && o.name && o.eu && F[o.feature]);
        const notYet = pool.filter(o => o.eu !== "yes");
        if (!pool.length) return null;
        const o = notYet.length && rng() < 0.5 ? one(notYet) : one(pool), v = vById(o.vendor);
        const yes = o.eu === "yes";
        return { key: "eu-" + o.vendor + o.feature, prompt: "Can you use " + v.name + "'s “" + o.name + "” in the EU/EEA today?",
          options: [{ label: "Yes", correct: yes }, { label: "No, or only partly", correct: !yes }],
          why: (yes ? "Yes, it is available in the EU/EEA." : "No, or only partly: it is marked " + (o.eu === "delayed" ? "delayed" : "not available") + " in the EU/EEA.") + (o.note ? " " + o.note + "." : ""),
          links: [{ href: "matrix.html?f=" + o.feature, text: "Compare all vendors" }].concat(o.source ? [{ href: o.source, text: "Source", ext: true }] : []),
          meta: verified(o.asOf) };
      }
    };
    const LEVELS = {
      beginner: ["plainWhich", "plainWhich", "plainGroup"],
      intermediate: ["techToPlain", "productVendor", "productVendor", "formerName"],
      advanced: ["definition", "vendorTerm", "vendorTerm", "euAvailable"]
    };

    function puzzle(pz, level) {
      const ids = pz.slots.flat().concat(pz.wrong);
      if (!ids.every(id => F[id])) return null; // feature removed from catalog: skip the puzzle
      const right = pz.slots.map(s => s[0]);
      return { kind: "puzzle", key: "pz-" + pz.id, level, task: pz.task, slots: pz.slots, pick: pz.slots.length,
        blocks: shuffle(right.concat(pz.wrong)), why: pz.why, reviewed: pz.reviewed,
        meta: pz.reviewed ? "Puzzle reviewed by the site owner, own analysis" : "Draft puzzle, not yet reviewed" };
    }

    function round(level) {
      const meta = W.QUIZ_META || { roundSize: 8, puzzlesPerRound: 2 };
      const pz = shuffle((W.PUZZLES || []).filter(p => p.level === level)).map(p => puzzle(p, level)).filter(Boolean).slice(0, meta.puzzlesPerRound);
      const qs = [], keys = new Set(), gens = LEVELS[level];
      for (let tries = 0; qs.length < meta.roundSize - pz.length && tries < 200; tries++) {
        const q = GEN[one(gens)]();
        if (q && !keys.has(q.key)) { keys.add(q.key); q.kind = "mc"; q.level = level; qs.push(q); }
      }
      // Puzzles at positions 4 and 8, so the round starts with a quick question.
      const out = qs.slice();
      pz.forEach((p, i) => out.splice(Math.min(out.length, i === 0 ? 3 : out.length), 0, p));
      return out;
    }
    return { round, GEN, LEVELS };
  }

  // True when a name contains the vendor's or product's own name (the question would answer itself).
  function giveaway(name, vendorId, productId) {
    const v = vById(vendorId) || {}, p = pById(productId) || {};
    const n = low(name);
    return [v.name, v.product, p.name].concat(v.formerNames || [], p.formerNames || [])
      .filter(Boolean).some(x => n.includes(low(x).split(/[\s(]/)[0]));
  }

  // Score a puzzle answer: each slot is filled by at most one picked block.
  function scorePuzzle(q, picked) {
    const left = picked.slice(), ok = [], missed = [];
    q.slots.forEach(slot => {
      const i = left.findIndex(id => slot.includes(id));
      if (i >= 0) ok.push(left.splice(i, 1)[0]); else missed.push(slot[0]);
    });
    return { ok, wrong: left, missed, points: ok.length / q.slots.length };
  }

  return { make, scorePuzzle, giveaway };
})();

// ---------------- Page UI ----------------
(function () {
  if (typeof document === "undefined" || !document.getElementById("quiz")) return;
  Site.nav("quiz.html");
  const F = window.FEATURES, el = Site.el, root = document.getElementById("quiz");
  const LV = [["beginner", "Beginner", "What AI features do, in plain words."],
    ["intermediate", "Intermediate", "The terms, and which company makes which product."],
    ["advanced", "Advanced", "How it works under the hood, and who offers what today."]];
  let state = null;

  function start() {
    root.innerHTML = "";
    const box = el("div", "qz-levels");
    LV.forEach(([id, name, text], i) => {
      const b = el("button", "qz-level"); b.type = "button";
      b.appendChild(el("span", "qz-stars", "●".repeat(i + 1) + "○".repeat(2 - i)));
      b.appendChild(el("b", "", name)); b.appendChild(el("span", "", text));
      b.onclick = () => play(id); box.appendChild(b);
    });
    root.appendChild(box);
  }

  function play(level) {
    state = { level, qs: Quiz.make().round(level), i: 0, score: 0 };
    show();
  }

  function header(q) {
    const h = el("div", "qz-top");
    h.appendChild(el("span", "", LV.find(l => l[0] === state.level)[1] + " · question " + (state.i + 1) + " of " + state.qs.length));
    h.appendChild(el("span", "", "Score " + fmt(state.score)));
    const bar = el("div", "qz-bar"), fill = el("div"); fill.style.width = (100 * state.i / state.qs.length) + "%"; bar.appendChild(fill);
    const wrap = el("div"); wrap.appendChild(h); wrap.appendChild(bar); return wrap;
  }
  const fmt = n => String(Math.round(n * 10) / 10);

  function show() {
    const q = state.qs[state.i];
    root.innerHTML = "";
    if (!q) return finish();
    root.appendChild(header(q));
    const card = el("div", "qz-card"); root.appendChild(card);
    (q.kind === "puzzle" ? puzzle : mc)(q, card);
  }

  function mc(q, card) {
    card.appendChild(el("div", "qz-kind", "Multiple choice"));
    card.appendChild(el("h2", "", q.prompt));
    if (q.quote) card.appendChild(el("blockquote", "qz-quote", q.quote));
    const list = el("div", "qz-opts" + (q.long ? " long" : ""));
    q.options.forEach(o => {
      const b = el("button", "qz-opt", o.label); b.type = "button";
      b.onclick = () => {
        [...list.children].forEach((c, i) => { c.disabled = true; if (q.options[i].correct) c.classList.add("right"); });
        if (!o.correct) b.classList.add("wrong");
        explain(card, q, o.correct ? 1 : 0);
      };
      list.appendChild(b);
    });
    card.appendChild(list);
  }

  function puzzle(q, card) {
    const beginner = state.level === "beginner";
    card.appendChild(el("div", "qz-kind", "Block puzzle"));
    card.appendChild(el("h2", "", q.task));
    card.appendChild(el("p", "qz-hint", "Pick the " + q.pick + " building blocks this needs. (The AI model itself is always included.)"));
    const picked = [], grid = el("div", "qz-blocks"), tray = el("div", "qz-tray");
    const check = el("button", "qz-next", "Check my answer"); check.type = "button"; check.disabled = true;
    function drawTray() {
      tray.innerHTML = ""; tray.appendChild(el("span", "qz-tray-l", "Your solution:"));
      if (!picked.length) tray.appendChild(el("span", "qz-empty", "nothing picked yet"));
      picked.forEach((id, i) => { if (i) tray.appendChild(el("span", "qz-plus", "+")); tray.appendChild(el("span", "qz-chip", label(id, beginner)[0])); });
      check.disabled = picked.length !== q.pick;
    }
    q.blocks.forEach(id => {
      const [t, s] = label(id, beginner), b = el("button", "qz-block"); b.type = "button"; b.dataset.id = id;
      b.appendChild(el("b", "", t)); b.appendChild(el("small", "", s));
      b.onclick = () => {
        const i = picked.indexOf(id);
        if (i >= 0) picked.splice(i, 1); else if (picked.length < q.pick) picked.push(id); else return;
        b.classList.toggle("on", picked.includes(id)); drawTray();
      };
      grid.appendChild(b);
    });
    card.appendChild(grid); card.appendChild(tray); card.appendChild(check); drawTray();
    check.onclick = () => {
      const r = Quiz.scorePuzzle(q, picked);
      [...grid.children].forEach(b => {
        b.disabled = true; b.classList.remove("on"); const id = b.dataset.id;
        if (r.ok.includes(id)) b.classList.add("right"); else if (r.wrong.includes(id)) b.classList.add("wrong");
        else if (r.missed.includes(id)) b.classList.add("missed");
      });
      check.remove();
      explain(card, q, r.points, (r.points < 1 ? "Missed: " + r.missed.map(id => label(id, beginner)[0]).join(", ") + "." : ""), r.ok.length + " of " + q.pick + " blocks");
    };
  }

  const label = (id, plain) => plain ? [F[id].plain[0], F[id].plain[1]] : [F[id].technical[0], F[id].plain[0]];

  function explain(card, q, points, extra, part) {
    state.score += points;
    const box = el("div", "qz-why " + (points === 1 ? "good" : points > 0 ? "half" : "bad"));
    box.appendChild(el("b", "", points === 1 ? "Right! " : points > 0 ? "Partly right" + (part ? ": " + part : "") + ". " : "Not quite. "));
    if (extra) box.appendChild(document.createTextNode(extra + " "));
    box.appendChild(document.createTextNode(q.why));
    const foot = el("div", "qz-meta");
    foot.appendChild(el("span", q.reviewed === false ? "conf synthesis" : "conf", q.meta));
    (q.links || []).forEach(l => { const a = l.ext ? Site.link(l.href, l.text) : el("a", "", l.text); if (!l.ext) a.href = l.href; foot.appendChild(a); });
    if (q.kind === "puzzle") q.slots.flat().filter((id, i, a) => a.indexOf(id) === i).slice(0, 4).forEach(id => { const a = el("a", "", label(id, false)[0]); a.href = "map.html#" + id; foot.appendChild(a); });
    box.appendChild(foot);
    card.appendChild(box);
    const next = el("button", "qz-next", state.i + 1 < state.qs.length ? "Next question" : "See my score"); next.type = "button";
    next.onclick = () => { state.i++; show(); window.scrollTo({ top: 0 }); };
    card.appendChild(next); next.focus({ preventScroll: true });
  }

  function finish() {
    const n = state.qs.length, pct = state.score / n, i = LV.findIndex(l => l[0] === state.level);
    const card = el("div", "qz-card qz-end"); root.appendChild(card);
    card.appendChild(el("div", "qz-kind", LV[i][1] + " round done"));
    card.appendChild(el("div", "qz-big", fmt(state.score) + " / " + n));
    card.appendChild(el("p", "", pct >= .85 ? "Excellent. You know this level well." : pct >= .6 ? "Good going. A few gaps left to explore." : "A good start. The map explains every block in plain words."));
    const row = el("div", "cta");
    const again = el("button", "qz-next", "Play again"); again.onclick = () => play(state.level); row.appendChild(again);
    if (i < 2 && pct >= .6) { const up = el("button", "qz-next primary", "Try " + LV[i + 1][1]); up.onclick = () => play(LV[i + 1][0]); row.appendChild(up); }
    const other = el("button", "qz-next", "Pick a level"); other.onclick = start; row.appendChild(other);
    card.appendChild(row);
    const m = el("p", "meta", "New questions every round, built from this week's data. "); const a = el("a", "", "Explore the map"); a.href = "map.html"; m.appendChild(a);
    card.appendChild(m);
  }

  start();
})();
