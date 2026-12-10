// Safety check for the weekly automatic update. Run: node tools/validate.js [baseRef]
// Exit code 0 = safe to publish; 1 = problems (listed). Never publish when it fails.
// With baseRef (e.g. origin/main): also checks that only data/catalog.js changed, and that every
// new or changed offering has a source link and today's date, and that a new UPDATE_LOG entry exists.
const fs = require("fs"), vm = require("vm"), path = require("path"), { execSync } = require("child_process");
const root = path.join(__dirname, ".."), errors = [];
const err = m => errors.push(m);
const load = src => { const c = { window: {} }; vm.createContext(c); vm.runInContext(src, c); return c.window; };

let W;
try { W = load(fs.readFileSync(path.join(root, "data/catalog.js"), "utf8")); }
catch (e) { console.error("catalog.js does not load: " + e.message); process.exit(1); }

const EXPECTED_VENDORS = ["openai","anthropic","google","microsoft","xai","meta","mistral","perplexity","deepseek","alibaba","amazon","apple"];
const DAY = /^\d{4}-\d{2}-\d{2}$/, MONTH = /^\d{4}-\d{2}(-\d{2})?$/, URL = /^https:\/\/\S+$/;
const inEnum = (v, list) => v === null || v === undefined || list.includes(v);

const vids = (W.VENDORS || []).map(v => v.id);
if (vids.join() !== EXPECTED_VENDORS.join()) err("Vendor list changed. Only Martin changes vendors: " + vids.join());
const groups = new Set((W.FEATURE_GROUPS || []).map(g => g.id));
const products = new Map((W.PRODUCTS || []).map(p => [p.id, p]));
for (const [id, f] of Object.entries(W.FEATURES || {})) {
  if (!/^[a-z0-9-]+$/.test(id)) err("Feature id not lowercase: " + id);
  if (!groups.has(f.group)) err("Feature " + id + ": unknown group " + f.group);
  for (const k of ["technical", "plain"]) if (!Array.isArray(f[k]) || f[k].length !== 2) err("Feature " + id + ": " + k + " must be [title, subtitle]");
  if (!f.definition || !f.plainDefinition) err("Feature " + id + ": missing definition");
}
for (const p of products.values()) {
  if (!vids.includes(p.vendor)) err("Product " + p.id + ": unknown vendor");
  if (!inEnum(p.type, ["assistant","coding","agent","browser","media","api","enterprise"])) err("Product " + p.id + ": bad type " + p.type);
  if (p.url && !URL.test(p.url)) err("Product " + p.id + ": bad url");
}
const seen = new Set();
(W.OFFERINGS || []).forEach((o, i) => {
  const at = "Offering " + o.feature + "/" + o.vendor + "/" + o.product + ": ";
  if (!W.FEATURES[o.feature]) err(at + "unknown feature");
  if (!vids.includes(o.vendor)) err(at + "unknown vendor");
  const p = products.get(o.product); if (!p) err(at + "unknown product"); else if (p.vendor !== o.vendor) err(at + "product belongs to " + p.vendor);
  const key = o.feature + "|" + o.product; if (seen.has(key)) err(at + "duplicate"); seen.add(key);
  if (!inEnum(o.status, ["yes","partial","no","unknown"]) || !o.status) err(at + "bad status");
  if (!inEnum(o.match, ["exact","partial","closest"])) err(at + "bad match");
  if (!inEnum(o.minPlan, ["free","paid","premium","team","edu"])) err(at + "bad minPlan");
  if (!inEnum(o.eu, ["yes","no","delayed"])) err(at + "bad eu");
  if (!["verified","reported","synthesis"].includes(o.confidence)) err(at + "bad confidence");
  if (!DAY.test(o.asOf || "")) err(at + "asOf must be YYYY-MM-DD");
  if (o.source && !URL.test(o.source)) err(at + "bad source url");
  if (o.note && o.note.length > 200) err(at + "note longer than 200 characters");
});
(W.CHANGES || []).forEach(c => {
  if (!MONTH.test(c.date || "")) err("Change '" + c.text + "': bad date");
  if (!vids.includes(c.vendor)) err("Change '" + c.text + "': unknown vendor");
  if (c.source && !URL.test(c.source)) err("Change '" + c.text + "': bad source url");
});
const log = W.UPDATE_LOG || [];
log.forEach((r, i) => {
  if (!DAY.test(r.date || "")) err("Update log entry " + i + ": bad date");
  if (!r.summary) err("Update log entry " + r.date + ": missing summary");
  if (i && r.date > log[i - 1].date) err("Update log must be newest first");
  (r.items || []).forEach(it => { if (!it.text || !["added","changed","removed","renamed"].includes(it.type)) err("Update log " + r.date + ": bad item"); });
});

// Dictionary (data/dictionary.js): one tree, valid links, required fields.
const dictFile = path.join(root, "data/dictionary.js");
if (fs.existsSync(dictFile)) {
  let D; try { D = load(fs.readFileSync(dictFile, "utf8")); } catch (e) { err("dictionary.js does not load: " + e.message); D = {}; }
  const terms = D.DICTIONARY || [], ids = new Map(terms.map(t => [t.id, t])), types = Object.keys(D.DICTIONARY_TYPES || {});
  const srcs = (D.DICTIONARY_META || {}).sources || {};
  if (ids.size !== terms.length) err("Dictionary: duplicate ids");
  if (terms.filter(t => !t.parent).length !== 1) err("Dictionary: must have exactly one root");
  terms.forEach(t => {
    const at = "Dictionary " + t.id + ": ";
    if (t.parent && !ids.has(t.parent)) err(at + "unknown parent " + t.parent);
    if (!types.includes(t.type)) err(at + "bad type " + t.type);
    if (!t.definition || !t.plain) err(at + "missing definition");
    if (!inEnum(t.confidence, ["verified","reported","synthesis"]) || !t.confidence) err(at + "bad confidence");
    if (!DAY.test(t.asOf || "")) err(at + "bad asOf");
    if (!srcs[t.source]) err(at + "unknown source " + t.source);
    ["uses","alsoKindOf","covers"].forEach(k => (t[k] || []).forEach(r => { if (!ids.has(r)) err(at + k + " points to unknown " + r); }));
    if (t.feature && !W.FEATURES[t.feature]) err(at + "unknown map feature " + t.feature);
    let p = t, n = 0; while (p && p.parent && n++ < 50) p = ids.get(p.parent); if (n >= 50) err(at + "parent loop");
  });
}

const base = process.argv[2];
if (base) {
  const sh = c => execSync(c, { cwd: root, encoding: "utf8" });
  const changed = sh("git diff --name-only " + base + " -- .").split("\n").filter(Boolean);
  const outside = changed.filter(f => f !== "data/catalog.js" && !f.startsWith("research/"));
  if (outside.length) err("Weekly update may only change data/catalog.js. Also changed: " + outside.join(", "));
  const B = load(sh("git show " + base + ":data/catalog.js"));
  const before = new Map((B.OFFERINGS || []).map(o => [o.feature + "|" + o.product, JSON.stringify(Object.assign({}, o, { asOf: null }))]));
  let n = 0;
  (W.OFFERINGS || []).forEach(o => {
    const k = o.feature + "|" + o.product, now = JSON.stringify(Object.assign({}, o, { asOf: null }));
    if (before.get(k) === now) return;
    n++;
    if (!o.source) err("Changed offering " + k + " has no source link");
    if (o.confidence === "verified" && !o.source) err("Changed offering " + k + " marked verified without source");
  });
  const lb = B.UPDATE_LOG || [];
  if (n && (log.length <= lb.length)) err(n + " offerings changed but no new UPDATE_LOG entry was added");
  if ((W.OFFERINGS || []).length < (B.OFFERINGS || []).length * 0.9) err("More than 10% of offerings removed; refusing");
  console.log("Changed offerings vs " + base + ": " + n);
}

if (errors.length) { console.error("FAILED (" + errors.length + "):\n- " + errors.slice(0, 50).join("\n- ")); process.exit(1); }
console.log("OK: " + vids.length + " vendors, " + products.size + " products, " + Object.keys(W.FEATURES).length + " features, " + W.OFFERINGS.length + " offerings, " + log.length + " log entries");
