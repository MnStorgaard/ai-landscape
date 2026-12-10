// Alternative labels for the terminology switcher ("Technical" and "Plain language").
// Vendor labels are not here: they come from each component's byVendor names in agent-architecture.js.
// Format: id: { technical: [title, subtitle], layman: [title, subtitle] }
// STATUS: all labels below are DRAFTS written by Claude on 2026-12-10, not yet reviewed by Martin.
// Technical terms aim to follow common industry usage (and Jisc where it names the concept); not checked against a source.

window.TERMS = {
  status: "draft",
  layers: {
    interfaces:   { technical: ["Interfaces", "client surfaces"],          layman: ["Where you meet it", "apps, chat, voice"] },
    triggers:     { technical: ["Triggers", "invocation"],                 layman: ["What gets it going", "you, a clock or an event"] },
    core:         { technical: ["Agent core", "orchestration"],            layman: ["The engine", "the always-on part"] },
    capabilities: { technical: ["Capabilities", "tools"],                  layman: ["What it can do", "skills and tools"] },
    reach:        { technical: ["Integrations", "data and app access"],    layman: ["What it can reach", "your data and apps"] },
    runtime:      { technical: ["Runtime", "execution environment"],       layman: ["Where it runs", "cloud or your computer"] }
  },
  components: {
    chat:  { technical: ["Client applications", "web, mobile, desktop"],        layman: ["The app you type in", "phone, laptop, web"] },
    msg:   { technical: ["Channel integrations", "chat bots, SMS gateway"],     layman: ["Messages you already use", "Slack, Teams, text"] },
    voice: { technical: ["Speech interface", "real-time speech-to-speech"],     layman: ["Talk to it", "like a phone call"] },
    appr:  { technical: ["Human-in-the-loop approval", "action gating"],        layman: ["Asks you first", "before anything important"] },
    ask:   { technical: ["On-demand invocation", "user-initiated task"],        layman: ["You give it a job", "it keeps going after you leave"] },
    sched: { technical: ["Scheduled execution", "time-based trigger"],          layman: ["Runs on a timetable", "e.g. every Monday 08:00"] },
    event: { technical: ["Event-driven trigger", "webhooks, listeners"],        layman: ["Reacts when something happens", "e.g. a new email"] },
    pro:   { technical: ["Proactive agency", "self-initiated tasks"],           layman: ["Takes initiative", "acts without being asked"] },
    model: { technical: ["Foundation model (LLM)", "reasoning and generation"], layman: ["The brain", "understands and writes"] },
    loop:  { technical: ["Agent loop", "plan, act, observe"],                   layman: ["Works step by step", "plans, does, checks"] },
    mem:   { technical: ["Persistent memory", "long-term user context"],        layman: ["Remembers you", "your preferences and history"] },
    pol:   { technical: ["Guardrails and authorization", "policy enforcement"], layman: ["House rules", "what it is allowed to do"] },
    res:   { technical: ["Deep research", "multi-step retrieval and synthesis"], layman: ["Researches for you", "reports with sources"] },
    brow:  { technical: ["Browser automation", "web agent"],                    layman: ["Uses websites for you", "clicks, fills in forms"] },
    cu:    { technical: ["Computer use", "GUI automation"],                     layman: ["Uses your programs", "like a person at the keyboard"] },
    code:  { technical: ["Code execution", "sandboxed interpreter, file output"], layman: ["Makes files, does the maths", "documents, spreadsheets"] },
    skill: { technical: ["Agent skills", "packaged instructions and scripts"],  layman: ["Learned routines", "reusable how-tos"] },
    mcp:   { technical: ["Connectors / MCP", "Model Context Protocol"],         layman: ["Plugs into your apps", "email, calendar, CRM"] },
    apps:  { technical: ["External data sources", "SaaS APIs via OAuth"],       layman: ["Your stuff", "mail, calendar, files"] },
    cloud: { technical: ["Cloud runtime", "hosted sandbox VM"],                 layman: ["Works in the cloud", "even when your PC is off"] },
    local: { technical: ["Local runtime", "on-device agent"],                   layman: ["Works on your computer", "your files and programs"] }
  }
};
