# AI landscape map — project brief for Claude Code

## Purpose
Martin's personal "comprehension map" of AI tools: features, underlying tech and vendors,
using one shared taxonomy. Starting point: an interactive map of AI assistant features
(map.html: all feature types in rows, how they link, terms; "stories" such as the always-on agent). Goal: grow it into a living reference he can open, read and share.

## About the owner
- Martin is a product/CX executive, not a developer. He builds only through Claude Code.
- Explain technical choices as consequences for him or the user, not as code details.
- Keep answers short and skimmable. Offer "quick" vs "thorough" options on bigger tasks.
- When he must choose, ask with clear options.

## Ground rules
- Code, filenames and commits in English. UI text in English.
- Simplest solution that works; small, testable steps.
- Git: commit locally after every working step. Never push without asking.
- Never delete data or files outside git without asking.
- Secrets/keys go in `.env` (already in .gitignore), never in code.

## Content rules (important)
- Never present uncertain facts as verified. Every component carries:
  - `confidence`: `verified` (vendor docs or Jisc), `reported` (secondary sources), `synthesis` (own analysis)
  - `asOf`: date last checked (YYYY-MM-DD)
- Add any new source to `MAP_META.sources` in the data file.
- Primary taxonomy reference: Jisc National Centre for AI feature comparison (snapshot 3 Dec 2026).
  Use its concept names where possible so terminology stays aligned.
- Martin is in Denmark: note EU/EEA availability where it differs.

## Structure
- `data/catalog.js` — THE source of truth: VENDORS (12, stable), FEATURE_GROUPS (stable), FEATURES (grow weekly;
  technical + plain terms), PRODUCTS, OFFERINGS (one per feature x product: vendor term, status, plan, EU, source,
  confidence, asOf), CHANGES (dated log). Field meanings are documented at the top of the file. null = not checked.
- `data/map.js` — layout of the feature map only (rows, blocks, links, stories, GROUP_LAYER). One "lens" on the catalog.
  New catalog features without a block appear automatically in the row GROUP_LAYER gives their group.
- `data/terms.js` — map row (layer) labels only.
- `data/dictionary.js` — the Dictionary page's terms: one "is a kind of" tree (one parent per term), plus uses / alsoKindOf / covers links,
  vendorNames as labels, and links to map features. Field meanings at the top of the file. Not part of the weekly automatic update (yet).
  Structure rules: models vs systems split (ISO/IEC 22989, EU AI Act); Generative AI and Agentic AI are umbrella terms; correctness > simplicity (Martin, 2026-12-10).
- `data/rules.js` — the Rules page (rules.html + rules.js): EU rules for AI. Timeline, AI Act as five questions, law and standard cards,
  worked example, moving parts. Sources typed official / interpretation. Learning page, not legal advice (Martin, 2026-12-10).
  Definitions stay in the Dictionary; Rules holds duties and dates. Weekly run may edit it; dates change only on official sources.
- `model.js` — joins catalog to the map/table (fills texts, terms and byVendor per block; auto-places new features). Load after the data files.
- `index.html` — Home (start page: hook, tiles per page). `map.html` + `app.js` — the map; `matrix.html` + `matrix.js` — features x vendors table; `terms.js` — term switcher.
- All pages share `style.css` (one width, one header/footer) and `site.js` (header, footer with AI disclaimer, first-visit welcome, helpers).
  Pages: `index.html` (Home), `map.html` (Map, deep links `#<block>` / `#story-<id>`), `matrix.html` (Compare, `?f=<feature>`), `vendor.html?v=<id>`, `updates.html`, `about.html` (intro, how to read, AI disclaimer, credits).
- `quiz.html` + `quiz.js` — quiz page ("Do I know AI?"): a GENERAL AI quiz, deliberately not based on this site's content (Martin, 2026-12-11), in the style of popular online AI quizzes. 50 hand-written questions in `data/quiz.js` (5 levels: Beginner, Intermediate, Advanced, Expert, Guru; 10 per level; themes everyday / how it works / myths / history / using AI wisely). Every question has 3 agreeing sources from different publishers in `data/quiz-sources.js` (Martin, 2026-12-11); answer options must not be guessable by elimination. No puzzles. Rounds show a level's questions in random order. Not touched by the weekly update. Check with `node tools/check-quiz.js`.
- `tools/validate.js` — safety check for the automatic weekly update; `UPDATE.md` — the weekly run's instructions.
- Weekly updates are fully automatic for CONTENT only (data/catalog.js, data/rules.js); never UI/framework (Martin, 2026-12-10). Each run adds an UPDATE_LOG entry (summary + items) usable for a newsletter.
- Works by double-clicking; no server, no build. To change content, edit `data/catalog.js`.
- Scoping doc (approved 2026-12-10): https://claude.ai/artifact/X87BWaaCECp3Vepq54hYEX — phases 1-5.

## Ideas / roadmap (not started)
1. Vendor matrix view: concepts (rows) x vendors (columns), incl. Perplexity, Meta, Mistral, DeepSeek
2. Structure vendor names per vendor (object instead of text) so the matrix and the map share data
3. "Unfold" deeper detail per component (sub-components, e.g. MCP: servers, auth, transport)
4. Filter by confidence and by EU availability
5. Publish as a shareable page
