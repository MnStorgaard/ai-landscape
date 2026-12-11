// THE source of truth for the Rules page (rules.html): EU rules that apply to AI, led by the EU AI Act.
// A learning page, not legal advice (Martin, 2026-12-10). Definitions live in data/dictionary.js; this file
// holds duties, dates and how the laws fit together. Link to a dictionary term with dict:"<term id>".
// Field meanings:
//   RULES_META.sources  key -> { name, url, type }. type: "official" (EU or national authority text/page) |
//                       "interpretation" (law firm, standards body summary, specialist press). Always shown on the page.
//   confidence          verified (official source opened) | reported (interpretation only) | synthesis (own analysis)
//   asOf                date last checked, YYYY-MM-DD
//   RULES_MILESTONES    { date, law, title, text, moved?, source, confidence, asOf }. date YYYY-MM-DD.
//                       moved = the earlier date when a change pushed it. The page computes past / now / coming from today.
//   RULES_STEPS         the AI Act as five questions in the order the law asks them: { id, q, plain, points[], dict[], source, confidence, asOf }
//                       points = { t: title, d: text, art: article, source? }
//   RULES_LAWS          one card per law or standard: { id, name, kind, what, ai, concepts[], status, dk?, source, more[], confidence, asOf }
//                       kind: law | standard | proposal | withdrawn
//   RULES_WATCH         things still moving (proposals, standards, guidance): { title, text, source, confidence, asOf }
//   RULES_EXAMPLE       one worked example across laws (synthesis): { title, intro, rows: [{ law, applies }] }
// Weekly update rule (Martin, 2026-12-10): official sources first; interpretations where they help, always labelled.
// A date in RULES_MILESTONES may only change on an official source.

window.RULES_META = {
  asOf: "2026-12-11",
  sources: {
    "aia": { name: "EU AI Act, Regulation (EU) 2024/1689 (EUR-Lex)", url: "https://eur-lex.europa.eu/eli/reg/2024/1689", type: "official" },
    "omni": { name: "Digital Omnibus on AI, Regulation (EU) 2026/1744 (EUR-Lex)", url: "https://eur-lex.europa.eu/eli/reg/2026/1744/oj", type: "official" },
    "sd-time": { name: "AI Act Service Desk: implementation timeline (European Commission)", url: "https://ai-act-service-desk.ec.europa.eu/en/ai-act/timeline/timeline-implementation-eu-ai-act", type: "official" },
    "sd-2": { name: "AI Act Service Desk: Article 2, scope", url: "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-2", type: "official" },
    "sd-3": { name: "AI Act Service Desk: Article 3, definitions", url: "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-3", type: "official" },
    "sd-5": { name: "AI Act Service Desk: Article 5, prohibited practices", url: "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-5", type: "official" },
    "sd-6": { name: "AI Act Service Desk: Article 6, high-risk classification", url: "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-6", type: "official" },
    "sd-a3": { name: "AI Act Service Desk: Annex III, high-risk areas", url: "https://ai-act-service-desk.ec.europa.eu/en/ai-act/annex-3", type: "official" },
    "sd-25": { name: "AI Act Service Desk: Article 25, when you become a provider", url: "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-25", type: "official" },
    "sd-26": { name: "AI Act Service Desk: Article 26, deployer duties", url: "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-26", type: "official" },
    "sd-50": { name: "AI Act Service Desk: Article 50, transparency", url: "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50", type: "official" },
    "sd-51": { name: "AI Act Service Desk: Article 51, systemic risk", url: "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-51", type: "official" },
    "sd-53": { name: "AI Act Service Desk: Article 53, GPAI provider duties", url: "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-53", type: "official" },
    "sd-99": { name: "AI Act Service Desk: Article 99, penalties", url: "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-99", type: "official" },
    "sd-111": { name: "AI Act Service Desk: Article 111, transitional dates", url: "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-111", type: "official" },
    "ec-ip": { name: "European Commission press release: agreement on the Digital Omnibus on AI (7 May 2026)", url: "https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_26_1024/IP_26_1024_EN.pdf", type: "official" },
    "cop-gpai": { name: "European Commission: General-Purpose AI Code of Practice", url: "https://digital-strategy.ec.europa.eu/en/policies/gpai-code-practice", type: "official" },
    "cop-label": { name: "European Commission: Code of Practice on Transparency of AI-generated Content", url: "https://digital-strategy.ec.europa.eu/en/policies/code-practice-ai-generated-content", type: "official" },
    "std": { name: "European Commission: AI Act standardisation", url: "https://digital-strategy.ec.europa.eu/en/policies/ai-act-standardisation", type: "official" },
    "en18286": { name: "Commission Implementing Decision (EU) 2026/2274 citing EN 18286 (EUR-Lex)", url: "https://eur-lex.europa.eu/eli/dec_impl/2026/2274/oj", type: "official" },
    "dk-ai": { name: "Danish AI Act supplement, Law no. 467 of 14 May 2025 (summary by regulations.ai)", url: "https://regulations.ai/regulations/denmark-2025-5-supplementary-provisions-ai-regulation", type: "interpretation" },
    "dk-nis2": { name: "Danish Agency for Digital Government: What is NIS 2?", url: "https://en.digst.dk/digital-governance/nis-2/what-is-nis-2/", type: "official" },
    "gdpr": { name: "GDPR, Regulation (EU) 2016/679 (EUR-Lex)", url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj", type: "official" },
    "edpb": { name: "EDPB Annual Report 2024 (covers Opinion 28/2024 on AI models)", url: "https://www.edpb.europa.eu/system/files/documents/2025-04/edpb-annual-report-2024_en.pdf", type: "official" },
    "ep-omni": { name: "European Parliament Legislative Train: Digital Omnibus (data), 2025/0360(COD)", url: "https://www.europarl.europa.eu/legislative-train/theme-a-new-plan-for-europe-s-sustainable-prosperity-and-competitiveness/file-digital-package", type: "official" },
    "myriad": { name: "Myriad: Digital Omnibus on Data, what the Council changed (20 Nov 2026)", url: "https://myriad.ai/resources/digital-omnibus-on-data-what-the-council-changed-in-the-gdpr-cookie-rules-and-ai-provisions", type: "interpretation" },
    "esma-dora": { name: "ESMA: Digital Operational Resilience Act (DORA)", url: "https://www.esma.europa.eu/esmas-activities/digital-finance-and-innovation/digital-operational-resilience-act-dora", type: "official" },
    "cra": { name: "European Commission: CRA reporting obligations", url: "https://digital-strategy.ec.europa.eu/en/policies/cra-reporting", type: "official" },
    "data-act": { name: "European Commission: Data Act", url: "https://digital-strategy.ec.europa.eu/en/policies/data-act", type: "official" },
    "data-act-dihk": { name: "DIHK: Data Act, next level as of 12 September 2026", url: "https://www.dihk.de/en/data-act-next-level-as-of-12-september-2026-174716", type: "interpretation" },
    "pld": { name: "Product Liability Directive (EU) 2024/2853 (EUR-Lex)", url: "https://eur-lex.europa.eu/eli/dir/2024/2853/oj/eng", type: "official" },
    "pld-rs": { name: "Reed Smith: PLD transposition, state of play (8 Sep 2026)", url: "https://www.reedsmith.com/articles/eu-product-liability-directive-where-things-stand-with-member-state-transposition/", type: "interpretation" },
    "aild": { name: "Euronews: Commission confirms ditching the AI Liability Directive (31 Jul 2025)", url: "https://www.euronews.com/2025/07/31/eu-commission-confirms-ditching-of-ai-liability-and-patents-proposals", type: "interpretation" },
    "orrick": { name: "Orrick: first harmonised standard under the AI Act (Oct 2026)", url: "https://www.orrick.com/en/Insights/2026/10/First-Harmonised-Technical-Standard-Published-Under-the-EU-AI-Act", type: "interpretation" },
    "iso42001": { name: "ISO/IEC 42001:2023, AI management systems", url: "https://www.iso.org/standard/42001", type: "official" },
    "own": { name: "Own analysis (synthesis)", url: null, type: "interpretation" }
  }
};

window.RULES_MILESTONES = [
  { date: "2024-08-01", law: "aiact", title: "AI Act enters into force", text: "The law exists; obligations start in phases.", source: "sd-time", confidence: "verified", asOf: "2026-12-11" },
  { date: "2025-01-17", law: "dora", title: "DORA applies", text: "ICT risk rules for financial firms, including their AI suppliers.", source: "esma-dora", confidence: "verified", asOf: "2026-12-11" },
  { date: "2025-02-02", law: "aiact", title: "Bans and AI literacy", text: "Prohibited practices and the AI literacy duty apply.", source: "sd-time", confidence: "verified", asOf: "2026-12-11" },
  { date: "2025-07-01", law: "nis2", title: "Danish NIS2 law in force", text: "Cyber security duties for essential and important entities in Denmark.", source: "dk-nis2", confidence: "verified", asOf: "2026-12-11" },
  { date: "2025-08-02", law: "aiact", title: "General-purpose AI models", text: "Duties for providers of GPAI models; national authorities and penalty rules in place.", source: "sd-time", confidence: "verified", asOf: "2026-12-11" },
  { date: "2025-09-12", law: "dataact", title: "Data Act applies", text: "Rights to data from connected products; easier cloud switching.", source: "data-act", confidence: "verified", asOf: "2026-12-11" },
  { date: "2026-08-02", law: "aiact", title: "Transparency and enforcement", text: "Article 50 applies: tell people they talk to AI, mark AI output, label deepfakes. Enforcement starts.", source: "sd-time", confidence: "verified", asOf: "2026-12-11" },
  { date: "2026-09-11", law: "cra", title: "CRA reporting starts", text: "Manufacturers must report actively exploited vulnerabilities and severe incidents.", source: "cra", confidence: "verified", asOf: "2026-12-11" },
  { date: "2026-09-12", law: "dataact", title: "Data Act: access by design", text: "New connected products must be designed so users can reach their data.", source: "data-act-dihk", confidence: "reported", asOf: "2026-12-11" },
  { date: "2026-12-02", law: "aiact", title: "New bans; marking for older tools", text: "Bans on generating non-consensual intimate deepfakes and child sexual abuse material. Generative tools launched before 2 Aug 2026 must mark their output.", source: "sd-time", confidence: "verified", asOf: "2026-12-11" },
  { date: "2026-12-09", law: "pld", title: "New product liability rules", text: "Deadline for member states to adopt the new Product Liability Directive; software and AI count as products.", source: "pld-rs", confidence: "reported", asOf: "2026-12-11" },
  { date: "2027-08-02", law: "aiact", title: "Older GPAI models; sandboxes", text: "GPAI models on the market before 2 Aug 2025 must comply. Each member state has at least one AI sandbox.", source: "sd-111", confidence: "verified", asOf: "2026-12-11" },
  { date: "2027-12-02", law: "aiact", title: "High-risk: Annex III uses", text: "Rules for high-risk AI in areas such as hiring, education, credit and biometrics.", moved: "2026-08-02", source: "sd-time", confidence: "verified", asOf: "2026-12-11" },
  { date: "2028-08-02", law: "aiact", title: "High-risk: AI in regulated products", text: "Rules for high-risk AI built into products such as machinery, lifts, toys and medical devices.", moved: "2027-08-02", source: "sd-time", confidence: "verified", asOf: "2026-12-11" },
  { date: "2030-08-02", law: "aiact", title: "Public authorities", text: "High-risk systems used by public authorities must comply, including older ones.", source: "sd-111", confidence: "verified", asOf: "2026-12-11" }
];

window.RULES_STEPS = [
  { id: "is-it-ai", q: "Is it AI at all?", plain: "The AI Act only covers software that infers from input how to produce outputs such as predictions, content, recommendations or decisions. A spreadsheet formula is not AI; a chatbot is.",
    points: [
      { t: "AI system", d: "The software you use. It infers from input how to generate outputs that can affect physical or virtual environments, with some autonomy.", art: "Art. 3(1)" },
      { t: "General-purpose AI model", d: "A model that can do many different tasks and is built into many systems, such as the LLM behind an assistant. Regulated separately from systems.", art: "Art. 3(63)" },
      { t: "Out of scope", d: "Purely personal, non-professional use; AI used only for military, defence or national security; AI made only for scientific research. Open-source systems are mostly exempt unless banned, high-risk or covered by transparency duties.", art: "Art. 2", source: "sd-2" },
      { t: "Not only EU firms", d: "It applies to anyone placing AI on the EU market, and to non-EU providers whose AI output is used in the EU.", art: "Art. 2(1)", source: "sd-2" }
    ], dict: ["sys", "fm", "gpais"], source: "sd-3", confidence: "verified", asOf: "2026-12-11" },
  { id: "role", q: "Who are you in the chain?", plain: "Duties follow your role, not your size. Most organisations that use ChatGPT, Copilot or Gemini at work are deployers. The company that built it is the provider.",
    points: [
      { t: "Provider", d: "Develops an AI system or model (or has it developed) and puts it on the market under its own name, paid or free.", art: "Art. 3(3)" },
      { t: "Deployer", d: "Uses an AI system under its authority, for example a company using an AI hiring tool. Personal use does not count.", art: "Art. 3(4)" },
      { t: "Importer and distributor", d: "Bring a non-EU provider's system to the EU market, or pass it along the supply chain.", art: "Art. 3(6)-(7)" },
      { t: "Roles can change", d: "You become the provider of a high-risk system if you put your name on it, substantially modify it, or change its purpose so it becomes high-risk.", art: "Art. 25", source: "sd-25" }
    ], dict: ["eurole"], source: "sd-3", confidence: "verified", asOf: "2026-12-11" },
  { id: "tier", q: "Which risk tier?", plain: "The law sorts AI by what it is used for. Most everyday AI is minimal risk with no new duties. A few uses are banned, some are high-risk, and some only need transparency.",
    points: [
      { t: "Banned", d: "Ten practices, including manipulative or exploitative AI that causes significant harm, social scoring, emotion recognition at work or school, untargeted face scraping, and (from 2 Dec 2026) generating non-consensual intimate deepfakes or child sexual abuse material.", art: "Art. 5", source: "sd-5" },
      { t: "High-risk", d: "Two routes: AI that is (or is a safety part of) a regulated product needing third-party checks (Annex I), or AI used in one of eight sensitive areas (Annex III): biometrics, critical infrastructure, education, employment, essential services and benefits, law enforcement, migration and borders, justice and democracy.", art: "Art. 6, Annex III", source: "sd-6" },
      { t: "Exception and catch", d: "An Annex III system is not high-risk if it poses no significant risk, for example because it does not materially influence decisions. The provider must document why. Systems that profile people are always high-risk.", art: "Art. 6(3)", source: "sd-6" },
      { t: "Transparency only", d: "Chatbots, generators of synthetic content, deepfakes, emotion recognition: people must be told.", art: "Art. 50", source: "sd-50" },
      { t: "GPAI models: own track", d: "All GPAI model providers have duties. Models with systemic risk have more. Systemic risk is presumed above 10^25 floating point operations of training compute, or when the Commission designates a model.", art: "Art. 51", source: "sd-51" }
    ], dict: ["hrisk", "srisk"], source: "sd-a3", confidence: "verified", asOf: "2026-12-11" },
  { id: "duties", q: "What follows?", plain: "Duties depend on role and tier. Here are the ones most readers meet. Each applies from the date on the timeline.",
    points: [
      { t: "Everyone: AI literacy", d: "Providers and deployers must take measures to support AI literacy of their staff. The Omnibus softened this: no specific level has to be guaranteed.", art: "Art. 4", source: "omni" },
      { t: "Chatbots and generators (providers)", d: "Make clear people are talking to AI, unless obvious. Mark generated audio, images, video and text in a machine-readable way so it can be detected.", art: "Art. 50(1)-(2)", source: "sd-50" },
      { t: "Deepfakes and public-interest text (deployers)", d: "Disclose that deepfakes are artificial. Disclose AI-written text published to inform the public, unless a person with editorial responsibility reviewed it.", art: "Art. 50(4)", source: "sd-50" },
      { t: "High-risk (deployers)", d: "Use it as instructed, assign trained people to oversee it, check your input data, monitor it and report risks, keep logs at least six months, tell workers before using it at work, and tell people when it makes or assists decisions about them.", art: "Art. 26", source: "sd-26" },
      { t: "High-risk (providers)", d: "Risk management, data governance, technical documentation, logging, human oversight, accuracy and security, a quality management system, conformity assessment and CE marking, registration in the EU database.", art: "Arts. 9-17, 43, 49", source: "aia" },
      { t: "GPAI model providers", d: "Technical documentation, information for downstream builders, a copyright policy that respects text-and-data-mining opt-outs, and a public summary of training content. Open models are exempt from the first two unless they carry systemic risk.", art: "Art. 53", source: "sd-53" }
    ], dict: [], source: "aia", confidence: "verified", asOf: "2026-12-11" },
  { id: "enforce", q: "Who checks, and what happens?", plain: "The EU AI Office supervises general-purpose AI models. National authorities supervise everything else. In Denmark that is three bodies.",
    points: [
      { t: "AI Office", d: "Part of the European Commission. Supervises GPAI model providers and, after the Omnibus, has stronger powers over systems built on GPAI models and AI inside very large platforms.", art: "Arts. 64, 75", source: "ec-ip" },
      { t: "Denmark", d: "The Agency for Digital Government (Digitaliseringsstyrelsen) is the lead authority and contact point. The Data Protection Agency (Datatilsynet) and the Court Administration (Domstolsstyrelsen) are also market surveillance authorities. Danish law no. 467 of 2025, in force 2 Aug 2025.", art: "", source: "dk-ai" },
      { t: "Fines", d: "Banned practices: up to €35M or 7% of worldwide turnover, whichever is higher. Most other duties, including transparency: up to €15M or 3%. Misleading authorities: up to €7.5M or 1%. For SMEs the lower amount applies; small mid-caps get the same for the last two tiers.", art: "Art. 99", source: "sd-99" },
      { t: "Voluntary codes", d: "Codes of practice help show compliance: one for GPAI models, one for marking and labelling AI-generated content (final June 2026, about 190 signatories by end of July 2026).", art: "Arts. 50, 56", source: "cop-label" }
    ], dict: [], source: "sd-99", confidence: "verified", asOf: "2026-12-11" }
];

window.RULES_LAWS = [
  { id: "gdpr", name: "GDPR", kind: "law", what: "The EU's data protection law. Applies whenever personal data is processed.",
    ai: "Training an AI model on personal data, and using AI on customers or staff, needs a legal basis, transparency and respect for people's rights. Automated decisions with legal or similarly significant effects carry extra protections (Art. 22). A data protection impact assessment is often required.",
    concepts: ["Legal basis (e.g. legitimate interest)", "Data protection impact assessment", "Automated decision-making (Art. 22)"],
    status: "Applies since 2018. The EDPB set out how GDPR applies to AI models in Opinion 28/2024. A Digital Omnibus on data proposes changes (incl. AI training); not adopted, see Moving parts.",
    dk: "Supervised by Datatilsynet, which is also an AI Act authority.", source: "gdpr", more: ["edpb"], confidence: "verified", asOf: "2026-12-11" },
  { id: "nis2", name: "NIS2", kind: "law", what: "EU directive on cyber security for essential and important entities (energy, health, transport, digital infrastructure and more).",
    ai: "AI systems used by these entities are part of the networks and systems they must secure. Incidents involving them must be reported like any other.",
    concepts: ["Essential vs important entity", "Risk management measures", "Incident reporting"],
    status: "Directive; each country writes its own law.", dk: "Danish NIS2 law in force since 1 Jul 2025; sector authorities supervise.", source: "dk-nis2", more: [], confidence: "verified", asOf: "2026-12-11" },
  { id: "dora", name: "DORA", kind: "law", what: "Digital operational resilience for the financial sector, Regulation (EU) 2022/2554.",
    ai: "Banks, insurers and investment firms must manage ICT risk, including AI tools they rely on. AI and cloud vendors can be ICT third-party providers, and the most important can be designated critical and overseen directly by EU supervisors.",
    concepts: ["ICT risk management", "ICT third-party provider", "Critical ICT third-party provider (CTPP)"],
    status: "Applies since 17 Jan 2025.", source: "esma-dora", more: [], confidence: "verified", asOf: "2026-12-11" },
  { id: "cra", name: "Cyber Resilience Act", kind: "law", what: "Security rules for products with digital elements, hardware and software, sold in the EU.",
    ai: "Most AI software sold as a product falls under it. AI systems that are high-risk under the AI Act and meet the CRA's security requirements are treated as meeting the AI Act's cyber security requirement.",
    concepts: ["Product with digital elements", "Security by design", "Vulnerability reporting (24 h warning, 72 h notice)"],
    status: "Reporting duties since 11 Sep 2026 via ENISA's single reporting platform. Full application 11 Dec 2027.", source: "cra", more: [], confidence: "reported", asOf: "2026-12-11" },
  { id: "dataact", name: "Data Act", kind: "law", what: "Rules on who may use data generated by connected products and services, and on switching cloud providers.",
    ai: "Users of connected products get rights to the data they generate, which can feed AI services. Cloud switching rules matter for AI platforms.",
    concepts: ["Connected product data", "Access by design", "Cloud switching"],
    status: "Applies since 12 Sep 2025. Access-by-design duties for new products from 12 Sep 2026.", source: "data-act", more: ["data-act-dihk"], confidence: "reported", asOf: "2026-12-11" },
  { id: "pld", name: "Product Liability Directive (new)", kind: "law", what: "Strict liability for damage caused by defective products, Directive (EU) 2024/2853.",
    ai: "Software, including AI systems, counts as a product. A victim does not need to prove fault, only defect, damage and causal link. Missing security updates can make a product defective.",
    concepts: ["Software as a product", "No-fault liability", "Defect from missing updates"],
    status: "Member states had to adopt it by 9 Dec 2026. Covers products placed on the market after 8 Dec 2026.",
    dk: "Danish bill reported as well under way.", source: "pld", more: ["pld-rs"], confidence: "reported", asOf: "2026-12-11" },
  { id: "aild", name: "AI Liability Directive", kind: "withdrawn", what: "A proposal to make it easier to claim damages for harm caused by AI.",
    ai: "Still often cited, but it will not become law. The Commission withdrew it in 2025. Claims rely on the new Product Liability Directive and national law.",
    concepts: [], status: "Withdrawn (2025).", source: "aild", more: [], confidence: "reported", asOf: "2026-12-11" },
  { id: "copyright", name: "Copyright and text-and-data mining", kind: "law", what: "The 2019 copyright directive (DSM) allows text-and-data mining unless the rightsholder opts out (Art. 4).",
    ai: "AI training on web content relies on this exception. The AI Act requires GPAI providers to have a copyright policy that respects opt-outs and to publish a summary of training content. The GPAI Code of Practice has a copyright chapter.",
    concepts: ["Text-and-data mining exception", "Machine-readable opt-out", "Training content summary"],
    status: "Applies. The Commission is consulting on technical opt-out protocols.", source: "sd-53", more: ["cop-gpai"], confidence: "verified", asOf: "2026-12-11" },
  { id: "en18286", name: "EN 18286", kind: "standard", what: "European harmonised standard: quality management system for providers of high-risk AI.",
    ai: "Following it gives a presumption of conformity with the AI Act's documentation and quality management duties. It is built to sit on top of ISO/IEC 42001, but ISO 42001 alone does not give that presumption.",
    concepts: ["Harmonised standard", "Presumption of conformity"],
    status: "Cited in the Official Journal in October 2026 (Implementing Decision (EU) 2026/2274). The first of several; the rest are still being written.", source: "en18286", more: ["orrick", "std"], confidence: "reported", asOf: "2026-12-11" },
  { id: "iso42001", name: "ISO/IEC 42001", kind: "standard", what: "International standard for an AI management system. Organisations can be certified.",
    ai: "A common way to show AI is governed responsibly. Voluntary, and not the same as AI Act compliance.",
    concepts: ["AI management system", "Certification"], status: "Published 2023.", source: "iso42001", more: [], confidence: "verified", asOf: "2026-12-11" }
];

window.RULES_WATCH = [
  { title: "Digital Omnibus on data (GDPR, cookies, Data Act)", text: "Proposed by the Commission on 19 Nov 2025. Would change parts of GDPR, including rules for AI training and the definition of personal data. Council agreed its position on 21 Oct 2026; Parliament has not. Nothing adopted.", source: "ep-omni", more: ["myriad"], confidence: "reported", asOf: "2026-12-11" },
  { title: "More AI Act standards", text: "EN 18286 is the first. Standards on risk management, data governance, transparency, human oversight, accuracy, robustness and cyber security are still in progress.", source: "std", more: ["orrick"], confidence: "reported", asOf: "2026-12-11" },
  { title: "Commission guidelines", text: "Guidance on how the AI Act fits with sector product laws is due by 1 Aug 2027, and a post-market monitoring template by 2 Sep 2027.", source: "omni", more: [], confidence: "reported", asOf: "2026-12-11" }
];

window.RULES_EXAMPLE = {
  title: "One example through every law",
  intro: "A Danish online retailer builds an AI support assistant on a vendor's large language model and uses it with customers. Own analysis, simplified, to show how the laws stack; not advice.",
  rows: [
    { law: "AI Act", applies: "The retailer is a deployer of the vendor's model and, if it ships the assistant under its own name, the provider of that chatbot. It must tell customers they are talking to AI. Customer support is not an Annex III area, so not high-risk. Staff need AI literacy measures." },
    { law: "GDPR", applies: "Chat logs are personal data: legal basis, privacy notice, retention limits, and a contract with the vendor as processor." },
    { law: "NIS2", applies: "Only if the retailer is an essential or important entity; most retailers are not." },
    { law: "Product liability", applies: "If the assistant is sold as a product and causes damage through a defect, liability can apply. A free support chat on its own website is less likely to be a product (own reading, unsettled)." },
    { law: "Copyright", applies: "Mostly the model vendor's issue (training data). The retailer should not feed in content it has no right to use." }
  ]
};
