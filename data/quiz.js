// Content for the quiz page ("Do I know AI?"). Hand-written, so it is NOT changed by the weekly update.
// Goal (Martin, 2026-12-11): test general practitioner knowledge of AI, not facts you can only learn on this site.
// No vendor trivia. Each round: random questions + block puzzles for the chosen level, in random order.
//
// QUESTIONS: 10 per level.
//   type:    "difference" (spot the difference) | "tool" (pick the right tool) | "myth" (myth or fact)
//   q:       the question. right: the right answer; wrong: wrong answers (options are shuffled).
//            For type "myth": fact = true if the statement is a fact, false if it is a myth.
//   why:     explanation shown after answering
//   term:    Dictionary term id (dictionary.html#<term>); source: key in DICTIONARY_META.sources
//   confidence, asOf: as everywhere on the site. reviewed: false until Martin has checked it.
//
// PUZZLES: the block puzzles.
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
  roundSize: 10,     // questions per round
  puzzlesPerRound: 2 // of which block puzzles
};

const Q = (id, level, type, q, a, why, term, source, confidence) =>
  Object.assign({ id, level, type, q, why, term, source, confidence, asOf: "2026-12-11", reviewed: false }, a);

window.QUESTIONS = [
  // ---------- Beginner ----------
  Q("b-news", "beginner", "myth", "A chat assistant knows today's news, even when it doesn't search the web.", { fact: false },
    "The model learned from data up to a cut-off date. For anything newer it has to search the web, and good assistants show the links they used.", "llm", "crfm", "verified"),
  Q("b-genai-llm", "beginner", "difference", "What is the difference between generative AI and an LLM?",
    { right: "An LLM is one kind of generative AI: the kind that writes text", wrong: ["They are two names for the same thing", "Generative AI makes only images; LLMs make only text", "An LLM is the app; generative AI is the model inside it"] },
    "Generative AI is the umbrella for AI that creates content: text, images, audio, video. A large language model (LLM) is the text-and-language member of that family.", "genai", "nist", "verified"),
  Q("b-hallu", "beginner", "myth", "AI can invent facts, sources or quotes that sound convincing but are false.", { fact: true },
    "This is called hallucination (or confabulation). It is why you should check important answers against the source.", "hall", "nist600", "verified"),
  Q("b-pdf", "beginner", "tool", "You want answers about a long contract you have as a PDF. What do you do?",
    { right: "Upload the file so the AI can read it", wrong: ["Ask the AI to recall the contract from its training", "Turn on image generation", "Set up a scheduled task"] },
    "The AI has never seen your private document. Uploading it puts the text in front of the model (its context), so it can answer from it, and you can ask it to quote the passages.", "ctx", "own", "reported"),
  Q("b-prompt", "beginner", "difference", "What is a prompt?",
    { right: "The instruction or question you give the AI", wrong: ["The answer the AI gives back", "A setting that makes the AI faster", "A safety filter that blocks bad answers"] },
    "Prompting is telling the AI what you want. Clear prompts with context and an example usually give better answers.", "prompting", "brown", "reported"),
  Q("b-learns", "beginner", "myth", "When you chat with an AI assistant, it immediately updates its model with what you told it.", { fact: false },
    "The model's learned settings (parameters) are fixed once it is trained; using it is called inference. Memory features save notes about you separately, and your chats may be used to train future versions, but nothing changes the model while you chat.", "infer", "iso", "verified"),
  Q("b-image", "beginner", "tool", "You want an illustration for a birthday invitation. Which feature do you need?",
    { right: "Image generation", wrong: ["Web search", "Voice mode", "A scheduled task"] },
    "Image generation turns a text description into a picture. Many image models are diffusion models, which build the picture up step by step from noise.", "diff", "dlbook", "verified"),
  Q("b-agent", "beginner", "difference", "What is the difference between an AI assistant and an AI agent?",
    { right: "An assistant answers you; an agent takes actions, step by step, towards a goal", wrong: ["An agent is a chatbot with a voice", "An assistant runs on your phone; an agent only runs on servers", "There is no difference; both are marketing words"] },
    "An agent uses tools (a browser, your apps, code) to act on its own towards a goal, checking results as it goes. An assistant mainly answers in the chat.", "agent", "iso", "verified"),
  Q("b-same", "beginner", "myth", "If you ask an AI the exact same question twice, you always get the exact same answer.", { fact: false },
    "A language model predicts the next word with probabilities and usually samples from them, so wording, and sometimes content, varies between tries.", "lm", "dlbook", "verified"),
  Q("b-hitl", "beginner", "tool", "You want the AI to check with you before it sends an email on your behalf. What is this called?",
    { right: "Human in the loop", wrong: ["Hallucination", "Fine-tuning", "Prompt injection"] },
    "Human in the loop means a person approves important actions before they happen. It is the key safeguard when AI acts for you.", "hitl", "nist600", "verified"),

  // ---------- Intermediate ----------
  Q("i-agentic-always", "intermediate", "difference", "Agentic AI vs an always-on agent: what is the difference?",
    { right: "Agentic AI is the broad label for AI that carries out tasks; an always-on agent is one kind that keeps working while you are away, started by a schedule or an event", wrong: ["They mean exactly the same", "An always-on agent uses a smarter model than agentic AI", "Agentic AI runs only in the cloud; always-on agents only on your PC"] },
    "Agentic AI is an umbrella term. An always-on agent is agentic AI plus a runtime that stays available (usually in the vendor's cloud) and triggers that start it without you.", "always", "sapkota", "reported"),
  Q("i-rag", "intermediate", "difference", "What does RAG (retrieval-augmented generation) do?",
    { right: "Looks up relevant documents first, then writes the answer using them", wrong: ["Retrains the model on your documents", "Generates random answers to test the model", "Shrinks a big model into a smaller one"] },
    "RAG retrieves passages (from the web or your own documents) at question time and gives them to the model. Answers stay current and can cite their sources, without retraining.", "rag", "lewis", "verified"),
  Q("i-policies", "intermediate", "tool", "Your company wants AI to answer from its own policy documents, which change every month. What do you usually try first?",
    { right: "RAG: let the AI search the documents when a question comes in", wrong: ["Fine-tune the model on the documents every month", "Train a new model from scratch", "Paste nothing and trust the model"] },
    "Retrieval keeps answers in step with the latest version and can show which document it used. Fine-tuning is better for changing style or behaviour than for facts that change often.", "rag", "lewis", "reported"),
  Q("i-ft-prompt", "intermediate", "difference", "Fine-tuning vs prompting: what is the difference?",
    { right: "Fine-tuning changes the model with extra training; prompting only changes the instructions you give it", wrong: ["They are the same thing", "Prompting changes the model; fine-tuning only changes the instructions", "Fine-tuning is just a longer prompt"] },
    "Prompting is cheap and instant. Fine-tuning trains the model further on examples for a specific job, which costs more effort and must be redone for new models.", "ft", "crfm", "verified"),
  Q("i-context", "intermediate", "myth", "A bigger context window means the AI remembers you across all your future chats.", { fact: false },
    "The context window is how much text the model can see at once in one conversation. Remembering you between chats is a separate memory feature.", "ctx", "own", "reported"),
  Q("i-crm", "intermediate", "tool", "You want the AI to read and update customer records in your CRM. What connects the two?",
    { right: "A connector, for example using MCP", wrong: ["A bigger model", "Image generation", "Chain-of-thought prompting"] },
    "Connectors give the AI access to an app's data and actions. The Model Context Protocol (MCP) is the open standard many assistants use for this.", "mcp", "mcp", "verified"),
  Q("i-wf-agent", "intermediate", "difference", "An AI workflow vs an AI agent: what is the difference?",
    { right: "A workflow follows steps a person designed; an agent decides its own next steps", wrong: ["A workflow uses AI; an agent doesn't", "An agent always follows a fixed recipe", "A workflow can only have one step"] },
    "In a workflow the path is set in advance and AI does some steps. An agent chooses which tools to use and in what order, which is more flexible but less predictable.", "wf", "anth", "verified"),
  Q("i-pinj", "intermediate", "myth", "Text hidden in a web page or an email can trick an AI agent into doing something you never asked for.", { fact: true },
    "This is prompt injection: instructions planted in content the AI reads. It is the top risk on OWASP's list for LLM applications, and a reason to keep a human in the loop.", "pinj", "owasp", "verified"),
  Q("i-token", "intermediate", "difference", "What is a token?",
    { right: "A chunk of text, often part of a word, that the model reads and writes; limits and prices are counted in tokens", wrong: ["The password you sign in with", "A coin you buy to pay for AI", "One whole sentence"] },
    "Models split text into tokens. In English a token is roughly three-quarters of a word on average, so context windows and API prices are measured in tokens.", "token", "dlbook", "verified"),
  Q("i-monday", "intermediate", "tool", "You want a summary of last week's sales emails every Monday at 08:00, without asking for it. What makes it run by itself?",
    { right: "A scheduled task (time-based trigger)", wrong: ["A longer prompt", "A reasoning model", "Voice mode"] },
    "A scheduler stores your request and starts the agent at the set times. Because you may not be online, it normally runs in the vendor's cloud.", "always", "own", "synthesis"),

  // ---------- Advanced ----------
  Q("a-fm-llm", "advanced", "difference", "Foundation model vs LLM: what is the relationship?",
    { right: "A foundation model is a large model trained broadly and adapted to many tasks; an LLM is a foundation model for language", wrong: ["They are unrelated", "An LLM is bigger than any foundation model", "A foundation model is the app; an LLM is the server it runs on"] },
    "\"Foundation model\" stresses being a general base for many uses (text, images, code). Most LLMs are foundation models, but foundation models also include image and multimodal models.", "fm", "crfm", "verified"),
  Q("a-pinj-defence", "advanced", "tool", "An agent can send email and also reads untrusted web pages. What best limits the damage from prompt injection?",
    { right: "Ask a human before consequential actions, and give the agent only the tools it needs", wrong: ["Use a bigger model", "Turn off chain-of-thought", "Use a longer context window"] },
    "No model reliably ignores planted instructions yet. The practical defence is limiting what the agent can do (least privilege) and having a person approve risky steps.", "pinj", "owasp", "reported"),
  Q("a-mcp-a2a", "advanced", "difference", "MCP vs A2A: what is the difference?",
    { right: "MCP connects an AI to tools and data; A2A lets agents talk to other agents", wrong: ["A2A connects AI to tools; MCP connects agents to each other", "They are two names for the same protocol", "Both are closed standards owned by one vendor"] },
    "The Model Context Protocol plugs apps and data sources into an AI. Agent2Agent lets independent agents find each other and hand over tasks. Both are open standards hosted by the Linux Foundation.", "a2a", "a2a", "verified"),
  Q("a-reason-hallu", "advanced", "myth", "Reasoning models, which think before they answer, no longer hallucinate.", { fact: false },
    "Thinking first often improves accuracy on hard problems, but reasoning models can still make things up. Checking sources is still needed.", "hall", "nist600", "reported"),
  Q("a-local", "advanced", "tool", "You need a model that runs on a laptop without sending any data to the cloud. What do you look for?",
    { right: "A small or open-weight model that you can run locally", wrong: ["The largest frontier model", "A deep research agent", "A cloud runtime"] },
    "Open-weight models can be downloaded and run on your own hardware; small language models are compact enough for a laptop. Frontier models usually run only on the vendor's servers.", "open", "osi", "reported"),
  Q("a-pre-post", "advanced", "difference", "Pre-training vs post-training: what is the difference?",
    { right: "Pre-training learns general patterns from huge amounts of data; post-training (e.g. RLHF) shapes it into a helpful, safe assistant", wrong: ["Pre-training happens on your device; post-training in the cloud", "Post-training is when you use the model", "They are the same step under two names"] },
    "Pre-training produces a raw model that predicts text. Post-training, with techniques like reinforcement learning from human feedback, teaches it to follow instructions and behave well.", "post", "ouyang", "verified"),
  Q("a-emb", "advanced", "difference", "What is an embedding used for in RAG?",
    { right: "Turning text into numbers that capture meaning, so passages with similar meaning can be found", wrong: ["Encrypting documents so the AI can't read them", "Compressing the model to save memory", "Embedding ads in AI answers"] },
    "Embeddings place text as points in a space where similar meanings sit close together. A vector database uses them to find the passages most related to a question.", "emb", "dlbook", "verified"),
  Q("a-wf-choice", "advanced", "tool", "A task has clear, fixed steps that must run the same way every time, like extracting data from invoices. What fits best?",
    { right: "A workflow: predictable and easier to test", wrong: ["A fully autonomous agent", "A multi-agent system", "A bigger model with no structure"] },
    "Anthropic's guidance: start with the simplest solution. Workflows suit well-defined tasks; agents earn their extra cost and risk when the steps can't be known in advance.", "wf", "anth", "verified"),
  Q("a-deployer", "advanced", "myth", "Under the EU AI Act, a company that uses an AI system at work (a deployer) has obligations too, not only the company that built it (the provider).", { fact: true },
    "The AI Act assigns duties to both providers and deployers. For example, deployers of high-risk systems must use them as instructed and ensure human oversight.", "eurole", "eu", "verified"),
  Q("a-distill", "advanced", "difference", "What is distillation?",
    { right: "Training a smaller model to copy a larger one, so it is cheaper and faster", wrong: ["Filtering harmful content out of answers", "Summarising a long document", "Removing personal data from training data"] },
    "In distillation a large \"teacher\" model's outputs train a small \"student\" model. Many fast and cheap model versions are made this way.", "distill", "hinton", "verified")
];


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
