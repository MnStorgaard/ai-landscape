# Weekly content update: instructions for the automatic run

This file is the instruction set for the weekly scheduled Claude run. Martin decided (2026-12-10) that the update
is fully automatic with no human review. The run therefore has to be careful and leave a clear log.

## Scope (hard rules)

- Edit **only `data/catalog.js` and `data/rules.js`**. Never touch HTML, JS, CSS, CLAUDE.md or this file.
- Never change the `VENDORS` list or `FEATURE_GROUPS`. Martin owns those.
- You may add or change FEATURES (new features go into an existing group), PRODUCTS, OFFERINGS and CHANGES,
  and you must add one UPDATE_LOG entry.
- If `node tools/validate.js origin/main` fails and you cannot fix it, do not push anything. Stop and say why.

## Steps

1. Read `data/catalog.js`. Note the date of the newest `UPDATE_LOG` entry: that is "last run".
2. Find what changed since last run, per vendor. Start with these sources:
   - OpenAI release notes RSS: https://openai.com/products/release-notes/rss.xml
   - Anthropic release notes: https://platform.claude.com/docs/en/release-notes/overview and https://support.claude.com/en/articles/12138966-release-notes
   - Gemini app release notes: https://gemini.google/release-notes/
   - Microsoft 365 Copilot release notes: https://learn.microsoft.com/en-us/microsoft-365/copilot/release-notes
   - xAI / Grok: https://docs.grok.com/developers/release-notes and https://grok.com/news
   - Meta newsroom: https://about.fb.com/news/
   - Mistral changelog: https://docs.mistral.ai/resources/changelogs and https://mistral.ai/news
   - Perplexity changelog: https://www.perplexity.ai/changelog
   - DeepSeek updates: https://api-docs.deepseek.com/updates
   - Alibaba Qwen, Amazon (Alexa+, Kiro, Nova), Apple newsroom: search for news since last run
   - Aggregators: https://momenticmarketing.com/ai-updates/rss.xml, https://releases.sh, https://deprecations.info/v1/feed.xml
3. Apply changes to OFFERINGS, PRODUCTS and FEATURES. Typical cases: a rename (keep the old name in the note or
   `formerNames`), a new feature, a plan change, a feature reaching or leaving the EU, a retirement.
4. Re-check the 25 weakest entries: first `confidence: "synthesis"`, then entries without `source`, then the oldest `asOf`.
   Upgrade them only with a vendor page you actually opened.
5. Add dated vendor news to `CHANGES` (newest first): one line each, own words, with source.
6. Add ONE new entry at the top of `UPDATE_LOG`:
   - `date`: today (YYYY-MM-DD)
   - `summary`: 2-3 plain sentences a newsletter could open with (the week's most important changes)
   - `items`: every change you made, each `{ type: "added" | "changed" | "removed" | "renamed", vendor, text, source }`
   - If nothing changed, still add an entry saying so and listing what was re-checked.
7. Rules check (`data/rules.js`), see "Rules content" below.
8. Run `node tools/validate.js origin/main`. Fix every problem it lists.
9. Commit with message `Weekly content update YYYY-MM-DD` and push to `main`. GitHub Pages publishes it.

## Content rules

- Every changed entry needs a `source` URL and today's `asOf`.
- `verified` only from the vendor's own page that you opened; `reported` for press; `synthesis` for your own inference.
- `eu`: only `no` or `delayed` when a source says so; `null` means not checked.
- `null` always means "not checked", never "no".
- Write facts in your own words. Do not copy vendor text beyond a few words.
- Do not delete entries because you could not find them; mark `status: "unknown"` and say so in a note.

## Rules content (data/rules.js)

Martin decided (2026-12-10): rely primarily on official sources; add trusted, validated interpretations where they help;
always label the source type. This is a learning page, not legal advice: describe, never advise.

1. Check these for anything new since last run:
   - AI Act Service Desk timeline and FAQ: https://ai-act-service-desk.ec.europa.eu/en/ai-act/timeline/timeline-implementation-eu-ai-act
   - AI Office / digital-strategy news: https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai
   - European Parliament Legislative Train, Digital Omnibus (data): https://www.europarl.europa.eu/legislative-train/theme-a-new-plan-for-europe-s-sustainable-prosperity-and-competitiveness/file-digital-package
   - AI Act standardisation: https://digital-strategy.ec.europa.eu/en/policies/ai-act-standardisation
   - EDPB news, ENISA (CRA), ESMA (DORA), Danish Agency for Digital Government (digst.dk)
2. Every source in `RULES_META.sources` has `type`: `official` (EU institution, EU agency or national authority) or
   `interpretation` (law firm, standards-body summary, specialist press). `verified` needs an official source.
3. A milestone date may only change on an official source (the safety check enforces this). An interpretation may add
   context in `more` or a `reported` item in `RULES_WATCH`, never overwrite an official date.
4. When something in `RULES_WATCH` is adopted, move it into `RULES_LAWS` / `RULES_MILESTONES` with the official source.
5. Log every rules change in the same UPDATE_LOG entry (vendor: "EU rules").
6. Definitions belong in `data/dictionary.js`, not here.
