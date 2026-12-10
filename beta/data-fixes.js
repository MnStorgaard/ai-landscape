// BETA ONLY. Wording changes layered on top of ../data/catalog.js, loaded right after it.
// If a change is approved for the live site, move it into data/catalog.js and delete it here.
//
// The beta reads the catalog fields dk and markets (Denmark first); the live pages ignore them.
(function () {
  const F = window.FEATURES || {};
  // AL-01 corrections (dots, Alexa+ Denmark, Qwen video) moved into data/catalog.js on 2026-12-10 after a second-source check.

  // AL-07 · Plain-language labels that keep the meaning (beta wording, draft).
  if (F.skill) F.skill.plain = ["Reusable instructions and tools", "how-tos it loads when a task matches"];
  if (F.mcp) F.mcp.plain = ["Connects to your apps", "via connectors; MCP is a standard for connecting tools"];
  if (F.apps) F.apps.plain = ["Your apps and data", "mail, calendar, files"];

})();
