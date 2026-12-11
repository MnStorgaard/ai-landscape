// Guided version: content for the beginner tour (/guide/). Edit texts here, not in guide.js.
//
// INTRO      the short animated intro screens (title, text, icon name, animation)
// USE_CASES  the "what do you want help with" tiles. ready:false = shown as "coming soon".
//   before / after   the before/after demo shown as animated cards
//   feature          catalog feature id (data/catalog.js) used to list tools to try; facts come from the catalog
//   tools            vendor ids to show, in order (kept short on purpose)
//   prompt           the first prompt to copy
//   goodToKnow       honest caveats (for sceptics too)
//   deeper           link into the full site ("Dive deeper")
// Content status: all texts are synthesis drafts (Claude, 2026-12-11), not reviewed by Martin.

window.GUIDE_META = { asOf: "2026-12-11", confidence: "synthesis" };

window.INTRO = [
  { icon: "chat", anim: "pop",
    title: "AI is a helper you talk to.",
    text: "You type or say what you need, in normal words. It answers in seconds." },
  { icon: "wand", anim: "type",
    title: "It is good at words.",
    text: "Writing, shortening, explaining, planning. The boring first draft is done for you." },
  { icon: "eye", anim: "pop",
    title: "It can be wrong.",
    text: "Think of a fast, eager intern. Great start, but you check the work." },
  { icon: "rocket", anim: "pop",
    title: "Let's try it on something real.",
    text: "Pick a task. You'll see the result and get a prompt to copy. About 2 minutes." }
];

window.USE_CASES = [
  {
    id: "trip", ready: true, icon: "plane", color: "#D85A30",
    title: "Plan a trip or event", hook: "A full weekend plan in one minute",
    before: {
      label: "What's in your head",
      text: "Lisbon, 3 days in May, 2 adults, not too touristy, love food, budget around 400 euros each excl. flights... where do I even start?"
    },
    after: {
      label: "AI plan, a few seconds later",
      text: "Day 1  Alfama walk, lunch at a tasca, sunset at a miradouro\nDay 2  Day trip to Sintra by train (40 min)\nDay 3  LX Factory, food market, fado in the evening\n\nBudget check: about 360 euros each"
    },
    feature: "search", tools: ["openai", "google", "microsoft", "mistral", "perplexity"],
    prompt: "Plan a 3-day trip to [city] in [month] for [who]. We like [things you like] and want to avoid [things you don't]. Budget about [amount] per person, excluding travel. Give a simple day-by-day plan with rough costs.",
    tips: ["Works for events too: a birthday, a team day, a family visit.", "Then ask: \"Make day 2 more relaxed\" or \"Add a rainy-day option\"."],
    goodToKnow: ["Opening hours and prices can be out of date. Check before you book.", "It doesn't book anything for you here. You stay in control."],
    deeper: { text: "See which assistants search the web", href: "../matrix.html?f=search" }
  },
  {
    id: "learn", ready: true, icon: "bulb", color: "#7F77DD",
    title: "Learn something new", hook: "Any topic, explained your way",
    before: {
      label: "What you read online",
      text: "Inflation is a sustained increase in the general price level of goods and services, measured by indices such as the CPI, eroding purchasing power..."
    },
    after: {
      label: "Asked to explain it simply",
      text: "Inflation means your money buys a bit less each year.\n\nLast year 100 kr bought 10 buns. Now it buys 9.\n\nWant a 3-question quiz to check you got it?"
    },
    feature: "chat", tools: ["openai", "google", "anthropic", "microsoft", "mistral"],
    prompt: "Explain [topic] to me like I'm a smart beginner. Use an everyday example, keep it under 100 words, then ask me 3 quick questions to check I understood.",
    tips: ["Say what you already know: \"I know the basics, go one level deeper.\"", "Ask it to quiz you. Answering is how it sticks."],
    goodToKnow: ["It can sound sure and still be wrong. For important facts, ask for sources and check them.", "Great for getting started. A good book or teacher still goes deeper."],
    deeper: { text: "Look up AI terms in the Dictionary", href: "../dictionary.html" }
  },
  { id: "career",  ready: false, icon: "case",  color: "#0E7C86", title: "Job and career",     hook: "CV, cover letter, interview practice" },
  { id: "ideas",   ready: false, icon: "spark", color: "#D4537E", title: "Brainstorm ideas",   hook: "Gifts, party themes, names" },
  { id: "images",  ready: false, icon: "image", color: "#9B51E0", title: "Photos and images",  hook: "Make an invite, fix a photo" },
  { id: "app",     ready: false, icon: "app",   color: "#E07A1F", title: "Build my first personal app", hook: "A private app, no coding needed" },
  { id: "connect", ready: false, icon: "plug",  color: "#2E9E5B", title: "Set up connections",  hook: "Link your mailbox to AI tools, and why" }
];
