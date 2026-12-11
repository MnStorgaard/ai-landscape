// Sources for the quiz page: three independent sources per question that agree on the right answer
// (Martin, 2026-12-11). Keyed by question id from data/quiz.js. Shown under each answer.
// checked: date the source was found; verified: true once the page has been read and confirmed.
window.QUIZ_SOURCES = {
 "gpt-t": [
  {
   "name": "IBM: What is GPT (generative pretrained transformer)?",
   "url": "https://www.ibm.com/think/topics/gpt"
  },
  {
   "name": "Microsoft Azure: What is GPT?",
   "url": "https://azure.microsoft.com/en-us/resources/cloud-computing-dictionary/what-is-gpt"
  },
  {
   "name": "Google Cloud: What is GPT?",
   "url": "https://cloud.google.com/discover/what-is-gpt"
  }
 ],
 "ai-winter": [
  {
   "name": "TechTarget: AI winter",
   "url": "https://www.techtarget.com/searchenterpriseai/definition/AI-winter"
  },
  {
   "name": "Wikipedia: AI winter",
   "url": "https://en.wikipedia.org/wiki/AI_winter"
  },
  {
   "name": "Built In: What is AI winter?",
   "url": "https://builtin.com/artificial-intelligence/ai-winter"
  }
 ],
 "tokens": [
  {
   "name": "OpenAI Help: What are tokens and how to count them?",
   "url": "https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them"
  },
  {
   "name": "Android Authority: What is a ChatGPT token?",
   "url": "https://androidauthority.com/what-is-chatgpt-token-3409924"
  },
  {
   "name": "Together AI docs: Tokens and tokenization",
   "url": "https://docs.together.ai/learn/tokens-and-tokenization"
  }
 ],
 "rag": [
  {
   "name": "Wikipedia: Retrieval-augmented generation",
   "url": "https://en.wikipedia.org/wiki/Retrieval-augmented_generation"
  },
  {
   "name": "Salesforce: What is retrieval-augmented generation (RAG)?",
   "url": "https://www.salesforce.com/agentforce/what-is-rag/"
  },
  {
   "name": "Gao et al., Retrieval-Augmented Generation for LLMs: A Survey (arXiv 2312.10997)",
   "url": "https://arxiv.org/abs/2312.10997"
  }
 ],
 "injection": [
  {
   "name": "OWASP: LLM01 Prompt Injection",
   "url": "https://genai.owasp.org/llmrisk/llm01-prompt-injection/"
  },
  {
   "name": "Greshake et al., Indirect prompt injection (arXiv 2302.12173)",
   "url": "https://arxiv.org/abs/2302.12173"
  },
  {
   "name": "Akamai: Indirect prompt injection",
   "url": "https://www.akamai.com/resources/white-paper/indirect-prompt-injection"
  }
 ],
 "open-weight": [
  {
   "name": "PBS NewsHour: Closed, open-source and open-weight AI, a researcher explains",
   "url": "https://www.pbs.org/newshour/science/whats-the-difference-between-closed-open%E2%80%91source-and-open-weight-ai-a-researcher-explains"
  },
  {
   "name": "AWS Builder Center: What is an open weight model?",
   "url": "https://builder.aws.com/content/3McMf0C8HbpY1xRmtdoBiTJZU1n/what-is-an-open-weight-model-and-how-is-it-different-from-open-source"
  },
  {
   "name": "Fierce Network: Open-weight AI vs. open-source AI",
   "url": "https://www.fierce-network.com/content/open-weight-ai-vs-open-source-ai-whats-difference"
  }
 ],
 "eu-act": [
  {
   "name": "Forvis Mazars: EU AI Act, different risk levels of AI systems",
   "url": "https://www.forvismazars.com/ie/en/Home/Insights/News-opinions/EU-AI-Act-different-risk-levels-of-AI-systems"
  },
  {
   "name": "RAND: Risk-based AI regulation",
   "url": "https://www.rand.org/pubs/research_reports/RRA3243-3.html"
  },
  {
   "name": "Ebers, Truly risk-based regulation of AI (European Journal of Risk Regulation)",
   "url": "https://www.cambridge.org/core/journals/european-journal-of-risk-regulation/article/truly-riskbased-regulation-of-artificial-intelligence-how-to-implement-the-eus-ai-act/E526C1D0D7368F9691082220609D60F4"
  }
 ],
 "neurons": [
  {
   "name": "Rosenblatt (1958), The perceptron: a probabilistic model for information storage and organization in the brain (PubMed)",
   "url": "https://pubmed.ncbi.nlm.nih.gov/13602029/"
  },
  {
   "name": "Cornell Chronicle: Professor's perceptron paved the way for AI",
   "url": "https://news.cornell.edu/node/313946"
  },
  {
   "name": "IEEE TechNav: Artificial neural networks",
   "url": "https://technav.ieee.org/topic/artificial-neural-networks/"
  }
 ],
 "multimodal": [
  {
   "name": "IBM: What is multimodal AI?",
   "url": "https://www.ibm.com/think/topics/multimodal-ai"
  },
  {
   "name": "TechTarget: What is multimodal AI?",
   "url": "https://www.techtarget.com/ai/definition/What-is-multimodal-AI-Full-guide"
  },
  {
   "name": "Salesforce: Multimodal AI",
   "url": "https://www.salesforce.com/artificial-intelligence/multimodal-ai/"
  }
 ],
 "rlhf": [
  {
   "name": "Ouyang et al., Training language models to follow instructions with human feedback (arXiv 2203.02155)",
   "url": "https://arxiv.org/abs/2203.02155"
  },
  {
   "name": "OpenAI: Aligning language models to follow instructions",
   "url": "https://openai.com/index/instruction-following/"
  },
  {
   "name": "NeurIPS 2022 paper: Training language models to follow instructions with human feedback",
   "url": "https://papers.neurips.cc/paper_files/paper/2022/file/b1efde53be364a73914f58805a001731-Paper-Conference.pdf"
  }
 ],
 "spam": [
  {
   "name": "EBSCO Research Starters: Spam filters",
   "url": "https://ebsco.com/research-starters/computer-science/spam-filters"
  },
  {
   "name": "Paul Graham, A Plan for Spam (2002)",
   "url": "http://www.paulgraham.com/spam.html"
  },
  {
   "name": "The Next Web: How AI weeds the spam out of our inboxes",
   "url": "https://thenextweb.com/news/how-ai-weeds-the-spam-out-of-our-inboxes-syndication"
  }
 ],
 "fake-paper": [
  {
   "name": "Scientific Reports (Nature): Fabrication and errors in the bibliographic citations generated by ChatGPT",
   "url": "https://www.nature.com/articles/s41598-023-41032-5"
  },
  {
   "name": "Emsley, ChatGPT: these are not hallucinations, they're fabrications and falsifications (PMC)",
   "url": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10439949/"
  },
  {
   "name": "arXiv: How LLMs cite and why it matters (reference fabrication audit)",
   "url": "https://arxiv.org/abs/2603.03299"
  }
 ],
 "face": [
  {
   "name": "Apple: Face ID Security Guide",
   "url": "https://apple.com/business-docs/FaceID_Security_Guide.pdf"
  },
  {
   "name": "Phys.org: Q&A, how Apple's Face ID facial recognition works",
   "url": "https://phys.org/news/2017-09-qa-apple-id-facial-recognition.html"
  },
  {
   "name": "Help Net Security: How Apple's Face ID works, learns, and protects",
   "url": "https://www.helpnetsecurity.com/2017/09/28/how-apple-face-id-works/"
  }
 ],
 "ai-name": [
  {
   "name": "Dartmouth: Artificial Intelligence coined at Dartmouth",
   "url": "https://home.dartmouth.edu/about/artificial-intelligence-ai-coined-dartmouth"
  },
  {
   "name": "Computer History Museum: John McCarthy",
   "url": "https://www.computerhistory.org/pdp-1/john-mccarthy/"
  },
  {
   "name": "AI Magazine (AAAI): The Dartmouth proposal",
   "url": "https://ojs.aaai.org/index.php/aimagazine/article/view/1904/1802"
  }
 ],
 "news": [
  {
   "name": "OpenAI Help: Do the OpenAI API models have knowledge of current events?",
   "url": "https://help.openai.com/en/articles/6639781-do-the-openai-api-models-have-knowledge-of-current-events"
  },
  {
   "name": "Brave Search API glossary: Knowledge cutoff",
   "url": "https://brave.com/search/api/glossary/knowledge-cutoff/"
  },
  {
   "name": "arXiv: LLMLagBench, temporal training boundaries in LLMs",
   "url": "https://arxiv.org/abs/2511.12116"
  }
 ],
 "netflix": [
  {
   "name": "IEEE Spectrum: The million dollar programming prize",
   "url": "https://spectrum.ieee.org/the-million-dollar-programming-prize"
  },
  {
   "name": "Fortune (2009): Box office boffo for brainiacs, the Netflix Prize",
   "url": "https://fortune.com/2009/09/21/box-office-boffo-for-brainiacs-the-netflix-prize/"
  },
  {
   "name": "Communications of the ACM: Netflix Prize research",
   "url": "https://cacm.acm.org/research/creativity-helps-influence-prediction-precision"
  }
 ],
 "prompt": [
  {
   "name": "Anthropic (Claude): Best practices for prompt engineering",
   "url": "https://claude.com/resources/articles/best-practices-for-prompt-engineering"
  },
  {
   "name": "Google Cloud: Prompt design strategies",
   "url": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/prompts/prompt-design-strategies"
  },
  {
   "name": "TechTarget: 12 prompt engineering best practices and tips",
   "url": "https://www.techtarget.com/ai/tip/12-prompt-engineering-best-practices-and-tips"
  }
 ],
 "fake-image": [
  {
   "name": "University of Waterloo: Can you tell AI-generated people from real ones?",
   "url": "https://uwaterloo.ca/news/media/can-you-tell-ai-generated-people-real-ones"
  },
  {
   "name": "Microsoft Research: How good are humans at detecting AI-generated images?",
   "url": "https://www.microsoft.com/en-us/research/?p=1157417"
  },
  {
   "name": "CORDIS (European Commission): Can you tell if an image is real?",
   "url": "https://cordis.europa.eu/article/id/462091-can-you-tell-if-an-image-is-real"
  }
 ],
 "assistant-first": [
  {
   "name": "MIT Technology Review (2011): Apple's new iPhone would like to talk",
   "url": "https://www.technologyreview.com/2011/10/04/21478/apples-new-iphone-would-like-to-talk/"
  },
  {
   "name": "BGR: Siri or Alexa, which voice assistant came first?",
   "url": "https://www.bgr.com/2202235/siri-or-alexa-which-voice-assistant-came-first/"
  },
  {
   "name": "EBSCO Research Starters: Siri",
   "url": "https://www.ebsco.com/research-starters/computer-science/siri-computer-program"
  }
 ],
 "secrets": [
  {
   "name": "OpenAI: How ChatGPT protects privacy",
   "url": "https://openai.com/index/how-chatgpt-protects-privacy"
  },
  {
   "name": "UNSW: Make sure your data is safe in chatbot conversations",
   "url": "https://www.inside.unsw.edu.au/campus-life/make-sure-your-data-safe-in-chatbot-conversations"
  },
  {
   "name": "Popular Science: 3 ways to prevent ChatGPT from using you as training data",
   "url": "https://www.popsci.com/diy/chatgpt-privacy-tips/"
  }
 ],
 "strawberry": [
  {
   "name": "Why do LLMs struggle to count letters? (arXiv 2412.18626)",
   "url": "https://arxiv.org/abs/2412.18626"
  },
  {
   "name": "Counting ability of LLMs and impact of tokenization (arXiv 2410.19730)",
   "url": "https://arxiv.org/abs/2410.19730"
  },
  {
   "name": "DEV Community: Why LLMs can't count letters",
   "url": "https://dev.to/vikrantnegi/why-llms-cant-count-letters-and-how-they-fake-it-3j9k"
  }
 ],
 "temperature": [
  {
   "name": "IBM: What is LLM temperature?",
   "url": "https://www.ibm.com/think/topics/llm-temperature"
  },
  {
   "name": "Mistral docs: Sampling temperature deep dive",
   "url": "https://docs.mistral.ai/cookbooks/concept-deep-dive-sampling-temperature"
  },
  {
   "name": "University of New Mexico, LLM literacy: Temperature explorer",
   "url": "https://stat.unm.edu/~ronald/ALFF/temperature_explorer.html"
  }
 ],
 "ft-vs-rag": [
  {
   "name": "Databricks: RAG vs fine-tuning",
   "url": "https://www.databricks.com/blog/rag-vs-fine-tuning"
  },
  {
   "name": "Together AI: RAG vs fine-tuning",
   "url": "https://www.together.ai/blog/rag-vs-fine-tuning"
  },
  {
   "name": "IONOS Digital Guide: Fine-tuning vs RAG",
   "url": "https://www.ionos.com/en-ie/digitalguide/server/know-how/fine-tuning-vs-rag/"
  }
 ],
 "embedding": [
  {
   "name": "Cloudflare: What are embeddings?",
   "url": "https://www.cloudflare.com/learning/ai/what-are-embeddings"
  },
  {
   "name": "Elastic: What are vector embeddings?",
   "url": "https://www.elastic.co/what-is/vector-embedding"
  },
  {
   "name": "Microsoft Learn: Understand embedding",
   "url": "https://learn.microsoft.com/en-us/training/modules/improve-search-results-vector-search/4-understand-embedding"
  }
 ],
 "mcp": [
  {
   "name": "Anthropic: Introducing the Model Context Protocol",
   "url": "https://www.anthropic.com/news/model-context-protocol"
  },
  {
   "name": "Wikipedia: Model Context Protocol",
   "url": "https://en.wikipedia.org/wiki/Model_Context_Protocol"
  },
  {
   "name": "Model Context Protocol: official documentation",
   "url": "https://modelcontextprotocol.io/"
  }
 ],
 "cot": [
  {
   "name": "Wei et al., Chain-of-thought prompting elicits reasoning (arXiv 2201.11903)",
   "url": "https://arxiv.org/abs/2201.11903"
  },
  {
   "name": "Google Research: Language models perform reasoning via chain of thought",
   "url": "https://research.google/blog/language-models-perform-reasoning-via-chain-of-thought/"
  },
  {
   "name": "Kojima et al., Large language models are zero-shot reasoners (arXiv 2205.11916)",
   "url": "https://arxiv.org/abs/2205.11916"
  }
 ],
 "distill": [
  {
   "name": "IBM: What is knowledge distillation?",
   "url": "https://www.ibm.com/think/topics/knowledge-distillation"
  },
  {
   "name": "Hinton et al., Distilling the knowledge in a neural network (arXiv 1503.02531)",
   "url": "https://arxiv.org/abs/1503.02531"
  },
  {
   "name": "Sanh et al., DistilBERT, a distilled version of BERT (arXiv 1910.01108)",
   "url": "https://arxiv.org/abs/1910.01108"
  }
 ],
 "long-chat": [
  {
   "name": "Liu et al., Lost in the middle: how language models use long contexts (arXiv 2307.03172)",
   "url": "https://arxiv.org/abs/2307.03172"
  },
  {
   "name": "Salesforce: What is context rot?",
   "url": "https://www.salesforce.com/artificial-intelligence/ai-context/context-rot"
  },
  {
   "name": "AWS Builder Center: Why does AI forget what you said?",
   "url": "https://builder.aws.com/content/3DwpTl5V8cbiIA13y1fUVXHudYz/why-does-ai-forget-what-you-said-and-how-to-fix-it"
  }
 ],
 "pinj-defence": [
  {
   "name": "UK NCSC: Prompt injection is not SQL injection (it may be worse)",
   "url": "https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection"
  },
  {
   "name": "OWASP: LLM01 Prompt Injection (mitigations)",
   "url": "https://genai.owasp.org/llmrisk/llm01-prompt-injection/"
  },
  {
   "name": "iTnews: Australia's ASD says prompt injection in AI cannot be fixed",
   "url": "https://www.itnews.com.au/news/asd-says-prompt-injection-in-ai-cannot-be-fixed-629019"
  }
 ],
 "eu-banned": [
  {
   "name": "European Commission AI Act Service Desk: Article 5",
   "url": "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-5"
  },
  {
   "name": "Bundesnetzagentur: Prohibited AI practices",
   "url": "https://www.bundesnetzagentur.de/EN/Areas/Digitalisation/AI/08_ProhibitedPractices/start.html"
  },
  {
   "name": "CMS law firm: Prohibited AI practices and high-risk AI systems",
   "url": "https://cms.law/en/int/publication/eu-ai-act/prohibited-ai-practices-and-high-risk-ai-systems"
  }
 ],
 "attention": [
  {
   "name": "Vaswani et al., Attention Is All You Need (arXiv 1706.03762)",
   "url": "https://arxiv.org/abs/1706.03762"
  },
  {
   "name": "MIT Introduction to Machine Learning: Transformers (lecture notes)",
   "url": "https://introml.mit.edu/_static/fall24/LectureNotes/chapter_Transformers.pdf"
  },
  {
   "name": "DeepLearning.AI: How transformer LLMs work, self-attention",
   "url": "https://learn.deeplearning.ai/courses/how-transformer-llms-work/lesson/9/self-attention"
  }
 ],
 "chinchilla": [
  {
   "name": "Hoffmann et al., Training compute-optimal large language models (arXiv 2203.15556)",
   "url": "https://arxiv.org/abs/2203.15556"
  },
  {
   "name": "Google DeepMind: An empirical analysis of compute-optimal LLM training",
   "url": "https://deepmind.google/en/blog/an-empirical-analysis-of-compute-optimal-large-language-model-training/"
  },
  {
   "name": "Wikipedia: Neural scaling law",
   "url": "https://en.wikipedia.org/wiki/Neural_scaling_law"
  }
 ],
 "moe": [
  {
   "name": "Hugging Face: Mixture of Experts explained",
   "url": "https://huggingface.co/blog/moe"
  },
  {
   "name": "IBM: What is mixture of experts?",
   "url": "https://www.ibm.com/think/topics/mixture-of-experts"
  },
  {
   "name": "Red Hat: What is mixture of experts (MoE)?",
   "url": "https://www.redhat.com/en/topics/ai/mixture-of-experts"
  }
 ],
 "reward-model": [
  {
   "name": "Wikipedia: Reinforcement learning from human feedback",
   "url": "https://en.wikipedia.org/wiki/Reinforcement_learning_from_human_feedback"
  },
  {
   "name": "Lambert, Reinforcement Learning from Human Feedback (arXiv 2504.12501)",
   "url": "https://arxiv.org/abs/2504.12501"
  },
  {
   "name": "Ouyang et al., Training language models to follow instructions with human feedback (arXiv 2203.02155)",
   "url": "https://arxiv.org/abs/2203.02155"
  }
 ],
 "kv-cache": [
  {
   "name": "Hugging Face Transformers docs: Cache explanation",
   "url": "https://huggingface.co/docs/transformers/cache_explanation"
  },
  {
   "name": "NVIDIA Glossary: What is KV cache?",
   "url": "https://www.nvidia.com/en-eu/glossary/kv-cache/"
  },
  {
   "name": "A survey on LLM acceleration based on KV cache management (arXiv 2412.19442)",
   "url": "https://arxiv.org/abs/2412.19442"
  }
 ],
 "lost-middle": [
  {
   "name": "Liu et al., Lost in the middle (arXiv 2307.03172)",
   "url": "https://arxiv.org/abs/2307.03172"
  },
  {
   "name": "Transactions of the ACL (2024): Lost in the middle",
   "url": "https://aclanthology.org/2024.tacl-1.9/"
  },
  {
   "name": "Hugging Face Papers: Lost in the middle",
   "url": "https://huggingface.co/papers/2307.03172"
  }
 ],
 "constitutional": [
  {
   "name": "Bai et al., Constitutional AI: harmlessness from AI feedback (arXiv 2212.08073)",
   "url": "https://arxiv.org/abs/2212.08073"
  },
  {
   "name": "Anthropic: Constitutional AI, harmlessness from AI feedback",
   "url": "https://www.anthropic.com/research/constitutional-ai-harmlessness-from-ai-feedback"
  },
  {
   "name": "Stanford Scaling Intelligence Lab: Constitutional AI",
   "url": "https://scalingintelligence.stanford.edu/pubs/constitutionalai"
  }
 ],
 "lora": [
  {
   "name": "Hu et al., LoRA: low-rank adaptation of LLMs (arXiv 2106.09685)",
   "url": "https://arxiv.org/abs/2106.09685"
  },
  {
   "name": "IBM: What is LoRA (low-rank adaptation)?",
   "url": "https://www.ibm.com/think/topics/lora"
  },
  {
   "name": "Wikipedia: LoRA (machine learning)",
   "url": "https://en.wikipedia.org/wiki/LoRA_(machine_learning)"
  }
 ],
 "reward-hacking": [
  {
   "name": "Google DeepMind: Specification gaming, the flip side of AI ingenuity",
   "url": "https://deepmind.google/discover/blog/specification-gaming-the-flip-side-of-ai-ingenuity/"
  },
  {
   "name": "OpenAI: Faulty reward functions in the wild",
   "url": "https://openai.com/index/faulty-reward-functions/"
  },
  {
   "name": "Skalse et al., Defining and characterizing reward gaming (NeurIPS 2022)",
   "url": "https://proceedings.neurips.cc/paper_files/paper/2022/file/3d719fee332caa23d5038b8a90e81796-Paper-Conference.pdf"
  }
 ],
 "speculative": [
  {
   "name": "Leviathan et al., Fast inference from transformers via speculative decoding (arXiv 2211.17192)",
   "url": "https://arxiv.org/abs/2211.17192"
  },
  {
   "name": "Wikipedia: Speculative decoding",
   "url": "https://en.wikipedia.org/wiki/Speculative_decoding"
  },
  {
   "name": "Xia et al., Survey of speculative decoding (arXiv 2401.07851)",
   "url": "https://arxiv.org/abs/2401.07851"
  }
 ],
 "deep-blue": [
  {
   "name": "IBM History: Deep Blue",
   "url": "https://www.ibm.com/history/deep-blue"
  },
  {
   "name": "HISTORY.com: Deep Blue defeats Garry Kasparov in chess match",
   "url": "https://www.history.com/this-day-in-history/may-11/deep-blue-defeats-garry-kasparov-in-chess-match"
  },
  {
   "name": "IEEE Spectrum: How IBM's Deep Blue beat world champion Garry Kasparov",
   "url": "https://spectrum.ieee.org/the-institute/ieee-history/how-ibms-deep-blue-beat-world-champion-chess-player-garry-kasparov"
  }
 ],
 "next-word": [
  {
   "name": "Microsoft Learn: Large language models (fundamentals of generative AI)",
   "url": "https://learn.microsoft.com/en-za/training/modules/fundamentals-generative-ai/3-language-models"
  },
  {
   "name": "Georgetown CSET: The surprising power of next-word prediction",
   "url": "https://cset.georgetown.edu/article/the-surprising-power-of-next-word-prediction-large-language-models-explained-part-1/"
  },
  {
   "name": "Xiao and Zhu, Foundations of Large Language Models (arXiv 2501.09223)",
   "url": "https://arxiv.org/abs/2501.09223"
  }
 ],
 "turing": [
  {
   "name": "Stanford Encyclopedia of Philosophy: The Turing Test",
   "url": "https://plato.stanford.edu/entries/turing-test/"
  },
  {
   "name": "Wikipedia: Computing Machinery and Intelligence",
   "url": "https://en.wikipedia.org/wiki/Computing_Machinery_and_Intelligence"
  },
  {
   "name": "Big Think: The Turing test and the imitation game",
   "url": "https://bigthink.com/the-future/turing-test-imitation-game/"
  }
 ],
 "training": [
  {
   "name": "IBM: What is model training?",
   "url": "https://www.ibm.com/think/topics/model-training"
  },
  {
   "name": "Wikipedia: Training, validation, and test data sets",
   "url": "https://en.wikipedia.org/wiki/Training,_validation,_and_test_data_sets"
  },
  {
   "name": "University of Cambridge, AI core concepts: Training",
   "url": "https://docs.science.ai.cam.ac.uk/ai-core-concepts/training/"
  }
 ],
 "context-window": [
  {
   "name": "IBM: What is a context window?",
   "url": "https://www.ibm.com/think/topics/context-window"
  },
  {
   "name": "McKinsey: What is a context window?",
   "url": "https://www.mckinsey.com/featured-insights/mckinsey-explainers/what-is-a-context-window"
  },
  {
   "name": "Wikipedia: Context window",
   "url": "https://en.wikipedia.org/wiki/Context_window"
  }
 ],
 "chatgpt-launch": [
  {
   "name": "HISTORY.com: ChatGPT is released by OpenAI",
   "url": "https://www.history.com/this-day-in-history/november-30/chatgpt-released-openai"
  },
  {
   "name": "TechCrunch: ChatGPT launched three years ago today",
   "url": "https://techcrunch.com/2025/11/30/chatgpt-launched-three-years-ago-today"
  },
  {
   "name": "Centre for Computing History: OpenAI launches ChatGPT",
   "url": "https://computinghistory.org.uk/det/71180/OpenAI%20launches%20ChatGPT"
  }
 ],
 "hallucination": [
  {
   "name": "IBM: What are AI hallucinations?",
   "url": "https://www.ibm.com/think/topics/ai-hallucinations"
  },
  {
   "name": "TechTarget: AI hallucination",
   "url": "https://www.techtarget.com/WhatIs/definition/AI-hallucination"
  },
  {
   "name": "Harvard T.H. Chan School of Public Health: AI hallucination",
   "url": "https://hsph.harvard.edu/advanced-learning-academy/news/ai-hallucination/"
  }
 ],
 "deepfake": [
  {
   "name": "Merriam-Webster: Deepfake",
   "url": "https://www.merriam-webster.com/dictionary/deepfake"
  },
  {
   "name": "Malwarebytes: What are deepfakes?",
   "url": "https://www.malwarebytes.com/cybersecurity/basics/deepfakes"
  },
  {
   "name": "Rapid7: What are deepfakes?",
   "url": "https://www.rapid7.com/fundamentals/deepfakes/"
  }
 ],
 "generative": [
  {
   "name": "IBM: Generative AI vs. predictive AI",
   "url": "https://www.ibm.com/think/topics/generative-ai-vs-predictive-ai-whats-the-difference"
  },
  {
   "name": "AWS: Difference between generative AI and predictive AI",
   "url": "https://aws.amazon.com/what-is/difference-between-generative-ai-and-predictive-ai/"
  },
  {
   "name": "TechTarget: Generative AI vs predictive AI",
   "url": "https://www.techtarget.com/ai/tip/Generative-AI-vs-predictive-AI-Understanding-the-differences"
  }
 ],
 "bias": [
  {
   "name": "CNBC (via Reuters): Amazon scraps a secret AI recruiting tool that showed bias against women",
   "url": "https://www.cnbc.com/2018/10/10/amazon-scraps-a-secret-ai-recruiting-tool-that-showed-bias-against-women.html"
  },
  {
   "name": "MIT Technology Review: Amazon ditched AI recruitment software that was biased against women",
   "url": "https://www.technologyreview.com/2018/10/10/139858/"
  },
  {
   "name": "Fortune: Amazon reportedly killed an AI recruitment system because it discriminated against women",
   "url": "https://fortune.com/2018/10/10/amazon-ai-recruitment-bias-women-sexist/"
  }
 ]
};
