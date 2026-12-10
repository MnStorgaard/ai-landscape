// Always-on agent architecture map — content data.
// Edit this file to change texts, vendor names and links between components.
// Fields:
//   layer:   which row the component sits in (see LAYERS)
//   kind:    "core" | "cap" | "base"  (controls colour)
//   title, sub: label and short subtitle on the block
//   exec:    executive-level explanation
//   tech:    technical-level explanation
//   vendors: what each vendor calls it (free text; kept for now, byVendor is the structured version)
//   byVendor: one entry per vendor id (see VENDORS), e.g.
//            openai: { name: "Scheduled tasks", status: "yes", confidence: "verified", note: "optional" }
//            name:   the vendor's own term, or null if offered but unnamed
//            status: "yes" | "partial" | "no" | "unknown"
//            confidence: as below, per vendor entry (can differ from the component's)
//            A missing vendor key means "not researched yet".
//   links:   ids of related components (highlighted on click)
//   confidence: "verified" (vendor or Jisc source) | "reported" (secondary sources) | "synthesis" (own analysis)
//   asOf:    date the content was last checked (YYYY-MM-DD)

window.MAP_META = {
  title: "Always-on AI agent: how the pieces connect",
  asOf: "2026-12-10",
  sources: [
    { name: "Jisc National Centre for AI — Comparing the features of ChatGPT, Copilot, Claude, Gemini and Grok (snapshot 3 Dec 2026)", url: "https://nationalcentreforai.jiscinvolve.org/wp/2026/12/07/comparing-the-features-of-chatgpt-copilot-claude-gemini-and-grok/" },
    { name: "Artificial Analysis — AI Chatbots Comparison", url: "https://artificialanalysis.ai/agents/chatbots" },
    { name: "OpenAI — Introducing dots", url: "https://openai.com/index/introducing-dots/" },
    { name: "llmpricing.dev — Always-on AI agents explained (secondary)", url: "https://llmpricing.dev/en/articles/always-on-ai-agents-explained/" },
    { name: "Learn AI Engineering — Dots, Muse, Grok Bot and Gemini Spark compared (secondary)", url: "https://learnaiengineering.dev/blog/always-on-ai-agents-compared-dots-muse-grok-bot" }
  ]
};

// Vendors in display order (map panel and comparison table).
// Product names for meta, mistral, deepseek and perplexity are unverified guesses (check before relying on them).
window.VENDORS = [
  { id: "openai", name: "OpenAI", product: "ChatGPT" },
  { id: "microsoft", name: "Microsoft", product: "Copilot" },
  { id: "anthropic", name: "Anthropic", product: "Claude" },
  { id: "google", name: "Google", product: "Gemini" },
  { id: "xai", name: "xAI", product: "Grok" },
  { id: "meta", name: "Meta", product: "Muse" },
  { id: "perplexity", name: "Perplexity", product: "Perplexity" },
  { id: "mistral", name: "Mistral", product: "Le Chat" },
  { id: "deepseek", name: "DeepSeek", product: "DeepSeek" }
];

window.LAYERS = [
  { id: "interfaces", label: "Interfaces", sub: "where you meet it" },
  { id: "triggers", label: "Triggers", sub: "what starts work" },
  { id: "core", label: "Agent core", sub: "the always-on part" },
  { id: "capabilities", label: "Capabilities", sub: "what it can do" },
  { id: "reach", label: "Reach", sub: "your data and apps" },
  { id: "runtime", label: "Runtime", sub: "where it runs" }
];

window.COMPONENTS = {
  chat: { layer: "interfaces", kind: "base", title: "Chat apps", sub: "web, mobile, desktop",
    exec: "Where you set goals, review results and steer the agent. Because the agent lives server-side, you can start on your laptop and continue on your phone.",
    tech: "Agent state (tasks, memory, files) is stored in the vendor cloud and tied to your account, not the device. The apps are thin clients that read and write that state through the vendor's API.",
    vendors: "ChatGPT, Claude, Gemini app, Meta Muse app",
    byVendor: {
      openai: { name: "ChatGPT", status: "yes", confidence: "synthesis" },
      anthropic: { name: "Claude", status: "yes", confidence: "synthesis" },
      google: { name: "Gemini app", status: "yes", confidence: "synthesis" },
      meta: { name: "Muse app", status: "yes", confidence: "synthesis" }
    },
    links: ["loop", "mem", "ask", "voice"], confidence: "synthesis", asOf: "2026-12-10" },
  msg: { layer: "interfaces", kind: "base", title: "Messaging", sub: "Slack, Teams, SMS",
    exec: "The agent comes to where you already talk. You can hand it a task in Slack, and it can report back or ask a question by text message.",
    tech: "Bot integrations on the channel APIs (Slack, Teams), an SMS gateway, and identity mapping that links a channel user to your account. Each channel is both an interface and a trigger.",
    vendors: "OpenAI dots: ChatGPT, Slack, Teams, SMS (per OpenAI). Meta Muse: WhatsApp (reported).",
    byVendor: {
      openai: { name: "dots in ChatGPT, Slack, Teams, SMS", status: "yes", confidence: "verified", note: "Per OpenAI's dots announcement" },
      meta: { name: "Muse in WhatsApp", status: "yes", confidence: "reported" }
    },
    links: ["ask", "appr", "mem", "pol"], confidence: "reported", asOf: "2026-12-10" },
  voice: { layer: "interfaces", kind: "base", title: "Voice", sub: "live conversation",
    exec: "Talk to the agent as you would to an assistant. In always-on agents this is mostly a convenient way to hand off tasks.",
    tech: "A speech-to-speech model or a speech-to-text and text-to-speech pipeline in front of the same agent loop. It is low-latency streaming, separate from the long-running background work.",
    vendors: "Voice (ChatGPT, Copilot, Grok), Voice mode (Claude), Gemini Live",
    byVendor: {
      openai: { name: "Voice", status: "yes", confidence: "verified" },
      microsoft: { name: "Voice", status: "yes", confidence: "verified" },
      anthropic: { name: "Voice mode", status: "yes", confidence: "verified" },
      google: { name: "Gemini Live", status: "yes", confidence: "verified" },
      xai: { name: "Voice", status: "yes", confidence: "verified" }
    },
    links: ["chat", "ask", "model"], confidence: "verified", asOf: "2026-12-10" },
  appr: { layer: "interfaces", kind: "base", title: "Approval inbox", sub: "asks before acting",
    exec: "The safety valve. Before anything consequential (sending, paying, posting, deleting), the agent pauses and asks you. Too many approvals make it useless; too few make it risky.",
    tech: "A human-in-the-loop gate: actions are classified by risk, high-risk ones are queued, and you get a push notification. An audit log records what was done and approved. One known failure mode is an approval queue you can't keep up with (reported).",
    vendors: "All the always-on agents reportedly ask before consequential actions. Meta Muse reportedly uses a separate agent to approve what it sends out.",
    byVendor: {
      meta: { name: null, status: "yes", confidence: "reported", note: "Reportedly a separate agent approves what Muse sends out" }
    },
    links: ["pol", "loop", "msg", "chat"], confidence: "reported", asOf: "2026-12-10" },
  ask: { layer: "triggers", kind: "base", title: "You ask", sub: "on demand",
    exec: "Classic mode: you give a goal and the agent works on it, possibly for hours, after you close the app.",
    tech: "A request becomes a durable job with an ID and state, so it survives disconnects. The job then runs in the cloud runtime, not in your browser tab.",
    vendors: "ChatGPT Work, Cowork (Copilot), Claude, Tasks in Gemini, Grok Bot",
    byVendor: {
      openai: { name: "ChatGPT Work", status: "yes", confidence: "verified" },
      microsoft: { name: "Cowork", status: "yes", confidence: "verified" },
      anthropic: { name: "Claude", status: "yes", confidence: "verified", note: "No separate product name in the source" },
      google: { name: "Tasks in Gemini", status: "yes", confidence: "verified" },
      xai: { name: "Grok Bot", status: "yes", confidence: "verified" }
    },
    links: ["loop", "cloud", "chat", "msg"], confidence: "verified", asOf: "2026-12-10" },
  sched: { layer: "triggers", kind: "base", title: "Schedule", sub: "every Monday 08:00",
    exec: "Recurring work without you: a weekly report, a daily inbox summary. This is the simplest step toward always-on.",
    tech: "A cloud scheduler (cron-like) stores a prompt and its context, then wakes the agent at set times. It needs persistent credentials (OAuth tokens) to reach your apps with no one present.",
    vendors: "Scheduled tasks (ChatGPT, Claude), Automations (Copilot, Grok), Scheduled actions (Gemini)",
    byVendor: {
      openai: { name: "Scheduled tasks", status: "yes", confidence: "verified" },
      microsoft: { name: "Automations", status: "yes", confidence: "verified" },
      anthropic: { name: "Scheduled tasks", status: "yes", confidence: "verified" },
      google: { name: "Scheduled actions", status: "yes", confidence: "verified" },
      xai: { name: "Automations", status: "yes", confidence: "verified" }
    },
    links: ["loop", "cloud", "mcp", "pol"], confidence: "verified", asOf: "2026-12-10" },
  event: { layer: "triggers", kind: "base", title: "Event", sub: "new email arrives",
    exec: "The agent reacts when something happens, such as a new email, a calendar change or a file update.",
    tech: "Webhooks or polling through connectors watch for changes and fire the agent with the event as input. This depends on the connector supporting subscriptions.",
    vendors: "Automations and Copilot Studio triggers (Copilot), Tasks in Gemini, unnamed in Claude (per Jisc)",
    byVendor: {
      microsoft: { name: "Automations, Copilot Studio triggers", status: "yes", confidence: "verified" },
      anthropic: { name: null, status: "yes", confidence: "verified", note: "Offered but unnamed (per Jisc)" },
      google: { name: "Tasks in Gemini", status: "yes", confidence: "verified" }
    },
    links: ["mcp", "apps", "loop", "cloud"], confidence: "verified", asOf: "2026-12-10" },
  pro: { layer: "triggers", kind: "base", title: "Proactive", sub: "agent decides itself",
    exec: "This is what defines always-on: the agent keeps an eye on your world and suggests or starts work without being asked.",
    tech: "A background loop that periodically reviews memory, open tasks and connected sources, then decides whether to act. It costs compute even when nothing happens ('idle burn'), so vendors cap or meter it.",
    vendors: "OpenAI dots, Claude Duet, Gemini Spark / Tasks in Gemini, Meta Muse, Grok Bot, Copilot Autopilot",
    byVendor: {
      openai: { name: "dots", status: "yes", confidence: "reported" },
      microsoft: { name: "Copilot Autopilot", status: "yes", confidence: "reported" },
      anthropic: { name: "Claude Duet", status: "yes", confidence: "reported" },
      google: { name: "Gemini Spark / Tasks in Gemini", status: "yes", confidence: "reported" },
      xai: { name: "Grok Bot", status: "yes", confidence: "reported" },
      meta: { name: "Muse", status: "yes", confidence: "reported" }
    },
    links: ["mem", "loop", "mcp", "appr", "cloud"], confidence: "reported", asOf: "2026-12-10" },
  model: { layer: "core", kind: "core", title: "Model", sub: "the reasoning brain",
    exec: "The brain. It decides how well the agent plans, judges and writes. Better models cost more per step, and an always-on agent takes many steps.",
    tech: "A frontier reasoning model with tool calling and long context, often several models (a small fast one for routine checks, a large one for hard steps). Usage is metered per token or per task.",
    vendors: "Reported: dots on GPT-6 Astra, Claude Duet on Claude Opus 5.5, Gemini Spark on Gemini 3.5 at launch, later 3.7 Flash",
    byVendor: {
      openai: { name: "GPT-6 Astra", status: "yes", confidence: "reported", note: "Model behind dots" },
      anthropic: { name: "Claude Opus 5.5", status: "yes", confidence: "reported", note: "Model behind Claude Duet" },
      google: { name: "Gemini 3.5, later 3.7 Flash", status: "yes", confidence: "reported", note: "Model behind Gemini Spark" }
    },
    links: ["loop", "res", "cu"], confidence: "reported", asOf: "2026-12-10" },
  loop: { layer: "core", kind: "core", title: "Agent loop", sub: "plan, act, check",
    exec: "The engine that turns a goal into finished work: plan steps, use tools, check results, retry, and ask when unsure.",
    tech: "Plan, act, observe, repeat, with tool calls to the capabilities and connectors. Long jobs need checkpoints, so a crashed step can resume, and a step budget to avoid runaway loops.",
    vendors: "Unnamed in all products: it is the core of ChatGPT Work, Cowork, dots, Duet and Spark",
    byVendor: {
      openai: { name: null, status: "yes", confidence: "synthesis", note: "Core of ChatGPT Work and dots; no product name" },
      microsoft: { name: null, status: "yes", confidence: "synthesis", note: "Core of Cowork; no product name" },
      anthropic: { name: null, status: "yes", confidence: "synthesis", note: "Core of Claude Duet; no product name" },
      google: { name: null, status: "yes", confidence: "synthesis", note: "Core of Gemini Spark; no product name" }
    },
    links: ["model", "mem", "pol", "res", "brow", "cu", "code", "mcp", "cloud"], confidence: "synthesis", asOf: "2026-12-10" },
  mem: { layer: "core", kind: "core", title: "Memory and identity", sub: "persists over time",
    exec: "What makes it 'your' agent over weeks: your preferences, projects, people and what it's already doing.",
    tech: "A persistent store of profile facts, project files, task history and running state, retrieved into the model's context when needed. One identity across chat, messaging and voice.",
    vendors: "Memory (ChatGPT, Claude, Grok), Copilot Memory, Personal Intelligence (Gemini)",
    byVendor: {
      openai: { name: "Memory", status: "yes", confidence: "verified" },
      microsoft: { name: "Copilot Memory", status: "yes", confidence: "verified" },
      anthropic: { name: "Memory", status: "yes", confidence: "verified" },
      google: { name: "Personal Intelligence", status: "yes", confidence: "verified" },
      xai: { name: "Memory", status: "yes", confidence: "verified" }
    },
    links: ["loop", "pro", "chat", "msg", "skill"], confidence: "verified", asOf: "2026-12-10" },
  pol: { layer: "core", kind: "core", title: "Policy and permissions", sub: "what it may do",
    exec: "Defines what the agent may touch and what it may do without asking. This is the trust layer, and the main thing businesses will govern.",
    tech: "Scoped OAuth tokens per connector, per-action permission rules, sandbox isolation of the runtime, audit logs and admin controls. OpenAI says it is working with Microsoft on governance of specialist dots in Agent 365.",
    vendors: "Per vendor; enterprise plans add admin controls",
    links: ["appr", "mcp", "cloud", "local", "loop"], confidence: "synthesis", asOf: "2026-12-10" },
  res: { layer: "capabilities", kind: "cap", title: "Deep research", sub: "sourced reports",
    exec: "Multi-step search and reading that produces a sourced report. In an always-on agent it can run as a recurring watch on a topic.",
    tech: "Many web searches plus page fetching and synthesis inside the agent loop, with citations. It can also search connected sources (mail, drive) through connectors.",
    vendors: "Deep research (ChatGPT), Researcher (Copilot), Research (Claude), Deep Research (Gemini); Grok: not offered (per Jisc)",
    byVendor: {
      openai: { name: "Deep research", status: "yes", confidence: "verified" },
      microsoft: { name: "Researcher", status: "yes", confidence: "verified" },
      anthropic: { name: "Research", status: "yes", confidence: "verified" },
      google: { name: "Deep Research", status: "yes", confidence: "verified" },
      xai: { name: null, status: "no", confidence: "verified", note: "Not offered (per Jisc)" }
    },
    links: ["loop", "model", "mcp"], confidence: "verified", asOf: "2026-12-10" },
  brow: { layer: "capabilities", kind: "cap", title: "Browser agent", sub: "clicks, forms",
    exec: "Uses websites for you: logs in, fills in forms, books, compares. This covers the long tail of sites with no connector.",
    tech: "Either a browser inside the vendor's cloud computer (works while you're away, starts signed out) or an extension in your own Chrome (has your sign-ins, needs your machine on). It reads the page structure or screenshots and clicks.",
    vendors: "ChatGPT Work browser / Chrome extension, Cowork (Copilot), Claude in Chrome, Grok Bot",
    byVendor: {
      openai: { name: "ChatGPT Work browser / Chrome extension", status: "yes", confidence: "verified" },
      microsoft: { name: "Cowork", status: "yes", confidence: "verified" },
      anthropic: { name: "Claude in Chrome", status: "yes", confidence: "verified" },
      xai: { name: "Grok Bot", status: "yes", confidence: "verified" }
    },
    links: ["cloud", "local", "loop", "appr"], confidence: "verified", asOf: "2026-12-10" },
  cu: { layer: "capabilities", kind: "cap", title: "Computer use", sub: "drives any app",
    exec: "The agent operates apps the way you do, by looking at the screen and clicking. It is slow but universal, and the fallback when no connector exists.",
    tech: "A vision-capable model reads screenshots and sends mouse and keyboard actions. It runs on a cloud VM or on your computer through a desktop app bridge, with per-app permission prompts.",
    vendors: "Computer Use (ChatGPT), Computer use (Claude), Screen automation (Gemini, Android), Grok Bot",
    byVendor: {
      openai: { name: "Computer Use", status: "yes", confidence: "verified" },
      anthropic: { name: "Computer use", status: "yes", confidence: "verified" },
      google: { name: "Screen automation", status: "yes", confidence: "verified", note: "Android" },
      xai: { name: "Grok Bot", status: "yes", confidence: "verified" }
    },
    links: ["local", "cloud", "model", "pol"], confidence: "verified", asOf: "2026-12-10" },
  code: { layer: "capabilities", kind: "cap", title: "Code and files", sub: "runs code, makes docs",
    exec: "Runs analyses and produces real outputs: spreadsheets, documents, slides, small apps. Coding agents go further and build software.",
    tech: "A sandboxed code runtime (usually Python or Node) with a file system in the agent's computer. Coding agents work on repositories, run tests and open pull requests.",
    vendors: "Code execution: Data analysis (ChatGPT), Code execution (Claude, Gemini). Coding agents: Codex, Claude Code, Antigravity, Grok Build",
    byVendor: {
      openai: { name: "Data analysis; Codex", status: "yes", confidence: "verified", note: "Code execution; coding agent" },
      anthropic: { name: "Code execution; Claude Code", status: "yes", confidence: "verified", note: "Code execution; coding agent" },
      google: { name: "Code execution; Antigravity", status: "yes", confidence: "verified", note: "Code execution; coding agent" },
      xai: { name: "Grok Build", status: "yes", confidence: "verified", note: "Coding agent" }
    },
    links: ["cloud", "local", "loop"], confidence: "verified", asOf: "2026-12-10" },
  skill: { layer: "capabilities", kind: "cap", title: "Skills", sub: "reusable procedures",
    exec: "Saved know-how: 'this is how we write a board memo'. It makes the agent repeatable and consistent.",
    tech: "Packaged instructions, sometimes with scripts and templates, that the agent loads when a task matches. They can be shared across a team or organisation.",
    vendors: "'Skills' in all five products Jisc covers: ChatGPT, Copilot, Claude, Gemini, Grok",
    byVendor: {
      openai: { name: "Skills", status: "yes", confidence: "verified" },
      microsoft: { name: "Skills", status: "yes", confidence: "verified" },
      anthropic: { name: "Skills", status: "yes", confidence: "verified" },
      google: { name: "Skills", status: "yes", confidence: "verified" },
      xai: { name: "Skills", status: "yes", confidence: "verified" }
    },
    links: ["loop", "mem", "mcp"], confidence: "verified", asOf: "2026-12-10" },
  mcp: { layer: "reach", kind: "cap", title: "Connectors / MCP", sub: "plug into apps",
    exec: "The agent's hands into your systems. Without connectors it only knows the web; with them it can read your mail, update your CRM, post in Slack.",
    tech: "Model Context Protocol (MCP) is an open standard: an MCP server exposes an app's actions as tools the agent can call. Remote servers are hosted by the vendor or a third party, local ones run on your machine. Auth is usually OAuth, with tokens stored for background use.",
    vendors: "Connectors / Apps (ChatGPT; custom MCP via Developer mode), Copilot connectors, Custom connectors (Claude), Connected apps (Gemini), Connectors (Grok). dots reportedly reaches 4,000+ apps through plugins.",
    byVendor: {
      openai: { name: "Connectors / Apps", status: "yes", confidence: "verified", note: "Custom MCP via Developer mode. dots reportedly reaches 4,000+ apps through plugins" },
      microsoft: { name: "Copilot connectors", status: "yes", confidence: "verified" },
      anthropic: { name: "Custom connectors", status: "yes", confidence: "verified" },
      google: { name: "Connected apps", status: "yes", confidence: "verified" },
      xai: { name: "Connectors", status: "yes", confidence: "verified" }
    },
    links: ["apps", "pol", "loop", "event", "res"], confidence: "verified", asOf: "2026-12-10" },
  apps: { layer: "reach", kind: "base", title: "Your apps and data", sub: "mail, calendar, drive",
    exec: "Where the value is: mail, calendar, documents, CRM, chat. An agent is only as useful as what it can reach.",
    tech: "Reached through connectors (APIs), through the browser agent (websites), or through computer use (desktop apps). Your data stays in the source system; the agent reads it into context when needed.",
    vendors: "Google Workspace, Microsoft 365, Slack, Notion and more, depending on the vendor",
    links: ["mcp", "brow", "cu", "event"], confidence: "synthesis", asOf: "2026-12-10" },
  cloud: { layer: "runtime", kind: "base", title: "Vendor cloud computer", sub: "runs while you sleep",
    exec: "The key enabler of always-on: the agent has its own computer in the vendor's cloud, so it keeps working when your laptop is closed.",
    tech: "A per-user, isolated VM or container with a browser, file system and code runtime, kept alive or resumed on demand. It holds credentials for your connectors, which is why security and permissions matter.",
    vendors: "dots: own cloud computer with Chrome; Meta Muse: dedicated secure VM (reported); same pattern at Spark, Duet, Grok Bot",
    byVendor: {
      openai: { name: "dots cloud computer", status: "yes", confidence: "verified", note: "Own cloud computer with Chrome (per OpenAI)" },
      anthropic: { name: "Claude Duet", status: "yes", confidence: "reported", note: "Same pattern reported" },
      google: { name: "Gemini Spark", status: "yes", confidence: "reported", note: "Same pattern reported" },
      xai: { name: "Grok Bot", status: "yes", confidence: "reported", note: "Same pattern reported" },
      meta: { name: "Muse", status: "yes", confidence: "reported", note: "Dedicated secure VM" }
    },
    links: ["loop", "brow", "code", "sched", "pro", "pol"], confidence: "reported", asOf: "2026-12-10" },
  local: { layer: "runtime", kind: "base", title: "Your computer", sub: "local files and apps",
    exec: "Needed for local files and desktop apps. The trade-off: it only works while your computer is on and connected.",
    tech: "A desktop app acts as a bridge: the cloud agent sends commands to it, and it reads and writes in folders you have granted. Local MCP servers and your own browser are reached the same way.",
    vendors: "Folders on your computer: ChatGPT Work, Claude, Tasks (Gemini, Mac app), Grok Bot; Copilot unnamed (per Jisc)",
    byVendor: {
      openai: { name: "ChatGPT Work", status: "yes", confidence: "verified" },
      microsoft: { name: null, status: "yes", confidence: "verified", note: "Offered but unnamed (per Jisc)" },
      anthropic: { name: "Claude", status: "yes", confidence: "verified" },
      google: { name: "Tasks", status: "yes", confidence: "verified", note: "Mac app" },
      xai: { name: "Grok Bot", status: "yes", confidence: "verified" }
    },
    links: ["cu", "brow", "code", "pol"], confidence: "verified", asOf: "2026-12-10" }
};
