// Safety check for the quiz page. Run: node tools/check-quiz.js
// Plays many random rounds on the current data and checks every question is well-formed:
// exactly one right answer, no duplicate options, puzzles use known features and never list a right block as wrong.
const fs = require("fs"), vm = require("vm"), path = require("path");
const root = path.join(__dirname, ".."), errors = [];
const ctx = { window: {} }; ctx.window.window = ctx.window; vm.createContext(ctx);
for (const f of ["data/catalog.js", "data/quiz.js", "quiz.js"]) vm.runInContext(fs.readFileSync(path.join(root, f), "utf8").replace(/^window\./gm, "window."), ctx, { filename: f });
const W = ctx.window, Q = W.Quiz;
(W.PUZZLES || []).forEach(p => {
  const right = p.slots.flat();
  right.concat(p.wrong).forEach(id => { if (!W.FEATURES[id]) errors.push("Puzzle " + p.id + ": unknown feature " + id + " (puzzle will be skipped)"); });
  right.forEach(id => { if (p.wrong.includes(id)) errors.push("Puzzle " + p.id + ": " + id + " is both right and wrong"); });
  if (new Set(right).size !== right.length) errors.push("Puzzle " + p.id + ": a block is in two slots");
});
const counts = {};
for (const level of ["beginner", "intermediate", "advanced"]) {
  for (let r = 0; r < 300; r++) {
    const round = Q.make().round(level);
    if (round.length !== W.QUIZ_META.roundSize) errors.push(level + ": round has " + round.length + " questions");
    round.forEach(q => {
      counts[q.key.split("-")[0]] = (counts[q.key.split("-")[0]] || 0) + 1;
      if (q.kind !== "mc") return;
      const labels = q.options.map(o => String(o.label).toLowerCase().trim());
      if (q.options.filter(o => o.correct).length !== 1) errors.push(q.key + ": not exactly one right answer");
      if (new Set(labels).size !== labels.length) errors.push(q.key + ": duplicate options");
      if (labels.some(l => !l || l === "undefined" || l === "null")) errors.push(q.key + ": empty option");
      if (!q.why || /undefined|null/.test(q.why + q.prompt)) errors.push(q.key + ": broken text");
    });
  }
}
const uniq = [...new Set(errors)];
console.log("Question types seen:", JSON.stringify(counts));
if (uniq.length) { console.log(uniq.slice(0, 30).join("\n")); process.exit(1); }
console.log("Quiz OK");
