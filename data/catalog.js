// AI landscape catalog: vendors, products, features and offerings. The single source of truth.
// The map (agent-architecture.js) is one "lens" on this data; model.js connects the two.
//
// Structure (see the scoping doc):
//   VENDORS         stable list, chosen by Martin (12 vendors, 2026-12-10)
//   FEATURE_GROUPS  stable categories by what the user wants done
//   FEATURES        changes often: new features are added weekly. Each has a technical and a plain-language term.
//   PRODUCTS        a vendor's products (assistant, coding, agent, browser, media, api, enterprise)
//   OFFERINGS       one record per feature x product: the vendor's own term, status, plan, EU, source, date
//   CHANGES         dated change log, newest first
//
// Field values:
//   status:      "yes" | "partial" | "no" | "unknown"   (offering) ; "active" | "preview" | "retired" (product)
//   match:       "exact" | "partial" | "closest" | null  how well the vendor's feature matches the concept
//   minPlan:     "free" | "paid" | "premium" | "team" | "edu" | null   lowest plan segment that has it
//   eu:          "yes" | "no" | "delayed" | null          available in the EU/EEA
//   confidence:  "verified" (vendor docs or Jisc) | "reported" (secondary sources) | "synthesis" (own analysis)
//   asOf:        date last checked (YYYY-MM-DD)
//   null always means "not checked yet", never "no".

window.CATALOG_META = {
  asOf: "2026-12-10",
  sources: [
    { name: "Fortune — SpaceX and xAI merge (Feb 2026)", url: "https://fortune.com/2026/02/02/elon-musk-spacex-xai-ipo-trillion/" }
  ]
};

// Vendors in display order. `product` = the main assistant, used as column header.
window.VENDORS = [
  { id: "openai", name: "OpenAI", product: "ChatGPT" },
  { id: "anthropic", name: "Anthropic", product: "Claude" },
  { id: "google", name: "Google", product: "Gemini" },
  { id: "microsoft", name: "Microsoft", product: "Copilot" },
  { id: "xai", name: "SpaceX (xAI)", product: "Grok", formerNames: ["xAI"], note: "SpaceX acquired xAI in Feb 2026" },
  { id: "meta", name: "Meta", product: "Meta AI" },
  { id: "mistral", name: "Mistral", product: "Le Chat", note: "Reportedly renamed Vibe in Dec 2026; not yet verified" },
  { id: "perplexity", name: "Perplexity", product: "Perplexity" },
  { id: "deepseek", name: "DeepSeek", product: "DeepSeek" },
  { id: "alibaba", name: "Alibaba", product: "Qwen" },
  { id: "amazon", name: "Amazon", product: "Alexa+" },
  { id: "apple", name: "Apple", product: "Apple Intelligence" }
];

window.FEATURE_GROUPS = [
  { id: "basics",     technical: "Interfaces",                  plain: "Talking to it" },
  { id: "workspace",  technical: "Workspaces and memory",       plain: "What it remembers" },
  { id: "research",   technical: "Search and research",         plain: "Finding things out" },
  { id: "doing",      technical: "Agents and actions",          plain: "Doing things for you" },
  { id: "making",     technical: "Generation and code",         plain: "Making things" },
  { id: "automation", technical: "Automation and always-on",    plain: "Working while you're away" },
  { id: "connect",    technical: "Integrations and extensions", plain: "Connecting your apps" },
  { id: "platform",   technical: "Platform and governance",     plain: "Under the hood" }
];

// Products. Phase 1 seed from research on 2026-12-10; all "reported" until checked one by one.
window.PRODUCTS = [
  { id: "chatgpt", vendor: "openai", name: "ChatGPT", type: "assistant", status: "active", url: "https://chatgpt.com/pricing/", confidence: "reported", asOf: "2026-12-10" },
  { id: "codex", vendor: "openai", name: "Codex", type: "coding", status: "active", url: "https://chatgpt.com/codex/pricing/", confidence: "reported", asOf: "2026-12-10" },
  { id: "dots", vendor: "openai", name: "dots", type: "agent", status: "active", url: "https://openai.com/index/introducing-dots/", confidence: "reported", asOf: "2026-12-10" },
  { id: "openai-api", vendor: "openai", name: "OpenAI API", type: "api", status: "active", confidence: "reported", asOf: "2026-12-10" },
  { id: "claude", vendor: "anthropic", name: "Claude", type: "assistant", status: "active", url: "https://claude.com/pricing", confidence: "reported", asOf: "2026-12-10" },
  { id: "claude-code", vendor: "anthropic", name: "Claude Code", type: "coding", status: "active", confidence: "reported", asOf: "2026-12-10" },
  { id: "claude-in-chrome", vendor: "anthropic", name: "Claude in Chrome", type: "browser", status: "active", confidence: "reported", asOf: "2026-12-10" },
  { id: "claude-platform", vendor: "anthropic", name: "Claude Platform", type: "api", status: "active", url: "https://platform.claude.com/docs/en/home", confidence: "reported", asOf: "2026-12-10" },
  { id: "gemini", vendor: "google", name: "Gemini", type: "assistant", status: "active", url: "https://gemini.google/subscriptions/", confidence: "reported", asOf: "2026-12-10" },
  { id: "antigravity", vendor: "google", name: "Antigravity", type: "coding", status: "active", url: "https://antigravity.google/", formerNames: ["Gemini CLI"], confidence: "reported", asOf: "2026-12-10" },
  { id: "gemini-in-chrome", vendor: "google", name: "Gemini in Chrome", type: "browser", status: "active", confidence: "reported", asOf: "2026-12-10" },
  { id: "gemini-api", vendor: "google", name: "Gemini API / AI Studio", type: "api", status: "active", confidence: "reported", asOf: "2026-12-10" },
  { id: "copilot", vendor: "microsoft", name: "Copilot", type: "assistant", status: "active", confidence: "reported", asOf: "2026-12-10" },
  { id: "m365-copilot", vendor: "microsoft", name: "Microsoft 365 Copilot", type: "enterprise", status: "active", confidence: "reported", asOf: "2026-12-10" },
  { id: "github-copilot", vendor: "microsoft", name: "GitHub Copilot", type: "coding", status: "active", confidence: "reported", asOf: "2026-12-10" },
  { id: "autopilot", vendor: "microsoft", name: "Copilot Autopilot", type: "agent", status: "preview", formerNames: ["Scout"], url: "https://learn.microsoft.com/en-us/copilot/autopilot/faq", confidence: "reported", asOf: "2026-12-10" },
  { id: "grok", vendor: "xai", name: "Grok", type: "assistant", status: "active", url: "https://grok.com/pricing", confidence: "reported", asOf: "2026-12-10" },
  { id: "grok-build", vendor: "xai", name: "Grok Build", type: "coding", status: "active", formerNames: ["Cursor"], confidence: "reported", asOf: "2026-12-10" },
  { id: "grok-bot", vendor: "xai", name: "Grok Bot", type: "agent", status: "active", confidence: "reported", asOf: "2026-12-10" },
  { id: "meta-ai", vendor: "meta", name: "Meta AI", type: "assistant", status: "active", confidence: "reported", asOf: "2026-12-10" },
  { id: "muse", vendor: "meta", name: "Muse", type: "agent", status: "active", url: "https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/", confidence: "reported", asOf: "2026-12-10" },
  { id: "le-chat", vendor: "mistral", name: "Le Chat", type: "assistant", status: "active", url: "https://mistral.ai/products/vibe/", note: "Reportedly renamed Vibe in Dec 2026; not yet verified", confidence: "reported", asOf: "2026-12-10" },
  { id: "mistral-api", vendor: "mistral", name: "Mistral API", type: "api", status: "active", confidence: "reported", asOf: "2026-12-10" },
  { id: "perplexity", vendor: "perplexity", name: "Perplexity", type: "assistant", status: "active", url: "https://www.perplexity.ai/hub/pricing", confidence: "reported", asOf: "2026-12-10" },
  { id: "comet", vendor: "perplexity", name: "Comet", type: "browser", status: "active", confidence: "reported", asOf: "2026-12-10" },
  { id: "deepseek-app", vendor: "deepseek", name: "DeepSeek", type: "assistant", status: "active", confidence: "reported", asOf: "2026-12-10" },
  { id: "deepseek-api", vendor: "deepseek", name: "DeepSeek API", type: "api", status: "active", url: "https://api-docs.deepseek.com/updates/", confidence: "reported", asOf: "2026-12-10" },
  { id: "qwen", vendor: "alibaba", name: "Qwen", type: "assistant", status: "active", confidence: "synthesis", asOf: "2026-12-10" },
  { id: "alexa-plus", vendor: "amazon", name: "Alexa+", type: "assistant", status: "active", confidence: "synthesis", asOf: "2026-12-10" },
  { id: "apple-intelligence", vendor: "apple", name: "Apple Intelligence", type: "assistant", status: "active", confidence: "synthesis", asOf: "2026-12-10" }
];

// Features. Phase 1: the 21 components of the always-on agent map. More are added in phase 2.
// technical / plain = [title, subtitle]. Labels are drafts until Martin reviews them.
window.FEATURES = {
  chat: {"group":"basics","technical":["Client applications","web, mobile, desktop"],"plain":["The app you type in","phone, laptop, web"],"definition":"Agent state (tasks, memory, files) is stored in the vendor cloud and tied to your account, not the device. The apps are thin clients that read and write that state through the vendor's API.","plainDefinition":"Where you set goals, review results and steer the agent. Because the agent lives server-side, you can start on your laptop and continue on your phone.","mapComponent":"chat","asOf":"2026-12-10"},
  msg: {"group":"basics","technical":["Channel integrations","chat bots, SMS gateway"],"plain":["Messages you already use","Slack, Teams, text"],"definition":"Bot integrations on the channel APIs (Slack, Teams), an SMS gateway, and identity mapping that links a channel user to your account. Each channel is both an interface and a trigger.","plainDefinition":"The agent comes to where you already talk. You can hand it a task in Slack, and it can report back or ask a question by text message.","mapComponent":"msg","asOf":"2026-12-10"},
  voice: {"group":"basics","technical":["Speech interface","real-time speech-to-speech"],"plain":["Talk to it","like a phone call"],"definition":"A speech-to-speech model or a speech-to-text and text-to-speech pipeline in front of the same agent loop. It is low-latency streaming, separate from the long-running background work.","plainDefinition":"Talk to the agent as you would to an assistant. In always-on agents this is mostly a convenient way to hand off tasks.","mapComponent":"voice","asOf":"2026-12-10"},
  appr: {"group":"doing","technical":["Human-in-the-loop approval","action gating"],"plain":["Asks you first","before anything important"],"definition":"A human-in-the-loop gate: actions are classified by risk, high-risk ones are queued, and you get a push notification. An audit log records what was done and approved. One known failure mode is an approval queue you can't keep up with (reported).","plainDefinition":"The safety valve. Before anything consequential (sending, paying, posting, deleting), the agent pauses and asks you. Too many approvals make it useless; too few make it risky.","mapComponent":"appr","asOf":"2026-12-10"},
  ask: {"group":"doing","technical":["On-demand invocation","user-initiated task"],"plain":["You give it a job","it keeps going after you leave"],"definition":"A request becomes a durable job with an ID and state, so it survives disconnects. The job then runs in the cloud runtime, not in your browser tab.","plainDefinition":"Classic mode: you give a goal and the agent works on it, possibly for hours, after you close the app.","mapComponent":"ask","asOf":"2026-12-10"},
  sched: {"group":"automation","technical":["Scheduled execution","time-based trigger"],"plain":["Runs on a timetable","e.g. every Monday 08:00"],"definition":"A cloud scheduler (cron-like) stores a prompt and its context, then wakes the agent at set times. It needs persistent credentials (OAuth tokens) to reach your apps with no one present.","plainDefinition":"Recurring work without you: a weekly report, a daily inbox summary. This is the simplest step toward always-on.","mapComponent":"sched","asOf":"2026-12-10"},
  event: {"group":"automation","technical":["Event-driven trigger","webhooks, listeners"],"plain":["Reacts when something happens","e.g. a new email"],"definition":"Webhooks or polling through connectors watch for changes and fire the agent with the event as input. This depends on the connector supporting subscriptions.","plainDefinition":"The agent reacts when something happens, such as a new email, a calendar change or a file update.","mapComponent":"event","asOf":"2026-12-10"},
  pro: {"group":"automation","technical":["Proactive agency","self-initiated tasks"],"plain":["Takes initiative","acts without being asked"],"definition":"A background loop that periodically reviews memory, open tasks and connected sources, then decides whether to act. It costs compute even when nothing happens ('idle burn'), so vendors cap or meter it.","plainDefinition":"This is what defines always-on: the agent keeps an eye on your world and suggests or starts work without being asked.","mapComponent":"pro","asOf":"2026-12-10"},
  model: {"group":"platform","technical":["Foundation model (LLM)","reasoning and generation"],"plain":["The brain","understands and writes"],"definition":"A frontier reasoning model with tool calling and long context, often several models (a small fast one for routine checks, a large one for hard steps). Usage is metered per token or per task.","plainDefinition":"The brain. It decides how well the agent plans, judges and writes. Better models cost more per step, and an always-on agent takes many steps.","mapComponent":"model","asOf":"2026-12-10"},
  loop: {"group":"platform","technical":["Agent loop","plan, act, observe"],"plain":["Works step by step","plans, does, checks"],"definition":"Plan, act, observe, repeat, with tool calls to the capabilities and connectors. Long jobs need checkpoints, so a crashed step can resume, and a step budget to avoid runaway loops.","plainDefinition":"The engine that turns a goal into finished work: plan steps, use tools, check results, retry, and ask when unsure.","mapComponent":"loop","asOf":"2026-12-10"},
  mem: {"group":"workspace","technical":["Persistent memory","long-term user context"],"plain":["Remembers you","your preferences and history"],"definition":"A persistent store of profile facts, project files, task history and running state, retrieved into the model's context when needed. One identity across chat, messaging and voice.","plainDefinition":"What makes it 'your' agent over weeks: your preferences, projects, people and what it's already doing.","mapComponent":"mem","asOf":"2026-12-10"},
  pol: {"group":"platform","technical":["Guardrails and authorization","policy enforcement"],"plain":["House rules","what it is allowed to do"],"definition":"Scoped OAuth tokens per connector, per-action permission rules, sandbox isolation of the runtime, audit logs and admin controls. OpenAI says it is working with Microsoft on governance of specialist dots in Agent 365.","plainDefinition":"Defines what the agent may touch and what it may do without asking. This is the trust layer, and the main thing businesses will govern.","mapComponent":"pol","asOf":"2026-12-10"},
  res: {"group":"research","technical":["Deep research","multi-step retrieval and synthesis"],"plain":["Researches for you","reports with sources"],"definition":"Many web searches plus page fetching and synthesis inside the agent loop, with citations. It can also search connected sources (mail, drive) through connectors.","plainDefinition":"Multi-step search and reading that produces a sourced report. In an always-on agent it can run as a recurring watch on a topic.","mapComponent":"res","asOf":"2026-12-10"},
  brow: {"group":"doing","technical":["Browser automation","web agent"],"plain":["Uses websites for you","clicks, fills in forms"],"definition":"Either a browser inside the vendor's cloud computer (works while you're away, starts signed out) or an extension in your own Chrome (has your sign-ins, needs your machine on). It reads the page structure or screenshots and clicks.","plainDefinition":"Uses websites for you: logs in, fills in forms, books, compares. This covers the long tail of sites with no connector.","mapComponent":"brow","asOf":"2026-12-10"},
  cu: {"group":"doing","technical":["Computer use","GUI automation"],"plain":["Uses your programs","like a person at the keyboard"],"definition":"A vision-capable model reads screenshots and sends mouse and keyboard actions. It runs on a cloud VM or on your computer through a desktop app bridge, with per-app permission prompts.","plainDefinition":"The agent operates apps the way you do, by looking at the screen and clicking. It is slow but universal, and the fallback when no connector exists.","mapComponent":"cu","asOf":"2026-12-10"},
  code: {"group":"making","technical":["Code execution","sandboxed interpreter, file output"],"plain":["Makes files, does the maths","documents, spreadsheets"],"definition":"A sandboxed code runtime (usually Python or Node) with a file system in the agent's computer. Coding agents work on repositories, run tests and open pull requests.","plainDefinition":"Runs analyses and produces real outputs: spreadsheets, documents, slides, small apps. Coding agents go further and build software.","mapComponent":"code","asOf":"2026-12-10"},
  skill: {"group":"connect","technical":["Agent skills","packaged instructions and scripts"],"plain":["Learned routines","reusable how-tos"],"definition":"Packaged instructions, sometimes with scripts and templates, that the agent loads when a task matches. They can be shared across a team or organisation.","plainDefinition":"Saved know-how: 'this is how we write a board memo'. It makes the agent repeatable and consistent.","mapComponent":"skill","asOf":"2026-12-10"},
  mcp: {"group":"connect","technical":["Connectors / MCP","Model Context Protocol"],"plain":["Plugs into your apps","email, calendar, CRM"],"definition":"Model Context Protocol (MCP) is an open standard: an MCP server exposes an app's actions as tools the agent can call. Remote servers are hosted by the vendor or a third party, local ones run on your machine. Auth is usually OAuth, with tokens stored for background use.","plainDefinition":"The agent's hands into your systems. Without connectors it only knows the web; with them it can read your mail, update your CRM, post in Slack.","mapComponent":"mcp","asOf":"2026-12-10"},
  apps: {"group":"connect","technical":["External data sources","SaaS APIs via OAuth"],"plain":["Your stuff","mail, calendar, files"],"definition":"Reached through connectors (APIs), through the browser agent (websites), or through computer use (desktop apps). Your data stays in the source system; the agent reads it into context when needed.","plainDefinition":"Where the value is: mail, calendar, documents, CRM, chat. An agent is only as useful as what it can reach.","mapComponent":"apps","asOf":"2026-12-10"},
  cloud: {"group":"automation","technical":["Cloud runtime","hosted sandbox VM"],"plain":["Works in the cloud","even when your PC is off"],"definition":"A per-user, isolated VM or container with a browser, file system and code runtime, kept alive or resumed on demand. It holds credentials for your connectors, which is why security and permissions matter.","plainDefinition":"The key enabler of always-on: the agent has its own computer in the vendor's cloud, so it keeps working when your laptop is closed.","mapComponent":"cloud","asOf":"2026-12-10"},
  local: {"group":"automation","technical":["Local runtime","on-device agent"],"plain":["Works on your computer","your files and programs"],"definition":"A desktop app acts as a bridge: the cloud agent sends commands to it, and it reads and writes in folders you have granted. Local MCP servers and your own browser are reached the same way.","plainDefinition":"Needed for local files and desktop apps. The trade-off: it only works while your computer is on and connected.","mapComponent":"local","asOf":"2026-12-10"}
};

// One record per feature x product. Empty fields (null) = not checked yet.
window.OFFERINGS = [
  {"feature":"chat","vendor":"openai","product":"chatgpt","name":"ChatGPT","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"synthesis","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"chat","vendor":"anthropic","product":"claude","name":"Claude","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"synthesis","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"chat","vendor":"google","product":"gemini","name":"Gemini app","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"synthesis","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"chat","vendor":"meta","product":"muse","name":"Muse app","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"synthesis","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"msg","vendor":"openai","product":"chatgpt","name":"dots in ChatGPT, Slack, Teams, SMS","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":"Per OpenAI's dots announcement"},
  {"feature":"msg","vendor":"meta","product":"muse","name":"Muse in WhatsApp","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"reported","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"voice","vendor":"openai","product":"chatgpt","name":"Voice","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"voice","vendor":"microsoft","product":"copilot","name":"Voice","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"voice","vendor":"anthropic","product":"claude","name":"Voice mode","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"voice","vendor":"google","product":"gemini","name":"Gemini Live","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"voice","vendor":"xai","product":"grok","name":"Voice","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"appr","vendor":"meta","product":"muse","name":null,"status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"reported","asOf":"2026-12-10","source":null,"note":"Reportedly a separate agent approves what Muse sends out"},
  {"feature":"ask","vendor":"openai","product":"chatgpt","name":"ChatGPT Work","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"ask","vendor":"microsoft","product":"copilot","name":"Cowork","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"ask","vendor":"anthropic","product":"claude","name":"Claude","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":"No separate product name in the source"},
  {"feature":"ask","vendor":"google","product":"gemini","name":"Tasks in Gemini","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"ask","vendor":"xai","product":"grok","name":"Grok Bot","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"sched","vendor":"openai","product":"chatgpt","name":"Scheduled tasks","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"sched","vendor":"microsoft","product":"copilot","name":"Automations","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"sched","vendor":"anthropic","product":"claude","name":"Scheduled tasks","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"sched","vendor":"google","product":"gemini","name":"Scheduled actions","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"sched","vendor":"xai","product":"grok","name":"Automations","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"event","vendor":"microsoft","product":"copilot","name":"Automations, Copilot Studio triggers","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"event","vendor":"anthropic","product":"claude","name":null,"status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":"Offered but unnamed (per Jisc)"},
  {"feature":"event","vendor":"google","product":"gemini","name":"Tasks in Gemini","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"pro","vendor":"openai","product":"chatgpt","name":"dots","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"reported","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"pro","vendor":"microsoft","product":"copilot","name":"Copilot Autopilot","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"reported","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"pro","vendor":"anthropic","product":"claude","name":"Claude Duet","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"reported","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"pro","vendor":"google","product":"gemini","name":"Gemini Spark / Tasks in Gemini","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"reported","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"pro","vendor":"xai","product":"grok","name":"Grok Bot","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"reported","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"pro","vendor":"meta","product":"muse","name":"Muse","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"reported","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"model","vendor":"openai","product":"chatgpt","name":"GPT-6 Astra","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"reported","asOf":"2026-12-10","source":null,"note":"Model behind dots"},
  {"feature":"model","vendor":"anthropic","product":"claude","name":"Claude Opus 5.5","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"reported","asOf":"2026-12-10","source":null,"note":"Model behind Claude Duet"},
  {"feature":"model","vendor":"google","product":"gemini","name":"Gemini 3.5, later 3.7 Flash","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"reported","asOf":"2026-12-10","source":null,"note":"Model behind Gemini Spark"},
  {"feature":"loop","vendor":"openai","product":"chatgpt","name":null,"status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"synthesis","asOf":"2026-12-10","source":null,"note":"Core of ChatGPT Work and dots; no product name"},
  {"feature":"loop","vendor":"microsoft","product":"copilot","name":null,"status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"synthesis","asOf":"2026-12-10","source":null,"note":"Core of Cowork; no product name"},
  {"feature":"loop","vendor":"anthropic","product":"claude","name":null,"status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"synthesis","asOf":"2026-12-10","source":null,"note":"Core of Claude Duet; no product name"},
  {"feature":"loop","vendor":"google","product":"gemini","name":null,"status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"synthesis","asOf":"2026-12-10","source":null,"note":"Core of Gemini Spark; no product name"},
  {"feature":"mem","vendor":"openai","product":"chatgpt","name":"Memory","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"mem","vendor":"microsoft","product":"copilot","name":"Copilot Memory","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"mem","vendor":"anthropic","product":"claude","name":"Memory","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"mem","vendor":"google","product":"gemini","name":"Personal Intelligence","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"mem","vendor":"xai","product":"grok","name":"Memory","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"res","vendor":"openai","product":"chatgpt","name":"Deep research","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"res","vendor":"microsoft","product":"copilot","name":"Researcher","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"res","vendor":"anthropic","product":"claude","name":"Research","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"res","vendor":"google","product":"gemini","name":"Deep Research","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"res","vendor":"xai","product":"grok","name":null,"status":"no","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":"Not offered (per Jisc)"},
  {"feature":"brow","vendor":"openai","product":"chatgpt","name":"ChatGPT Work browser / Chrome extension","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"brow","vendor":"microsoft","product":"copilot","name":"Cowork","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"brow","vendor":"anthropic","product":"claude","name":"Claude in Chrome","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"brow","vendor":"xai","product":"grok","name":"Grok Bot","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"cu","vendor":"openai","product":"chatgpt","name":"Computer Use","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"cu","vendor":"anthropic","product":"claude","name":"Computer use","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"cu","vendor":"google","product":"gemini","name":"Screen automation","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":"Android"},
  {"feature":"cu","vendor":"xai","product":"grok","name":"Grok Bot","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"code","vendor":"openai","product":"chatgpt","name":"Data analysis; Codex","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":"Code execution; coding agent"},
  {"feature":"code","vendor":"anthropic","product":"claude","name":"Code execution; Claude Code","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":"Code execution; coding agent"},
  {"feature":"code","vendor":"google","product":"gemini","name":"Code execution; Antigravity","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":"Code execution; coding agent"},
  {"feature":"code","vendor":"xai","product":"grok","name":"Grok Build","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":"Coding agent"},
  {"feature":"skill","vendor":"openai","product":"chatgpt","name":"Skills","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"skill","vendor":"microsoft","product":"copilot","name":"Skills","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"skill","vendor":"anthropic","product":"claude","name":"Skills","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"skill","vendor":"google","product":"gemini","name":"Skills","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"skill","vendor":"xai","product":"grok","name":"Skills","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"mcp","vendor":"openai","product":"chatgpt","name":"Connectors / Apps","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":"Custom MCP via Developer mode. dots reportedly reaches 4,000+ apps through plugins"},
  {"feature":"mcp","vendor":"microsoft","product":"copilot","name":"Copilot connectors","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"mcp","vendor":"anthropic","product":"claude","name":"Custom connectors","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"mcp","vendor":"google","product":"gemini","name":"Connected apps","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"mcp","vendor":"xai","product":"grok","name":"Connectors","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"cloud","vendor":"openai","product":"chatgpt","name":"dots cloud computer","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":"Own cloud computer with Chrome (per OpenAI)"},
  {"feature":"cloud","vendor":"anthropic","product":"claude","name":"Claude Duet","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"reported","asOf":"2026-12-10","source":null,"note":"Same pattern reported"},
  {"feature":"cloud","vendor":"google","product":"gemini","name":"Gemini Spark","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"reported","asOf":"2026-12-10","source":null,"note":"Same pattern reported"},
  {"feature":"cloud","vendor":"xai","product":"grok","name":"Grok Bot","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"reported","asOf":"2026-12-10","source":null,"note":"Same pattern reported"},
  {"feature":"cloud","vendor":"meta","product":"muse","name":"Muse","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"reported","asOf":"2026-12-10","source":null,"note":"Dedicated secure VM"},
  {"feature":"local","vendor":"openai","product":"chatgpt","name":"ChatGPT Work","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"local","vendor":"microsoft","product":"copilot","name":null,"status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":"Offered but unnamed (per Jisc)"},
  {"feature":"local","vendor":"anthropic","product":"claude","name":"Claude","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null},
  {"feature":"local","vendor":"google","product":"gemini","name":"Tasks","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":"Mac app"},
  {"feature":"local","vendor":"xai","product":"grok","name":"Grok Bot","status":"yes","match":null,"minPlan":null,"eu":null,"confidence":"verified","asOf":"2026-12-10","source":null,"note":null}
];

// Dated change log, newest first. Filled by the weekly update.
window.CHANGES = [];
