# Handoff — Sawtak Wasel («صوتك واصل»)

## Goal
Free, zero-dependency, mobile-first bilingual PWA (`en-US` default + `ar-EG` toggle) for deaf, hard-of-hearing, and non-speaking communication anywhere. Current task added local token-efficiency skills and project rules without modifying app code.

## Decisions
- Added 3 local workspace skills under `.agents/skills/` (`tokenleak`, `context-compression`, `context-optimization`)—no external packages or duplicated skills.
- Model policy in `AGENTS.md`: never use Gemini Hydrogen; daily execution with Gemini Helium; complex planning with Orchestrator (Neon/Carbon planner + Helium executor).
- App code (`index.html`, `style.css`, `app.js`, `sw.js`, `manifest.json`) intentionally untouched in this task.

## Modified Files
- `AGENTS.md` — short always-on project rules (skills first, model policy, lean context, product scope).
- `HANDOFF.md` — this structured handoff summary.
- `.agents/skills/tokenleak/SKILL.md` — selective reading, bounded output, batching, short scripts, concise replies.
- `.agents/skills/context-compression/SKILL.md` — structured handoff maintenance rules.
- `.agents/skills/context-optimization/SKILL.md` — small active file set, references, task splitting, `/compact`, skill-first/handoff-after workflow.

## Latest Commit / Version
- App version live on Cloudflare Pages: `v6` (deployment `1013907e-2e2a-457f-82c9-fbbabee48621`, `https://sawtak-wasel.pages.dev`, `sw.js` cache `sawtak-wasel-v6`).
- Previous app commit on `origin/main`: `d5ee539` (`Improve mobile UX, accessibility, confirmations, and privacy/emergency notes (v6)`).
- Docs/skills commit: updated right after verification of this task (see `git log -n 1`).

## Risks
- Local skills are stored under `.agents/skills/` (workspace scope); they complement global `token-efficiency` and do not override or duplicate it.
- Keep `AGENTS.md` concise (well under Antigravity's 24 KB per-file limit).
- Built-in `chrome_devtools` MCP previously lacked `DevToolsActivePort`; headless Chrome CDP script was used for `360x740` / `390x844` checks.

## Next Step
Start any next task in a clean or compacted chat by reading `AGENTS.md` and `HANDOFF.md`, naming the active skill(s) first, and using Gemini Helium for implementation.
