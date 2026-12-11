// Block puzzles for the quiz page ("Do I know AI?"). Hand-written, so they are NOT changed by the weekly update.
// Multiple-choice questions are generated from data/catalog.js by quiz.js; only the puzzles live here.
//
// Each puzzle: a use case, and the building blocks (feature ids from catalog.js) that solve it.
//   level:    "beginner" | "intermediate" | "advanced"
//   slots:    one entry per block the player must pick. Each slot lists the feature ids that count as right
//             (more than one id = equally good alternatives). The player picks exactly slots.length blocks.
//   wrong:    blocks shown as distractors. Pick only blocks that are clearly NOT needed for this use case.
//   why:      explanation shown after answering
//   reviewed: true once Martin has checked the puzzle (all 8 approved 2026-12-11). confidence "synthesis" = own analysis.
// The brain (model) and the agent loop are part of every assistant, so they are never used as blocks.
// A puzzle that names a feature id missing from catalog.js is skipped automatically.

window.QUIZ_META = {
  title: "Do I know AI?",
  roundSize: 8,      // questions per round
  puzzlesPerRound: 2 // of which block puzzles
};

window.PUZZLES = [
  {
    id: "voice-news", level: "beginner",
    task: "Ask a question out loud while you cook, and get an answer about today's news, with links to the sources.",
    slots: [["voice"], ["search"]],
    wrong: ["img", "code", "sched", "local", "canvas"],
    why: "Talking needs the speech interface. Today's news is newer than what the model learned in training, so it has to search the web, and web search returns the links.",
    confidence: "synthesis", asOf: "2026-12-11", reviewed: true
  },
  {
    id: "sheet-chart", level: "beginner",
    task: "Upload a spreadsheet of sales figures and get back an Excel file with the totals and a chart.",
    slots: [["files"], ["code"]],
    wrong: ["voice", "sched", "brow", "msg", "video"],
    why: "It first has to read your file (file analysis). Exact maths and a new Excel file come from code execution: the assistant writes and runs a small program instead of guessing the numbers.",
    confidence: "synthesis", asOf: "2026-12-11", reviewed: true
  },
  {
    id: "monday-brief", level: "intermediate",
    task: "Every Monday at 08:00, get a short report on what your competitors announced last week, even if you haven't opened the app.",
    slots: [["sched"], ["search", "res"], ["cloud"]],
    wrong: ["voice", "local", "img", "canvas", "cu"],
    why: "A timetable needs scheduled execution. Fresh news needs web search or deep research. Because it runs while you're away, it has to run in the vendor's cloud, not on your computer.",
    confidence: "synthesis", asOf: "2026-12-11", reviewed: true
  },
  {
    id: "tone-helper", level: "intermediate",
    task: "Set up an assistant once with your company's tone-of-voice guide, so colleagues can reuse it to write customer emails.",
    slots: [["custom"], ["files", "projects"]],
    wrong: ["sched", "brow", "cu", "video", "voice"],
    why: "A reusable, shareable setup with fixed instructions is a custom assistant. The guide itself is uploaded as a file (or kept in a project) so every chat can use it.",
    confidence: "synthesis", asOf: "2026-12-11", reviewed: true
  },
  {
    id: "support-draft", level: "intermediate",
    task: "When a new email arrives in the support inbox, write a draft reply in the email app for a human to send.",
    slots: [["event"], ["mcp"], ["apps"]],
    wrong: ["voice", "img", "video", "local", "canvas"],
    why: "\"When an email arrives\" is an event-driven trigger. The email account is an external data source, and a connector (often MCP) lets the assistant read it and save a draft.",
    confidence: "synthesis", asOf: "2026-12-11", reviewed: true
  },
  {
    id: "inbox-morning", level: "advanced",
    task: "Every morning, even when your laptop is off, sort your inbox and draft replies, but ask you before anything is sent.",
    slots: [["sched"], ["cloud"], ["mcp", "apps"], ["appr"]],
    wrong: ["local", "voice", "img", "canvas", "video"],
    why: "This is the always-on agent: a schedule starts it, it runs in the cloud (your laptop is off, so a local runtime won't work), a connector reaches the mailbox, and human-in-the-loop approval stops it from sending on its own.",
    confidence: "synthesis", asOf: "2026-12-11", reviewed: true
  },
  {
    id: "book-table", level: "advanced",
    task: "Book a table on a small restaurant's website that has no app or integration, and check with you before confirming.",
    slots: [["brow", "cu"], ["appr"]],
    wrong: ["mcp", "sched", "img", "voice", "files"],
    why: "No integration means a connector can't help: the agent has to use the website like a person, with browser automation (or computer use). Booking is consequential, so it asks you first.",
    confidence: "synthesis", asOf: "2026-12-11", reviewed: true
  },
  {
    id: "fix-bug", level: "advanced",
    task: "Fix a bug in your company's code on your own laptop, run the tests, and ask before pushing the change.",
    slots: [["codeagent"], ["local"], ["code"], ["appr"]],
    wrong: ["cloud", "img", "voice", "res", "msg"],
    why: "A coding agent does the work. It runs on your laptop (local runtime), runs the tests with code execution, and asks before risky steps such as pushing code.",
    confidence: "synthesis", asOf: "2026-12-11", reviewed: true
  }
];
