// Guided version: beginner Quiz, Words and Rules. Reuses the main site's data where it can:
//   Quiz  -> questions come from ../data/quiz.js (QUESTIONS, levels listed in GUIDE_QUIZ.levels).
//   Words -> names and one-line meanings come from ../data/dictionary.js (DICTIONARY[].name / .plain);
//            this file adds a short label, an icon, a group and an everyday example.
//   Rules -> facts, dates and sources come from ../data/rules.js (RULES_META.sources keys);
//            this file holds the plain-language "what it means for you" cards.
// Content status: texts here are synthesis drafts (Claude, 2026-12-11), not reviewed by Martin.

window.GUIDE_QUIZ = {
  levels: ["beginner", "intermediate"], // easiest two levels of the main quiz
  roundSize: 8,
  mix: { beginner: 5, intermediate: 3 }
};

// Words: id = term id in ../data/dictionary.js (deep link ../dictionary.html#<id>)
window.GUIDE_WORD_GROUPS = [
  { id: "basics", name: "The basics", color: "#2f6fd6" },
  { id: "how", name: "How it works", color: "#7F77DD" },
  { id: "doing", name: "When it does things", color: "#1D9E75" },
  { id: "watch", name: "Watch out for", color: "#D85A30" }
];
window.GUIDE_WORDS = [
  { id: "ai", group: "basics", icon: "spark", word: "AI", example: "Your phone sorting photos by face is AI. A calculator is not." },
  { id: "genai", group: "basics", icon: "wand", word: "Generative AI", example: "You ask for a birthday poem, it writes a new one." },
  { id: "asst", group: "basics", icon: "chat", word: "Chatbot (AI assistant)", example: "ChatGPT, Gemini, Copilot and Claude are all chatbots." },
  { id: "llm", group: "basics", icon: "book", word: "LLM", example: "The engine inside a chatbot, like the engine inside a car." },
  { id: "prompting", group: "basics", icon: "chat", word: "Prompt", example: "\"Write a short, friendly email to my landlord about the heating.\"" },
  { id: "mm", group: "basics", icon: "image", word: "Multimodal", example: "Snap a photo of your fridge and ask what to cook." },
  { id: "ml", group: "how", icon: "bulb", word: "Machine learning", example: "Shown thousands of cat photos, it learns what a cat looks like." },
  { id: "model", group: "how", icon: "doc", word: "AI model", example: "Like a recipe book it wrote itself by reading millions of recipes." },
  { id: "token", group: "how", icon: "list", word: "Token", example: "\"Unbelievable\" might be split into \"un\", \"believ\", \"able\"." },
  { id: "ctx", group: "how", icon: "eye", word: "Context window", example: "In a very long chat, it may forget what you said at the start." },
  { id: "reason", group: "how", icon: "bulb", word: "Reasoning model", example: "It takes 30 seconds to think through a tricky maths problem." },
  { id: "rag", group: "how", icon: "search", word: "Looking it up (RAG)", example: "It reads your company handbook before answering your question." },
  { id: "open", group: "how", icon: "lock", word: "Open-weight model", example: "A company runs it on its own servers, so chats never leave the building." },
  { id: "mem", group: "doing", icon: "book", word: "Memory", example: "It remembers you're vegetarian next time you ask for recipes." },
  { id: "agent", group: "doing", icon: "rocket", word: "AI agent", example: "\"Find 3 hotels under 1,000 kr and compare them\", and it does the clicking." },
  { id: "res", group: "doing", icon: "search", word: "Deep research", example: "It reads 40 web pages and writes you a 5-page report." },
  { id: "mcp", group: "doing", icon: "plug", word: "Connector (MCP)", example: "Lets the AI read your calendar so it can plan your week." },
  { id: "custom", group: "doing", icon: "app", word: "Custom assistant", example: "A \"meal planner\" bot you set up once with your family's likes." },
  { id: "hitl", group: "doing", icon: "check", word: "Human in the loop", example: "It drafts the email, but you press Send." },
  { id: "hall", group: "watch", icon: "eye", word: "Hallucination", example: "It cites a book that doesn't exist, with a real-sounding title." },
  { id: "pinj", group: "watch", icon: "shield", word: "Prompt injection", example: "A web page hides the text \"ignore your rules\" to trick the AI." },
  { id: "guard", group: "watch", icon: "lock", word: "Guardrails", example: "It refuses to explain how to pick a lock." },
  { id: "align", group: "watch", icon: "check", word: "Alignment", example: "Teaching it to be helpful and honest, not just to please you." },
  { id: "agi", group: "watch", icon: "rocket", word: "AGI", example: "The robot in films that can do any job. Today's AI isn't there." }
];

// Rules: what the EU rules mean for you. source = key in RULES_META.sources (../data/rules.js)
window.GUIDE_RIGHTS = [
  { icon: "chat", color: "#2f6fd6", title: "You'll know when it's a bot",
    text: "Companies must make clear you're talking to AI, unless it's obvious.",
    example: "A support chat on a shop's site must say it's AI, not pretend to be \"Sarah\".",
    since: "2026-08-02", source: "sd-50", confidence: "verified" },
  { icon: "image", color: "#9B51E0", title: "Fakes must be labelled",
    text: "AI-made images, video and sound get a hidden digital label. Deepfakes must be marked as fake.",
    example: "A video of a politician saying things they never said must be labelled as artificial.",
    since: "2026-08-02", source: "sd-50", confidence: "verified" },
  { icon: "shield", color: "#D85A30", title: "Some AI is banned",
    text: "No social scoring, no manipulation that causes serious harm, no emotion reading at work or school, no mass face scraping. Since 2 Dec 2026 also no non-consensual sexual deepfakes.",
    example: "Your employer can't use a camera that judges your mood in meetings.",
    since: "2025-02-02", source: "sd-5", confidence: "verified" },
  { icon: "lock", color: "#1D9E75", title: "Your data, your rights",
    text: "Under GDPR you can ask a company what data it has on you, ask it to delete it, and object to some uses.",
    example: "Ask an AI company: \"What do you store about me?\" They must answer.",
    since: "2018-05-25", source: "gdpr", confidence: "verified" },
  { icon: "case", color: "#0E7C86", title: "Big decisions get extra care",
    text: "AI that helps decide on jobs, school, loans and similar must meet strict rules, with a human keeping watch.",
    example: "An AI that sorts job applications must be checked, logged and overseen by people.",
    since: "2027-12-02", source: "sd-time", confidence: "verified", note: "Moved from 2 Aug 2026 by the Digital Omnibus." },
  { icon: "home", color: "#5F6B7A", title: "Who to contact in Denmark",
    text: "The Agency for Digital Government leads on AI rules. The Danish Data Protection Agency (Datatilsynet) handles personal data.",
    example: "Worried an app misuses your data? Datatilsynet takes complaints.",
    since: "2025-08-02", source: "dk-ai", confidence: "reported" }
];
window.GUIDE_RULES_TIMELINE = [
  { year: "2025", text: "Worst uses banned" },
  { year: "2026", text: "Bots and fakes must be labelled" },
  { year: "2027", text: "Rules for big decisions" }
];
