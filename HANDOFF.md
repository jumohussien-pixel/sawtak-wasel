# Handoff — Sawtak Wasel («صوتك واصل»)

## Goal
Free, zero-dependency, mobile-first bilingual PWA (`en-US` default + `ar-EG` toggle) for deaf, hard-of-hearing, and non-speaking communication anywhere. Current task completed the 4 post-v6 UX fixes and released `v7`.

## Decisions
- **Clear confirmation + Undo:** Replaced the 4s double-tap timeout with a persistent inline confirm bar (`Clear all captions?` + `Clear Now` + `Cancel`) and a 12s inline `Undo` bar that restores cleared captions; custom phrase delete confirmation extended to 12s.
- **Stop button clarity:** `#btn-stop` is hidden when idle and shown/enabled immediately when listening, starting mic, or demo begins (eliminating the confusing disabled red button).
- **Install App:** Button stays fixed in the header (zero shift); unavailable/already-installed messages stay visible for 6s.
- **Mic privacy note & mobile layout:** Shortened 1-line note moved inside `.mic-area` and removed sticky positioning on `.mic-area` so first open shows both mic and privacy note above the fold on `360x740` and `390x844` with zero overlap during confirm/undo/toast bars.

## Modified Files
- `index.html` — added `#clear-confirm-bar` and `#clear-undo-bar`, hid `#btn-stop` when idle, moved `#mic-privacy-note` inside `.mic-area`.
- `style.css` — added `.inline-action-bar` / `.btn-compact`, switched `.action-buttons` to flex, compacted mobile spacing, removed `.mic-area` sticky overlap.
- `app.js` — wired persistent clear confirm + Cancel + 12s Undo, 12s delete confirm, immediate `#btn-stop` visibility, 6s install toast, shorter bilingual privacy note.
- `sw.js` — bumped cache to `sawtak-wasel-v7`.
- `HANDOFF.md` — updated to `v7`.

## Latest Commit / Version
- App version: `v7` (`sw.js` cache `sawtak-wasel-v7`), committed and pushed to `origin/main` right after tests.
- Live deploy: Cloudflare Pages `https://sawtak-wasel.pages.dev` (see latest deployment response / `git log -n 1`).

## Risks
- Built-in `chrome_devtools` MCP previously lacked `DevToolsActivePort`; headless Chrome CDP script (`verify_mobile.js`) was used for `360x740` / `390x844` verification.
- Keep `AGENTS.md` and `HANDOFF.md` concise; follow `AGENTS.md` (no Gemini Hydrogen, Gemini Helium for execution).

## Next Step
Start any follow-up task with `AGENTS.md` + `HANDOFF.md`, name the active skill(s) first, and verify any UI changes on `360x740` and `390x844`.
