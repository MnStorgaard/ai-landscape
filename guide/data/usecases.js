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
//   levels           optional: a multi-level case (see "app"). Each level has steps; step types:
//                    concept (3 icon cards), ba (before/after; after.mock = a clickable mini app),
//                    prompt (prompt, tips, feature + tools from the catalog, extraTools from EXTRA_TOOLS),
//                    gtk (good to know), ideas (inspiration cards), howto (numbered steps)
// EXTRA_TOOLS      tools outside the 12-vendor catalog, with their own source, confidence and asOf.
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

window.EXTRA_TOOLS = {
  lovable: { name: "Lovable", url: "https://lovable.dev", free: "Free plan: 5 build credits a day, max 30 a month; share privately with up to 10 people", paid: "Pro from $25/month", eu: null, confidence: "verified", asOf: "2026-12-11", source: "https://docs.lovable.dev/introduction/subscription-plans" },
  bolt: { name: "Bolt", url: "https://bolt.new", free: "Free plan: 1M tokens a month (300K a day), hosting and databases, Bolt branding on your site", paid: "Paid plans available", eu: null, confidence: "verified", asOf: "2026-12-11", source: "https://www.bolt.new/pricing" }
};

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
  {
    id: "app", ready: true, icon: "app", color: "#E07A1F",
    title: "Build my first personal app", hook: "A private app, no coding needed",
    levels: [
      {
        name: "Make it", title: "A tiny app from one sentence",
        steps: [
          { type: "concept", heading: "An app is just a page that does a job for you",
            cards: [
              { icon: "chat", title: "You describe it", text: "\"A chore list for my family.\"" },
              { icon: "wand", title: "AI builds it", text: "It writes the app in about a minute." },
              { icon: "check", title: "You use it", text: "Tap, tick, done. No coding." }
            ] },
          { type: "ba", heading: "From a family argument to an app",
            before: { label: "The problem", text: "\"Whose turn is it to do the dishes?\" Every. Single. Night." },
            after: { label: "Your app, a minute later. Try ticking a box", mock: { title: "Family chores", items: ["Mon · Dishes · Anna", "Tue · Dishes · Leo", "Wed · Bins · Sam", "Thu · Dishes · Mia"] } } },
          { type: "prompt", heading: "Copy this into an AI chat",
            prompt: "Make a simple chore tracker app for my family of 4: Anna, Leo, Sam and Mia. Show this week's chores, who does what, and let me tick them off. Make it colourful and easy to use on a phone.",
            tips: ["Change the names and chores to yours.", "Not quite right? Say \"bigger buttons\" or \"add a points score\"."],
            feature: "canvas", tools: ["anthropic", "google", "mistral"],
            toolsNote: "These show the app right next to the chat." },
          { type: "gtk", items: ["This first version lives in the chat. It may forget your ticks when you close it. Level 2 fixes that.", "Don't put passwords, health or bank details in it."] }
        ]
      },
      {
        name: "Make it last", title: "Give it memory, a link and a lock",
        steps: [
          { type: "concept", heading: "Three things turn a toy into a real app",
            cards: [
              { icon: "book", title: "Memory", text: "It remembers ticks, like a notebook the app writes in. Techies say \"database\"." },
              { icon: "link", title: "Its own link", text: "Open it from any phone, like a website." },
              { icon: "lock", title: "A lock", text: "Only people you invite can get in." }
            ] },
          { type: "ba", heading: "Level 1 vs level 2",
            before: { label: "Level 1", text: "Lives in a chat.\nForgets when you close it.\nOnly you can see it." },
            after: { label: "Level 2", text: "Has its own link.\nRemembers who did what.\nThe whole family logs in.\nWeekly score: Leo is winning." } },
          { type: "prompt", heading: "Use an app builder for this",
            prompt: "Build a private family chore tracker. 4 family members log in with their email. Each week, assign chores fairly, let people tick them off, and save who did what. Show a weekly score. Mobile-first, friendly colours. Only invited people can open it.",
            tips: ["App builders are made for this step. You chat, they build and host it.", "Ask for one change at a time. It's easier to undo."],
            extraTools: ["lovable", "bolt"] },
          { type: "gtk", items: ["Free plans have daily limits, and every change uses some. Small, clear requests go further.", "Check it's set to private before you add family details."] }
        ]
      },
      {
        name: "Take it further", title: "Your own ideas, step by step",
        steps: [
          { type: "ideas", heading: "Steal an idea",
            items: [
              { icon: "coin", title: "Budget buddy", text: "Log spending, see where the money went." },
              { icon: "leaf", title: "Plant reminder", text: "Which plant needs water today." },
              { icon: "book", title: "Reading log", text: "Kids earn stars for every book." },
              { icon: "food", title: "Recipe box", text: "Your family recipes, searchable." },
              { icon: "case", title: "Packing list", text: "Never forget the charger again." },
              { icon: "spark", title: "Habit streaks", text: "Tick a box, keep the streak." }
            ] },
          { type: "concept", heading: "Next step: connect it to your life",
            cards: [
              { icon: "mail", title: "Email", text: "Send everyone their chores on Monday." },
              { icon: "cal", title: "Calendar", text: "Put tasks in the family calendar." },
              { icon: "plug", title: "Other apps", text: "Most builders can link to common services. More in \"Set up connections\"." }
            ] },
          { type: "howto", heading: "How to build your own",
            items: [
              "Write 3 lines: who it's for, what it must do, what it must never do.",
              "Build the smallest version first. One screen is fine.",
              "Test it on your phone. Ask for one fix at a time.",
              "If a change breaks it, ask the builder to go back to the last version.",
              "Invite one person to try it and watch them use it.",
              "Add one connection, like a Monday email. Then stop and enjoy it."
            ] },
          { type: "gtk", items: ["Keep it personal and small. Apps that hold other people's data come with responsibility.", "Paid plans start at about $25 a month. You don't need one to learn."] }
        ]
      }
    ]
  },
  { id: "career",  ready: false, icon: "case",  color: "#0E7C86", title: "Job and career",     hook: "CV, cover letter, interview practice" },
  { id: "ideas",   ready: false, icon: "spark", color: "#D4537E", title: "Brainstorm ideas",   hook: "Gifts, party themes, names" },
  { id: "images",  ready: false, icon: "image", color: "#9B51E0", title: "Photos and images",  hook: "Make an invite, fix a photo" },
  { id: "connect", ready: false, icon: "plug",  color: "#2E9E5B", title: "Set up connections",  hook: "Link your mailbox to AI tools, and why" }
];
