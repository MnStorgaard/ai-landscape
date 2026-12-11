// Safety check for the quiz page. Run: node tools/check-quiz.js
// Checks the hand-written questions and puzzles, then plays many random rounds and checks every question:
// exactly one right answer, no duplicate options, links to existing Dictionary terms and sources.
const fs = require("fs"), vm = require("vm"), path = require("path");
const root = path.join(__dirname, ".."), errors = [];
const ctx = { window: {} }; ctx.window.window = ctx.window; vm.createContext(ctx);
for (const f of ["data/catalog.js", "data/dictionary.js", "data/quiz.js", "quiz.js"]) vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f });
const W = ctx.window, terms = new Set((W.DICTIONARY || []).map(d => d.id)), sources = W.DICTIONARY_META.sources;
const LEVELS = ["beginner", "intermediate", "advanced"], seen = new Set();
(W.QUESTIONS || []).forEach(q => {
  const at = "Question " + q.id + ": ";
  if (seen.has(q.id)) errors.push(at + "duplicate id"); seen.add(q.id);
  if (!LEVELS.includes(q.level)) errors.push(at + "bad level");
  if (!["difference", "tool", "myth"].includes(q.type)) errors.push(at + "bad type");
  if (q.type === "myth" ? typeof q.fact !== "boolean" : !(q.right && q.wrong && q.wrong.length >= 2)) errors.push(at + "answers missing");
  if (q.type !== "myth" && new Set([q.right].concat(q.wrong).map(s => s.toLowerCase())).size !== q.wrong.length + 1) errors.push(at + "duplicate options");
  if (!terms.has(q.term)) errors.push(at + "unknown Dictionary term " + q.term);
  if (!sources[q.source]) errors.push(at + "unknown source " + q.source);
  if (!["verified", "reported", "synthesis"].includes(q.confidence) || !/^\d{4}-\d{2}-\d{2}$/.test(q.asOf)) errors.push(at + "confidence/asOf");
  if (!q.why) errors.push(at + "no explanation");
});
(W.PUZZLES || []).forEach(p => {
  const right = p.slots.flat();
  right.concat(p.wrong).forEach(id => { if (!W.FEATURES[id]) errors.push("Puzzle " + p.id + ": unknown feature " + id + " (puzzle will be skipped)"); });
  right.forEach(id => { if (p.wrong.includes(id)) errors.push("Puzzle " + p.id + ": " + id + " is both right and wrong"); });
});
for (const level of LEVELS) {
  for (let r = 0; r < 200; r++) {
    const round = W.Quiz.make().round(level);
    if (round.length !== W.QUIZ_META.roundSize) errors.push(level + ": round has " + round.length + " questions");
    if (new Set(round.map(q => q.key)).size !== round.length) errors.push(level + ": repeated question in a round");
    round.filter(q => q.kind === "mc").forEach(q => {
      if (q.options.filter(o => o.correct).length !== 1) errors.push(q.key + ": not exactly one right answer");
    });
  }
}
const uniq = [...new Set(errors)];
if (uniq.length) { console.log(uniq.slice(0, 30).join("\n")); process.exit(1); }
console.log("Quiz OK: " + W.QUESTIONS.length + " questions, " + W.PUZZLES.length + " puzzles");
