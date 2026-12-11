// Quiz page ("Do I know AI?"). Tests general practitioner knowledge of AI (Martin, 2026-12-11).
// Content is hand-written in data/quiz.js: QUESTIONS (spot the difference, pick the right tool, myth or fact)
// and PUZZLES (pick the building blocks). Each round picks random items of one level, in random order.
window.Quiz = (function () {
  const W = window, F = W.FEATURES || {};
  const KIND = { difference: "Spot the difference", tool: "Pick the right tool", myth: "Myth or fact" };

  function make(rng) {
    rng = rng || Math.random;
    const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

    function question(x) {
      const src = ((W.DICTIONARY_META || {}).sources || {})[x.source];
      const options = x.type === "myth"
        ? [{ label: "Fact", correct: x.fact === true }, { label: "Myth", correct: x.fact === false }]
        : shuffle([{ label: x.right, correct: true }].concat(x.wrong.map(w => ({ label: w, correct: false }))));
      const links = [{ href: "dictionary.html#" + x.term, text: "Look it up in the Dictionary" }];
      if (src && src.url) links.push({ href: src.url, text: "Source: " + src.name, ext: true });
      return { kind: "mc", key: "q-" + x.id, level: x.level, label: KIND[x.type], prompt: x.q, statement: x.type === "myth",
        options, long: options.some(o => o.label.length > 60), why: x.why, links,
        meta: { verified: "Checked against a primary source", reported: "Widely reported", synthesis: "Own analysis" }[x.confidence] + ", " + x.asOf,
        reviewed: x.reviewed };
    }

    function puzzle(pz, level) {
      const ids = pz.slots.flat().concat(pz.wrong);
      if (!ids.every(id => F[id])) return null; // feature removed from catalog: skip the puzzle
      const right = pz.slots.map(s => s[0]);
      return { kind: "puzzle", key: "pz-" + pz.id, level, task: pz.task, slots: pz.slots, pick: pz.slots.length,
        blocks: shuffle(right.concat(pz.wrong)), why: pz.why, reviewed: pz.reviewed,
        meta: pz.reviewed ? "Puzzle reviewed by the site owner, own analysis" : "Draft puzzle, not yet reviewed" };
    }

    function round(level) {
      const meta = W.QUIZ_META || { roundSize: 10, puzzlesPerRound: 2 };
      const pz = shuffle((W.PUZZLES || []).filter(p => p.level === level)).map(p => puzzle(p, level)).filter(Boolean).slice(0, meta.puzzlesPerRound);
      const qs = shuffle((W.QUESTIONS || []).filter(x => x.level === level)).slice(0, meta.roundSize - pz.length).map(question);
      return shuffle(qs.concat(pz));
    }
    return { round };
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

  return { make, scorePuzzle };
})();

// ---------------- Page UI ----------------
(function () {
  if (typeof document === "undefined" || !document.getElementById("quiz")) return;
  Site.nav("quiz.html");
  const F = window.FEATURES, el = Site.el, root = document.getElementById("quiz");
  const LV = [["beginner", "Beginner", "The basics every AI user should know."],
    ["intermediate", "Intermediate", "Key concepts, and picking the right feature for a job."],
    ["advanced", "Advanced", "How it works, risks, and building with AI."]];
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
    card.appendChild(el("div", "qz-kind", q.label));
    if (q.statement) card.appendChild(el("blockquote", "qz-quote", "\u201C" + q.prompt + "\u201D"));
    else card.appendChild(el("h2", "", q.prompt));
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
    foot.appendChild(el("span", "conf", q.meta));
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
    card.appendChild(el("p", "", pct >= .85 ? "Excellent. You know this level well." : pct >= .6 ? "Good going. A few gaps left to explore." : "A good start. The Dictionary explains every term in plain words."));
    const row = el("div", "cta");
    const again = el("button", "qz-next", "Play again"); again.onclick = () => play(state.level); row.appendChild(again);
    if (i < 2 && pct >= .6) { const up = el("button", "qz-next primary", "Try " + LV[i + 1][1]); up.onclick = () => play(LV[i + 1][0]); row.appendChild(up); }
    const other = el("button", "qz-next", "Pick a level"); other.onclick = start; row.appendChild(other);
    card.appendChild(row);
    const m = el("p", "meta", "Questions and their order change every round. "); const a = el("a", "", "Brush up in the Dictionary"); a.href = "dictionary.html"; m.appendChild(a);
    card.appendChild(m);
  }

  start();
})();
