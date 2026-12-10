// BETA ONLY. Corrections and extra fields layered on top of ../data/catalog.js, so the live site is untouched.
// Loaded right after the catalog. If a correction is approved for the live site, move it into data/catalog.js
// and delete it here. Every corrected record was rechecked against its source on the date in asOf.
//
// Extra fields used only by the beta:
//   dk:       "yes" | "no" | "rollout" | null   availability in Denmark (null = not checked separately)
//   markets:  short text naming where it IS available, when that is a selected list
(function () {
  const O = window.OFFERINGS || [], P = window.PRODUCTS || [], F = window.FEATURES || {};
  const find = (feature, product) => O.find(o => o.feature === feature && o.product === product);
  const set = (o, fields) => { if (o) Object.assign(o, fields); };
  const DOTS_SRC = "https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/";
  const ALEXA_SRC = "https://www.aboutamazon.com/news/devices/alexa-plus-international-launch";
  const ALEXA_MARKETS = "US, CA, MX, BR, UK, DE, AT, FR, ES, IT, AU, IN, JP (Amazon, updated 28 Oct 2026). Denmark not listed.";

  // AL-01 · OpenAI dots, Proactive agency: base dots experience now on Plus, incl. EEA (OpenAI, 2 Dec 2026).
  set(find("pro", "dots"), { minPlan: "paid", eu: "yes", dk: "yes", confidence: "verified", asOf: "2026-12-10", source: DOTS_SRC,
    note: "Since 2 Dec 2026 on Plus, Pro and Business, incl. EEA, UK and Switzerland. History: launched 29 Sep 2026 for Pro and Business Premium only, not in the EEA." });
  // Channels are scoped separately: not every channel came with the expansion.
  set(find("msg", "dots"), { name: "dots in ChatGPT and Slack", status: "partial", minPlan: "paid", eu: "yes", dk: "yes", confidence: "verified", asOf: "2026-12-10", source: DOTS_SRC,
    note: "ChatGPT and Slack on Plus incl. EEA since 2 Dec 2026. Texting via iMessage/RCS only for eligible Pro users; dot email address 'soon'." });
  set(find("cloud", "dots"), { note: "Each dot has its own cloud computer. Plan and EU not rechecked after the 2 Dec 2026 expansion." });
  set(P.find(p => p.id === "dots"), { note: "Launched 29 Sep 2026 for Pro and Business Premium; on Plus and in the EEA since 2 Dec 2026" });

  // AL-01 · Amazon Alexa+: replace blanket "EU yes" with supported markets. Denmark is not a launch market.
  O.filter(o => o.product === "alexa-plus").forEach(o => { if (o.status !== "no") { o.dk = "no"; o.markets = ALEXA_MARKETS; } });
  set(find("chat", "alexa-plus"), { name: "Alexa app / web", eu: "partial", source: ALEXA_SRC, asOf: "2026-12-10",
    note: "Alexa app in launch markets; web access 'depending on location'. Free text chat without Prime described for the US only. Elsewhere in the EU €22.99/month without Prime (DE, AT, FR, ES, IT). Not launched in Denmark." });
  ["voice", "ask", "sched", "mem", "files"].forEach(f => { const o = find(f, "alexa-plus"); if (o && o.eu === "yes") o.eu = "partial"; });

  // AL-01 · Alibaba Qwen app, Video generation: in-app availability not established; Wan models are tracked separately.
  set(find("video", "qwen"), { name: null, status: "unknown", match: null, minPlan: null, confidence: "synthesis", asOf: "2026-12-10",
    note: "No source found that the Qwen app itself makes videos. Alibaba's Wan video models exist: see Wan under related products." });

  // AL-07 · Plain-language labels that keep the meaning (beta wording, draft).
  if (F.skill) F.skill.plain = ["Reusable instructions and tools", "how-tos it loads when a task matches"];
  if (F.mcp) F.mcp.plain = ["Connects to your apps", "via connectors; MCP is a standard for connecting tools"];
  if (F.apps) F.apps.plain = ["Your apps and data", "mail, calendar, files"];

  const S = (window.CATALOG_META = window.CATALOG_META || {}).sources = (window.CATALOG_META.sources || []);
  S.push({ name: "OpenAI — Bringing dots to more people in ChatGPT (2 Dec 2026)", url: DOTS_SRC },
         { name: "Amazon — Alexa+ international launch (updated 28 Oct 2026)", url: ALEXA_SRC });
})();
