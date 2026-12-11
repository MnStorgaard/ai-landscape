// Safety check for the quiz page. Run: node tools/check-quiz.js
// Checks the hand-written questions, then plays many random rounds: exactly one right answer per question,
// no duplicate options, every question has a source link, confidence and date.
const fs = require("fs"), vm = require("vm"), path = require("path");
const root = path.join(__dirname, ".."), errors = [];
const ctx = { window: {} }; ctx.window.window = ctx.window; vm.createContext(ctx);
for (const f of ["data/catalog.js", "data/quiz.js", "data/quiz-sources.js", "quiz.js"]) vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f });
const W = ctx.window;
const LEVELS = ["beginner", "intermediate", "advanced", "expert", "guru"], seen = new Set();
(W.QUESTIONS || []).forEach(q => {
  const at = "Question " + q.id + ": ";
  if (seen.has(q.id)) errors.push(at + "duplicate id"); seen.add(q.id);
  if (!LEVELS.includes(q.level)) errors.push(at + "bad level");
  if (!["everyday", "how", "myth", "history", "wise"].includes(q.theme)) errors.push(at + "bad theme");
  if (!(q.right && q.wrong && q.wrong.length === 3)) errors.push(at + "needs 1 right and 3 wrong answers");
  else if (new Set([q.right].concat(q.wrong).map(s => s.toLowerCase())).size !== 4) errors.push(at + "duplicate options");
  if (!q.source || !/^https?:\/\/\S+$/.test(q.source.url) || !q.source.name) errors.push(at + "source missing");
  if (!["verified", "reported", "synthesis"].includes(q.confidence) || !/^\d{4}-\d{2}-\d{2}$/.test(q.asOf)) errors.push(at + "confidence/asOf");
  if (!q.why) errors.push(at + "no explanation");
  // Three independent sources (different publishers) that agree on the answer.
  const S = (W.QUIZ_SOURCES || {})[q.id] || [];
  if (S.length < 3) errors.push(at + "needs 3 sources, has " + S.length);
  const host = u => { try { if (/arxiv\.org/.test(u)) return u; return new URL(u).hostname.replace(/^www\./, "").split(".").slice(-2).join("."); } catch (e) { return "?"; } };
  if (new Set(S.map(s => host(s.url))).size !== S.length) errors.push(at + "two sources from the same publisher");
  // Giveaways: the right answer stands out by length, or only some options carry a year or a hint in brackets.
  if (q.right && q.wrong) {
    const longestWrong = Math.max(...q.wrong.map(w => w.length));
    if (q.right.length > longestWrong * 1.15) errors.push(at + "right answer is clearly the longest");
    const opts = [q.right].concat(q.wrong), yr = o => /\b(1[89]|20)\d\d\b/.test(o), br = o => /[()]/.test(o);
    if (opts.some(yr) && !opts.every(yr)) errors.push(at + "only some options contain a year");
    if (opts.some(br) && !opts.every(br)) errors.push(at + "only some options contain brackets");
  }
});
const longest = (W.QUESTIONS || []).filter(q => q.right.length > Math.max(...q.wrong.map(w => w.length))).length;
if (longest > W.QUESTIONS.length * 0.4) errors.push("Right answer is the longest option in " + longest + " of " + W.QUESTIONS.length + " questions (max 40%)");
(W.PUZZLES || []).forEach(p => {
  const right = p.slots.flat();
  right.concat(p.wrong).forEach(id => { if (!W.FEATURES[id]) errors.push("Puzzle " + p.id + ": unknown feature " + id + " (puzzle will be skipped)"); });
  right.forEach(id => { if (p.wrong.includes(id)) errors.push("Puzzle " + p.id + ": " + id + " is both right and wrong"); });
});
for (const level of LEVELS) {
  for (let r = 0; r < 200; r++) {
    const round = W.Quiz.make().round(level);
    const want = Math.min(W.QUIZ_META.roundSize, W.QUESTIONS.filter(q => q.level === level).length);
    if (round.length !== want) errors.push(level + ": round has " + round.length + " questions");
    if (new Set(round.map(q => q.key)).size !== round.length) errors.push(level + ": repeated question in a round");
    round.filter(q => q.kind === "mc").forEach(q => {
      if (q.options.filter(o => o.correct).length !== 1) errors.push(q.key + ": not exactly one right answer");
    });
  }
}
const uniq = [...new Set(errors)];
if (uniq.length) { console.log(uniq.slice(0, 30).join("\n")); process.exit(1); }
console.log("Quiz OK: " + W.QUESTIONS.length + " questions, " + W.PUZZLES.length + " puzzles");
