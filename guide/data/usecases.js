// Guided version: content for the beginner tour (/guide/). Edit texts here, not in guide.js.
//
// INTRO      the short animated intro screens (title, text, icon name, animation)
// USE_CASES  the "what do you want help with" tiles. ready:false = shown as "coming soon".
//   before / after   the before/after demo shown as animated cards
//   tools            vendor ids, or "vendor:feature" to use another catalog feature for that vendor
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

window.GUIDE_META = {
  asOf: "2026-12-11", confidence: "synthesis",
  // Why these 9 tasks: Martin's picks (2026-12-11) plus the 2 most common everyday uses found in research.
  sources: [
    { name: "OpenAI / NBER — How people use ChatGPT (15 Sep 2025): ~70% of use is non-work; 'Asking' (seeking information, advice) is 49% of messages", url: "https://openai.com/index/how-people-are-using-chatgpt/", confidence: "reported" },
    { name: "BCG — Consumers trust AI to buy better (Dec 2025/Jan 2026): shopping research and recommendations is the 3rd most popular GenAI use; 9,000+ respondents in 9 countries", url: "https://www.bcg.com/publications/2026/consumers-trust-ai-to-buy-better-brands-must-adapt", confidence: "reported" },
    { name: "Lovable docs — Google Workspace connectors (Gmail, Calendar)", url: "https://docs.lovable.dev/integrations/google-workspace", confidence: "verified" }
  ]
};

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
    text: "Pick a guide. You'll see the result and get a prompt to copy. About 2 minutes." }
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
  {
    id: "answers", ready: true, icon: "search", color: "#0B8A8A",
    title: "Find answers you can trust", hook: "Quick answers, with the sources to check",
    levels: [
      {
        name: "Ask it", title: "A quick answer with sources",
        steps: [
          { type: "concept", heading: "Like a search engine that reads the pages for you",
            cards: [
              { icon: "chat", title: "Ask a real question", text: "In full sentences, like to a friend." },
              { icon: "search", title: "It searches the web", text: "Reads several pages in seconds." },
              { icon: "link", title: "Answer + sources", text: "Little links show where each fact came from." }
            ] },
          { type: "ba", heading: "10 tabs vs one answer",
            before: { label: "The old way", text: "\"best time to visit Iceland northern lights\"\n10 blue links, 3 ads, 2 forums that disagree..." },
            after: { label: "Asked an AI with web search", text: "Best chance: late September to March, on dark, clear nights away from city lights. [1][2]\n\nTip: check the aurora forecast the same day. [3]" } },
          { type: "prompt", heading: "Ask your own question",
            prompt: "[Your question]. Answer in 3 short points, and link the sources you used for each point.",
            tips: ["Click a source or two. If they don't say what the AI said, trust the source.", "Add \"for someone living in Denmark\" to get local answers."],
            feature: "search", tools: ["perplexity", "google", "openai", "mistral"] },
          { type: "gtk", items: ["It can mix up sources or make up a link. A quick click tells you.", "For health, money or legal questions, use it to prepare, then ask a professional."] }
        ]
      },
      {
        name: "Dig deeper", title: "A full report while you get coffee",
        steps: [
          { type: "concept", heading: "Deep research: an AI that does the homework",
            cards: [
              { icon: "list", title: "It makes a plan", text: "Breaks your question into smaller ones." },
              { icon: "search", title: "Reads dozens of pages", text: "Takes 5 to 20 minutes. You can leave." },
              { icon: "doc", title: "Writes a report", text: "Pages with headings and sources." }
            ] },
          { type: "ba", heading: "A big decision, made easier",
            before: { label: "Your question", text: "\"Should we get a heat pump for our house in Denmark? What does it cost, and what support is there?\"" },
            after: { label: "Deep research report (example)", text: "1. What a heat pump is (in plain words)\n2. Typical costs for a house like yours\n3. Support schemes and how to apply\n4. Pros, cons, questions to ask an installer\n\n24 sources" } },
          { type: "prompt", heading: "Turn on deep research, then ask",
            prompt: "Research [big question] for me. I live in [country]. Compare the main options, give rough costs, list what to watch out for, and end with 5 questions I should ask an expert. Cite your sources.",
            tips: ["Look for a button called Deep research or Research.", "Free plans often limit how many you can run per month."],
            feature: "res", tools: ["mistral", "perplexity", "google", "openai"] },
          { type: "gtk", items: ["A long report can still be wrong. Spot-check the 3 facts that matter most to your decision.", "Sources can be old. Look at the dates."] }
        ]
      },
      {
        name: "Make it yours", title: "Research like a pro",
        steps: [
          { type: "ideas", heading: "Things people research with AI",
            items: [
              { icon: "leaf", title: "Health questions", text: "Prepare for a doctor's visit." },
              { icon: "coin", title: "Money", text: "Compare loans, savings, pensions." },
              { icon: "home", title: "Home", text: "Renovation, energy, moving." },
              { icon: "bulb", title: "A new hobby", text: "Where to start, what to buy." },
              { icon: "case", title: "A new job", text: "Understand a company before the interview." },
              { icon: "plane", title: "Big trips", text: "Visas, vaccines, seasons." }
            ] },
          { type: "howto", heading: "5 habits for answers you can trust",
            items: [
              "Ask for sources every time. No sources, no trust.",
              "Ask \"What would someone who disagrees say?\"",
              "Check the date of each source.",
              "Keep your research in one place: a project or notebook in your AI app.",
              "For the final decision, check the most important fact yourself."
            ] },
          { type: "gtk", items: ["AI is great at the first 80%. The last 20% (your situation, the fine print) is on you.", "Don't share personal ID numbers or full medical records."] }
        ]
      }
    ]
  },
  {
    id: "shop", ready: true, icon: "cart", color: "#C2410C",
    title: "Shop smarter", hook: "Compare products in minutes, not evenings",
    before: {
      label: "Your evening",
      text: "Need a robot vacuum. 14 tabs open. Every review says something different. Is 'HEPA' important? Is 3,000 kr enough?"
    },
    after: {
      label: "AI comparison (example)",
      text: "For a 70 m² flat with a cat, under 3,000 kr:\n\nPick A: best for pet hair\nPick B: quietest, smaller bin\nPick C: cheapest, no app\n\nSkip: mopping add-ons, you said you have carpets."
    },
    feature: "search", tools: ["perplexity", "google", "openai", "microsoft", "mistral"],
    prompt: "Help me choose a [product]. My budget is [amount] and I live in [country]. What matters to me: [needs]. Explain which features matter and which don't, then compare 3 options in a short table with price, pros and cons. Link your sources.",
    tips: ["Tell it what you DON'T need. It cuts the list fast.", "Ask: \"What do unhappy owners complain about?\""],
    goodToKnow: ["Prices and stock change daily. Check the price in the shop before you buy.", "Don't assume the picks are neutral or complete. Compare at least 2 shops."],
    deeper: { text: "See which assistants search the web", href: "../matrix.html?f=search" }
  },
  {
    id: "career", ready: true, icon: "case", color: "#0E7C86",
    title: "Job and career", hook: "CV, cover letter, interview practice",
    levels: [
      {
        name: "Polish your CV", title: "A sharper CV in 10 minutes",
        steps: [
          { type: "ba", heading: "Same job, stronger words",
            before: { label: "Your CV today", text: "Responsible for customer service. Worked with the team on complaints." },
            after: { label: "AI rewrite (example)", text: "Led a 6-person customer service team handling 300 cases a week.\nCut complaint response time from 3 days to 1." } },
          { type: "prompt", heading: "Paste your CV after this prompt",
            prompt: "Here is my CV. Rewrite the bullet points so they show results, not just duties. Keep it honest: if a number is missing, ask me instead of guessing. Then list the 3 weakest spots. [paste your CV]",
            tips: ["Remove your address and phone number first. It doesn't need them.", "Answer its questions. Real numbers make the best CV."],
            feature: "chat", tools: ["openai", "google", "anthropic", "microsoft", "mistral"] },
          { type: "gtk", items: ["Never let it invent results. Recruiters ask about every line.", "Make it sound like you. Ask for \"less formal\" if needed."] }
        ]
      },
      {
        name: "Fit the job", title: "Tailor it to one job ad",
        steps: [
          { type: "concept", heading: "One CV for every job doesn't work",
            cards: [
              { icon: "doc", title: "Paste the job ad", text: "AI spots what they really want." },
              { icon: "check", title: "Match your CV", text: "It moves your best fits to the top." },
              { icon: "mail", title: "Draft the letter", text: "A cover letter that answers the ad." }
            ] },
          { type: "prompt", heading: "Give it the ad and your CV",
            prompt: "Here is a job ad and my CV. 1) List the 5 things they care most about. 2) Show where my CV matches and where it's weak. 3) Write a short cover letter (under 250 words) in a warm, direct tone. Don't invent experience. [paste job ad] [paste CV]",
            tips: ["Ask: \"What would make the hiring manager say no?\"", "Edit the letter so the first sentence is yours."],
            feature: "chat", tools: ["openai", "google", "anthropic", "microsoft", "mistral"] },
          { type: "gtk", items: ["Recruiters see many AI letters. A personal detail beats perfect wording.", "Read the company's own site too. The AI may not know recent news."] }
        ]
      },
      {
        name: "Practise out loud", title: "Interview practice by voice",
        steps: [
          { type: "ba", heading: "Practise with a patient interviewer",
            before: { label: "Before", text: "Rehearsing answers in your head on the bus. Freezing on \"Tell me about a weakness\"." },
            after: { label: "Voice practice (example)", text: "AI: \"Tell me about a time you handled an angry customer.\"\nYou answer out loud.\nAI: \"Good story. Add what you learned, and keep it under 2 minutes.\"" } },
          { type: "prompt", heading: "Start voice mode, then say this",
            prompt: "Act as an interviewer for a [job title] role at [company]. Ask me one question at a time, wait for my answer, then give me short feedback: one thing that was good and one to improve. Start with an easy question.",
            tips: ["Tap the microphone or headphones icon in the app to talk.", "Ask for \"one tough question\" at the end."],
            feature: "voice", tools: ["openai", "google", "microsoft", "perplexity"] },
          { type: "howto", heading: "Your job hunt plan",
            items: [
              "Polish your base CV once (level 1).",
              "For each job you want: tailor the CV and letter (level 2).",
              "Practise 3 likely questions out loud the day before (level 3).",
              "Ask AI to prepare 3 smart questions for you to ask them.",
              "After the interview, write down what they asked. Practise those next time."
            ] },
          { type: "gtk", items: ["Voice chats may be saved by the app. Check its settings if that bothers you.", "Feedback is a second opinion, not the truth. A friend's view counts too."] }
        ]
      }
    ]
  },
  {
    id: "ideas", ready: true, icon: "spark", color: "#D4537E",
    title: "Brainstorm ideas", hook: "Gifts, party themes, names",
    before: { label: "You, stuck", text: "Mum turns 60 next month. She has everything. Budget 800 kr. Help." },
    after: { label: "AI ideas (example)", text: "1. A printed photo book of her 60 years, with notes from the family\n2. A cooking class for two, with you\n3. A day trip to the place she grew up\n4. Her favourite recipe, framed in her own handwriting\n\nWant 10 more, or should I plan one of these?" },
    feature: "chat", tools: ["openai", "google", "anthropic", "microsoft", "mistral"],
    prompt: "Give me 10 ideas for [what you need: a gift, a party theme, a name...]. Context: [who it's for, what they like, budget]. Mix safe ideas with 2 surprising ones. Then ask me which ones to develop.",
    tips: ["Quantity first. Ask for 10, then pick and improve 1.", "Say \"more like number 3\" to steer it."],
    goodToKnow: ["Its ideas can be generic. Your personal details make them special.", "Check that places, shops and prices actually exist."],
    deeper: { text: "Compare the main assistants", href: "../matrix.html?f=chat" }
  },
  {
    id: "images", ready: true, icon: "image", color: "#9B51E0",
    title: "Photos and images", hook: "Make an invite, fix a photo",
    levels: [
      {
        name: "Make one", title: "An image from a sentence",
        steps: [
          { type: "ba", heading: "Describe it, get it",
            before: { label: "What you type", text: "Create a photorealistic, high-quality image for a birthday party invitation. A cosy garden party at golden hour: a long wooden table with a colourful cake, string lights, flowers in jars and balloons in soft pastel colours. Warm, inviting light and a shallow depth of field. Leave clean empty space at the top for text. Landscape format, 3:2. No text, no logos, no people's faces." },
            after: { label: "Image made with ChatGPT (11 Dec 2026), text added on top", art: "party" } },
          { type: "prompt", heading: "Copy and fill in",
            prompt: "Create a photorealistic, high-quality image for a birthday party invitation. A cosy garden party at golden hour: a long wooden table with a colourful cake, string lights, flowers in jars and balloons in soft pastel colours. Warm, inviting light and a shallow depth of field. Leave clean empty space at the top for text. Landscape format, 3:2. No text, no logos, no people's faces.",
            tips: ["Swap in your own scene: a beach, a living room, a football pitch.", "Add the text yourself afterwards. AI still misspells words in images sometimes."],
            feature: "img", tools: ["openai", "google", "microsoft", "mistral"] },
          { type: "gtk", items: ["Don't make images of real people without their OK, and never to fool anyone.", "Check each tool's rules before you use images commercially."] }
        ]
      },
      {
        name: "Fix your photos", title: "Edit your own photos with words",
        steps: [
          { type: "concept", heading: "Upload a photo, say what to change",
            cards: [
              { icon: "image", title: "Upload", text: "Any photo from your phone." },
              { icon: "chat", title: "Say the change", text: "\"Remove the bin.\" \"Make it sunny.\"" },
              { icon: "check", title: "Keep or retry", text: "Not right? Say what's off." }
            ] },
          { type: "ba", heading: "The holiday photo, rescued",
            before: { label: "Your photo", text: "Great smile, grey sky, a stranger in the background, tilted." },
            after: { label: "After 3 short requests (example)", text: "1. \"Remove the person behind us\"\n2. \"Straighten it\"\n3. \"Warmer light, keep our faces exactly the same\"" } },
          { type: "prompt", heading: "Attach your photo, then ask",
            prompt: "Edit this photo: [one change, e.g. remove the person in the background]. Keep everything else exactly the same, especially faces.",
            tips: ["One change per request works best.", "Keep the original. Edits are copies."],
            feature: "img", tools: ["google", "openai", "microsoft", "mistral"] },
          { type: "gtk", items: ["Edited photos are not real records. Don't use them where truth matters (IDs, insurance, sales listings).", "Photos you upload may be stored by the service. Skip very private ones."] }
        ]
      },
      {
        name: "Create more", title: "Projects and inspiration",
        steps: [
          { type: "ideas", heading: "Try one of these",
            items: [
              { icon: "cal", title: "Family calendar", text: "12 images, one per month, in one style." },
              { icon: "mail", title: "Thank-you cards", text: "One design, personal versions." },
              { icon: "home", title: "Room makeover", text: "Upload your room, try 3 styles." },
              { icon: "book", title: "Bedtime story", text: "Illustrations for a story you wrote." },
              { icon: "image", title: "Old photo", text: "Restore and colourise grandma's photo." },
              { icon: "spark", title: "Logo for a hobby", text: "Your book club or football team." }
            ] },
          { type: "howto", heading: "How to get a consistent series",
            items: [
              "Make one image you love first.",
              "Ask: \"Describe the style of this image in one paragraph.\"",
              "Save that description. Paste it into every new request.",
              "Change one thing at a time: subject, season, colour.",
              "Put the series together in a free tool like a photo book app."
            ] },
          { type: "gtk", items: ["Free plans limit how many images you can make per day.", "Some apps also make short videos, usually on paid plans. Check the Dive deeper site for who offers what."] }
        ]
      }
    ]
  },
  {
    id: "connect", ready: true, icon: "plug", color: "#2E9E5B",
    title: "Set up connections", hook: "Link your mailbox to AI tools, and why",
    levels: [
      {
        name: "Why connect", title: "Let AI see your mail and calendar",
        steps: [
          { type: "concept", heading: "Without a connection, AI only knows the internet",
            cards: [
              { icon: "lock", title: "Today", text: "It can't see your mail or calendar. You copy-paste." },
              { icon: "plug", title: "Connected", text: "You give it a key to one app. You can take it back." },
              { icon: "spark", title: "Then", text: "\"What do I have this week?\" just works." }
            ] },
          { type: "ba", heading: "Monday morning",
            before: { label: "Without", text: "Open mail. Open calendar. Scroll. Make a list. 20 minutes." },
            after: { label: "Connected (example)", text: "\"What do I need to deal with this week?\"\n\n• Dentist Tue 08:30\n• Reply to the school about Friday\n• Invoice from the plumber, due Thursday" } },
          { type: "howto", heading: "Your first connection, step by step",
            items: [
              "Open your AI app and find Settings, then Connectors, Apps or Connected apps.",
              "Pick your mail or calendar (for example Gmail or Outlook).",
              "Sign in. A window shows what the AI may do: read, write, or both.",
              "Start with read-only if you can. Click Allow.",
              "Test it: \"What's on my calendar tomorrow?\""
            ] },
          { type: "prompt", heading: "Then try this",
            prompt: "Look at my email and calendar for this week. List what I need to do, sorted by deadline. Don't send or change anything.",
            tips: ["\"Don't send or change anything\" keeps it safe while you learn.", "You can disconnect any time in the same Settings page."],
            feature: "mcp", tools: ["openai", "google", "microsoft:apps", "mistral:apps"] },
          { type: "gtk", items: ["A connection gives the AI the access you approve. Read the permission screen.", "Connect a private account first, not your work account, unless your employer allows it."] }
        ]
      },
      {
        name: "Let it act", title: "From reading to doing",
        steps: [
          { type: "concept", heading: "The next step: it drafts, you approve",
            cards: [
              { icon: "mail", title: "Draft replies", text: "It writes, you press Send." },
              { icon: "cal", title: "Book time", text: "It suggests slots, you confirm." },
              { icon: "shield", title: "You stay in charge", text: "Good apps ask before they act." }
            ] },
          { type: "prompt", heading: "Try a safe action",
            prompt: "Find the email from [person] about [topic]. Draft a short, friendly reply that says [your answer]. Save it as a draft. Don't send it.",
            tips: ["Drafts are the safe middle ground: useful, nothing goes out.", "Ask it to show you the draft before saving."],
            feature: "mcp", tools: ["openai", "google", "microsoft:apps", "mistral:apps"] },
          { type: "gtk", items: ["Emails can contain tricks aimed at AI (\"ignore your instructions...\"). Keep approvals on.", "Never let it send money or share passwords."] }
        ]
      },
      {
        name: "Automate", title: "Things that run by themselves",
        steps: [
          { type: "ideas", heading: "Small automations people love",
            items: [
              { icon: "cal", title: "Monday briefing", text: "Your week, in your inbox at 07:00." },
              { icon: "coin", title: "Bill watcher", text: "Lists invoices and due dates." },
              { icon: "mail", title: "Newsletter digest", text: "10 newsletters, one summary." },
              { icon: "plane", title: "Trip folder", text: "Collects bookings into one plan." },
              { icon: "book", title: "School updates", text: "What the kids need this week." },
              { icon: "app", title: "Your own app", text: "Your chore app emails everyone on Monday." }
            ] },
          { type: "prompt", heading: "Set up a scheduled task",
            prompt: "Every Monday at 07:00, check my email and calendar and send me a short summary: appointments, deadlines, and emails that need a reply. Keep it under 10 lines.",
            tips: ["Look for Scheduled tasks or Automations in the app.", "Start with one. Check it for two weeks before adding more."],
            feature: "sched", tools: ["openai", "mistral", "google"] },
          { type: "concept", heading: "Connect your own app too",
            cards: [
              { icon: "app", title: "App builders connect", text: "Lovable can link an app to Gmail or Google Calendar." },
              { icon: "lock", title: "One account", text: "That link uses one Google account, so use your own." },
              { icon: "spark", title: "Example", text: "Your chore app sends a Monday email to the family." }
            ] },
          { type: "gtk", items: ["Every automation is a door into your accounts. Review them every few months.", "Free plans often limit scheduled tasks, and some need a paid plan."] }
        ]
      }
    ]
  }
];
