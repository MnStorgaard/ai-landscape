// Labels for the map's rows (layers) in the terminology switcher.
// Block labels (technical and plain) now live in data/catalog.js FEATURES.
// STATUS: drafts written by Claude on 2026-12-10, not yet reviewed by Martin.

window.TERMS = {
  status: "draft",
  layers: {
    interfaces: {"technical":["Interfaces","client surfaces"],"layman":["Where you meet it","apps, chat, voice"]},
    triggers: {"technical":["Triggers","invocation"],"layman":["What gets it going","you, a clock or an event"]},
    core: {"technical":["Agent core","orchestration"],"layman":["The engine","the always-on part"]},
    capabilities: {"technical":["Capabilities","tools"],"layman":["What it can do","skills and tools"]},
    reach: {"technical":["Integrations","data and app access"],"layman":["What it can reach","your data and apps"]},
    runtime: {"technical":["Runtime","execution environment"],"layman":["Where it runs","cloud or your computer"]}
  },
  components: {}
};
