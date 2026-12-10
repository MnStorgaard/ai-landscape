// Map of AI assistant features: one "lens" on the catalog (data/catalog.js).
// This file holds only the map's layout: rows (layers), blocks, links between blocks, and "stories".
// Texts, terms and vendor names come from data/catalog.js (FEATURES and OFFERINGS, matched by id); model.js joins them.
// A new feature in the catalog without a block here still appears on the map: model.js places it in the
// row given by GROUP_LAYER for its feature group. Add it to COMPONENTS below to choose its place and links.
// Fields per block:
//   layer:   which row the block sits in (see LAYERS)
//   kind:    "core" | "cap" | "base"  (controls colour)
//   title, sub: fallback label if the feature has no terms
//   vendors: free-text fallback, used only when no offering exists for the block
//   links:   ids of related blocks (highlighted on click)
//   confidence, asOf: quality and date of the block's own placement and links

window.MAP_META = {
  "title": "How AI assistants work: features, links and terms",
  "asOf": "2026-12-10",
  "sources": [
    {
      "name": "Jisc National Centre for AI — Comparing the features of ChatGPT, Copilot, Claude, Gemini and Grok (snapshot 3 Dec 2026)",
      "url": "https://nationalcentreforai.jiscinvolve.org/wp/2026/12/07/comparing-the-features-of-chatgpt-copilot-claude-gemini-and-grok/"
    },
    {
      "name": "Artificial Analysis — AI Chatbots Comparison",
      "url": "https://artificialanalysis.ai/agents/chatbots"
    },
    {
      "name": "OpenAI — Introducing dots",
      "url": "https://openai.com/index/introducing-dots/"
    },
    {
      "name": "llmpricing.dev — Always-on AI agents explained (secondary)",
      "url": "https://llmpricing.dev/en/articles/always-on-ai-agents-explained/"
    },
    {
      "name": "Learn AI Engineering — Dots, Muse, Grok Bot and Gemini Spark compared (secondary)",
      "url": "https://learnaiengineering.dev/blog/always-on-ai-agents-compared-dots-muse-grok-bot"
    }
  ]
};

window.LAYERS = [
  {"id":"interfaces","label":"Interfaces","sub":"where you meet it"},
  {"id":"triggers","label":"Triggers","sub":"what starts work"},
  {"id":"core","label":"Core","sub":"the engine"},
  {"id":"know","label":"Knowledge","sub":"finding and reading"},
  {"id":"make","label":"Generation","sub":"making things"},
  {"id":"act","label":"Actions","sub":"doing things for you"},
  {"id":"organise","label":"Workspaces","sub":"organise and reuse"},
  {"id":"reach","label":"Integrations","sub":"your data and apps"},
  {"id":"runtime","label":"Runtime","sub":"where it runs"}
];

// Default row for catalog features that have no block in COMPONENTS yet (by feature group).
window.GROUP_LAYER = {
  "basics":"interfaces","workspace":"organise","research":"know","doing":"act",
  "making":"make","automation":"triggers","connect":"reach","platform":"core"
};

// "Follow a story": highlights a set of blocks that work together. Own analysis (synthesis).
window.MAP_PATHS = [
  {"id":"chat","label":"Everyday assistant","blocks":["chat","voice","model","mem","search","files","img","canvas"],
   "text":"The chat app most people use: you ask, the model answers, searches the web, reads your files, makes images and remembers you."},
  {"id":"research","label":"Research assistant","blocks":["ask","model","loop","search","res","files","projects","mcp"],
   "text":"You hand over a question; it searches many sources, reads your files and returns a report with citations."},
  {"id":"alwayson","label":"Always-on agent","blocks":["sched","event","pro","loop","mem","pol","appr","msg","mcp","apps","brow","cloud"],
   "text":"An agent that keeps working when you are away: a timer, an event or its own initiative starts it, it runs in the vendor's cloud, reaches your apps and asks before anything important."},
  {"id":"coding","label":"Coding agent","blocks":["ask","codeagent","code","loop","skill","mcp","local","cloud","appr"],
   "text":"An agent that writes and fixes software: it reads the code, runs it, uses tools and asks before risky steps."}
];

window.COMPONENTS = {
  chat: {"layer":"interfaces","kind":"base","title":"Chat apps","sub":"web, mobile, desktop","vendors":"ChatGPT, Claude, Gemini app, Meta Muse app","links":["loop","mem","ask","voice"],"confidence":"synthesis","asOf":"2026-12-10"},
  msg: {"layer":"interfaces","kind":"base","title":"Messaging","sub":"Slack, Teams, SMS","vendors":"OpenAI dots: ChatGPT, Slack, Teams, SMS (per OpenAI). Meta Muse: WhatsApp (reported).","links":["ask","appr","mem","pol"],"confidence":"reported","asOf":"2026-12-10"},
  voice: {"layer":"interfaces","kind":"base","title":"Voice","sub":"live conversation","vendors":"Voice (ChatGPT, Copilot, Grok), Voice mode (Claude), Gemini Live","links":["chat","ask","model"],"confidence":"verified","asOf":"2026-12-10"},
  appr: {"layer":"act","kind":"base","title":"Approval inbox","sub":"asks before acting","vendors":"All the always-on agents reportedly ask before consequential actions. Meta Muse reportedly uses a separate agent to approve what it sends out.","links":["pol","loop","msg","chat"],"confidence":"reported","asOf":"2026-12-10"},
  ask: {"layer":"triggers","kind":"base","title":"You ask","sub":"on demand","vendors":"ChatGPT Work, Cowork (Copilot), Claude, Tasks in Gemini, Grok Bot","links":["loop","cloud","chat","msg"],"confidence":"verified","asOf":"2026-12-10"},
  sched: {"layer":"triggers","kind":"base","title":"Schedule","sub":"every Monday 08:00","vendors":"Scheduled tasks (ChatGPT, Claude), Automations (Copilot, Grok), Scheduled actions (Gemini)","links":["loop","cloud","mcp","pol"],"confidence":"verified","asOf":"2026-12-10"},
  event: {"layer":"triggers","kind":"base","title":"Event","sub":"new email arrives","vendors":"Automations and Copilot Studio triggers (Copilot), Tasks in Gemini, unnamed in Claude (per Jisc)","links":["mcp","apps","loop","cloud"],"confidence":"verified","asOf":"2026-12-10"},
  pro: {"layer":"triggers","kind":"base","title":"Proactive","sub":"agent decides itself","vendors":"OpenAI dots, Claude Duet, Gemini Spark / Tasks in Gemini, Meta Muse, Grok Bot, Copilot Autopilot","links":["mem","loop","mcp","appr","cloud"],"confidence":"reported","asOf":"2026-12-10"},
  model: {"layer":"core","kind":"core","title":"Model","sub":"the reasoning brain","vendors":"Reported: dots on GPT-6 Astra, Claude Duet on Claude Opus 5.5, Gemini Spark on Gemini 3.5 at launch, later 3.7 Flash","links":["loop","res","cu"],"confidence":"reported","asOf":"2026-12-10"},
  loop: {"layer":"core","kind":"core","title":"Agent loop","sub":"plan, act, check","vendors":"Unnamed in all products: it is the core of ChatGPT Work, Cowork, dots, Duet and Spark","links":["model","mem","pol","res","brow","cu","code","mcp","cloud"],"confidence":"synthesis","asOf":"2026-12-10"},
  mem: {"layer":"core","kind":"core","title":"Memory and identity","sub":"persists over time","vendors":"Memory (ChatGPT, Claude, Grok), Copilot Memory, Personal Intelligence (Gemini)","links":["loop","pro","chat","msg","skill","projects"],"confidence":"verified","asOf":"2026-12-10"},
  pol: {"layer":"core","kind":"core","title":"Policy and permissions","sub":"what it may do","vendors":"Per vendor; enterprise plans add admin controls","links":["appr","mcp","cloud","local","loop"],"confidence":"synthesis","asOf":"2026-12-10"},
  res: {"layer":"know","kind":"cap","title":"Deep research","sub":"sourced reports","vendors":"Deep research (ChatGPT), Researcher (Copilot), Research (Claude), Deep Research (Gemini); Grok: not offered (per Jisc)","links":["loop","model","mcp","search","files"],"confidence":"verified","asOf":"2026-12-10"},
  brow: {"layer":"act","kind":"cap","title":"Browser agent","sub":"clicks, forms","vendors":"ChatGPT Work browser / Chrome extension, Cowork (Copilot), Claude in Chrome, Grok Bot","links":["cloud","local","loop","appr"],"confidence":"verified","asOf":"2026-12-10"},
  cu: {"layer":"act","kind":"cap","title":"Computer use","sub":"drives any app","vendors":"Computer Use (ChatGPT), Computer use (Claude), Screen automation (Gemini, Android), Grok Bot","links":["local","cloud","model","pol"],"confidence":"verified","asOf":"2026-12-10"},
  code: {"layer":"make","kind":"cap","title":"Code and files","sub":"runs code, makes docs","vendors":"Code execution: Data analysis (ChatGPT), Code execution (Claude, Gemini). Coding agents: Codex, Claude Code, Antigravity, Grok Build","links":["cloud","local","loop","codeagent","canvas","files"],"confidence":"verified","asOf":"2026-12-10"},
  skill: {"layer":"organise","kind":"cap","title":"Skills","sub":"reusable procedures","vendors":"'Skills' in all five products Jisc covers: ChatGPT, Copilot, Claude, Gemini, Grok","links":["loop","mem","mcp","custom","codeagent"],"confidence":"verified","asOf":"2026-12-10"},
  canvas: {"layer":"interfaces","kind":"base","title":"Canvas","sub":"edit side by side","links":["chat","code","codeagent","img"],"confidence":"synthesis","asOf":"2026-12-10"},
  search: {"layer":"know","kind":"cap","title":"Web search","sub":"answers with links","links":["res","model","files","chat"],"confidence":"synthesis","asOf":"2026-12-10"},
  files: {"layer":"know","kind":"cap","title":"File analysis","sub":"reads your files","links":["search","res","code","projects","apps"],"confidence":"synthesis","asOf":"2026-12-10"},
  img: {"layer":"make","kind":"cap","title":"Image generation","sub":"pictures from text","links":["model","chat","canvas","video"],"confidence":"synthesis","asOf":"2026-12-10"},
  video: {"layer":"make","kind":"cap","title":"Video generation","sub":"clips from text","links":["img","model"],"confidence":"synthesis","asOf":"2026-12-10"},
  codeagent: {"layer":"make","kind":"cap","title":"Coding agent","sub":"builds software","links":["code","loop","local","cloud","mcp","skill"],"confidence":"synthesis","asOf":"2026-12-10"},
  projects: {"layer":"organise","kind":"cap","title":"Projects","sub":"shared context","links":["mem","files","custom","chat"],"confidence":"synthesis","asOf":"2026-12-10"},
  custom: {"layer":"organise","kind":"cap","title":"Custom assistants","sub":"set up once","links":["skill","projects","mcp","mem"],"confidence":"synthesis","asOf":"2026-12-10"},
  mcp: {"layer":"reach","kind":"cap","title":"Connectors / MCP","sub":"plug into apps","vendors":"Connectors / Apps (ChatGPT; custom MCP via Developer mode), Copilot connectors, Custom connectors (Claude), Connected apps (Gemini), Connectors (Grok). dots reportedly reaches 4,000+ apps through plugins.","links":["apps","pol","loop","event","res"],"confidence":"verified","asOf":"2026-12-10"},
  apps: {"layer":"reach","kind":"base","title":"Your apps and data","sub":"mail, calendar, drive","vendors":"Google Workspace, Microsoft 365, Slack, Notion and more, depending on the vendor","links":["mcp","brow","cu","event"],"confidence":"synthesis","asOf":"2026-12-10"},
  cloud: {"layer":"runtime","kind":"base","title":"Vendor cloud computer","sub":"runs while you sleep","vendors":"dots: own cloud computer with Chrome; Meta Muse: dedicated secure VM (reported); same pattern at Spark, Duet, Grok Bot","links":["loop","brow","code","sched","pro","pol"],"confidence":"reported","asOf":"2026-12-10"},
  local: {"layer":"runtime","kind":"base","title":"Your computer","sub":"local files and apps","vendors":"Folders on your computer: ChatGPT Work, Claude, Tasks (Gemini, Mac app), Grok Bot; Copilot unnamed (per Jisc)","links":["cu","brow","code","pol"],"confidence":"verified","asOf":"2026-12-10"}
};
