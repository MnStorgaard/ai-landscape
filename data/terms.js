// Labels for the map's rows (layers) in the terminology switcher.
// Block labels (technical and plain) live in data/catalog.js FEATURES.
// STATUS: drafts written by Claude on 2026-12-10, not yet reviewed by Martin.

window.TERMS = {
  status: "draft",
  layers: {
    interfaces: {"technical":["Interfaces","client surfaces"],"layman":["Where you meet it","apps, chat, voice"]},
    triggers: {"technical":["Triggers","invocation"],"layman":["What gets it going","you, a clock or an event"]},
    core: {"technical":["Core","model and orchestration"],"layman":["The engine","thinks, plans, remembers"]},
    know: {"technical":["Retrieval","search and analysis"],"layman":["Finding things out","web, files, reports"]},
    make: {"technical":["Generation","content and code"],"layman":["Making things","text, images, video, code"]},
    act: {"technical":["Actions","agentic tools"],"layman":["Doing things for you","websites and programs"]},
    organise: {"technical":["Workspaces","context and customisation"],"layman":["Organise and reuse","projects, routines"]},
    reach: {"technical":["Integrations","data and app access"],"layman":["What it can reach","your data and apps"]},
    runtime: {"technical":["Runtime","execution environment"],"layman":["Where it runs","cloud or your computer"]}
  },
  components: {}
};
