# AI landscape map — project brief for Claude Code

## Purpose
Martin's personal "comprehension map" of AI tools: features, underlying tech and vendors,
using one shared taxonomy. Starting point: an interactive map of an always-on AI agent
(index.html). Goal: grow it into a living reference he can open, read and share.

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
- `index.html` — page layout and styles (works by double-clicking; no server, no build)
- `app.js` — renders the map from the data
- `data/agent-architecture.js` — all content: layers, components, texts, vendor names, links
- `data/terms.js` — Technical and Plain-language labels for the terminology switcher (drafts until reviewed)
- `terms.js` — switcher logic shared by map and table (Vendor mode reads byVendor names)
- To change content, edit the data file, not app.js.

## Ideas / roadmap (not started)
1. Vendor matrix view: concepts (rows) x vendors (columns), incl. Perplexity, Meta, Mistral, DeepSeek
2. Structure vendor names per vendor (object instead of text) so the matrix and the map share data
3. "Unfold" deeper detail per component (sub-components, e.g. MCP: servers, auth, transport)
4. Filter by confidence and by EU availability
5. Publish as a shareable page
