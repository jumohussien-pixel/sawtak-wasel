# Handoff — Sawtak Wasel («صوتك واصل»)

## Goal
Free, zero-dependency, mobile-first bilingual PWA (`en-US` default + `ar-EG` toggle) for deaf, hard-of-hearing, and non-speaking communication anywhere. Current task completed a full code/GitHub/Cloudflare audit and released `v8` fixing Arabic speech-to-text latency plus layout/PWA/TTS polish.

## Decisions
- **Fast Arabic STT (`ar-EG`):** Removed blocking `getUserMedia` open/close before `recognition.start()` (now starts synchronously inside the click handler; hardware diagnostic runs only on `audio-capture` error). Reused the `SpeechRecognition` instance with `50ms` auto-restart (`250ms` backoff if rapid end), deduplicated Android Chrome final results, committed stranded interim text on `onend`/Stop, used `recognition.abort()` on Stop/language switch for instant mic release, and switched `.captions-panel` to `scroll-behavior: auto`.
- **UI & TTS polish:** Fixed desktop `Copy Chat` button padding and viewport height so the mic + privacy note fit above the fold on `1280x800` as well as `360x740` and `390x844`; added `dir="auto"` to `#custom-phrase-input`; hid stale clear confirm/undo bars on tab/language/mic/demo transitions; avoided Chrome synchronous `speechSynthesis.cancel()+speak()` drops via a `40ms` guarded dispatch; used `getActiveSpeakText()` for `Speak`.
- **PWA & Offline:** Split `icon-512.png` into separate `any` and `maskable` entries in `manifest.json`; bumped `sw.js` to `sawtak-wasel-v8` with `{ ignoreSearch: true }` offline fallback and safe `cache.put().catch()`.

## Modified Files
- `app.js` — fast zero-lock STT startup, instance reuse, stranded interim commit, Android duplicate guard, `abort()` stop, safe `speakText` dispatch, clear-bar cleanup.
- `style.css` — instant `.captions-panel` scroll (`auto`) and desktop button/height polish (`1280x800`).
- `index.html` — `dir="auto"` on `#custom-phrase-input`.
- `manifest.json` — separated `any` and `maskable` icon entries.
- `sw.js` — `sawtak-wasel-v8`, `ignoreSearch: true`, guarded `cache.put`.
- `README.md` — aligned feature bullets with v8.
- `HANDOFF.md` — updated to `v8`.

## Latest Commit / Version
- App version: `v8` (`sw.js` cache `sawtak-wasel-v8`), committed and pushed to `origin/main`.
- Live deploy: Cloudflare Pages `https://sawtak-wasel.pages.dev`.

## Risks
- Built-in `chrome_devtools` MCP lacks `DevToolsActivePort`; headless Chrome CDP scripts in scratch verify `360x740`, `390x844`, and `1280x800`.
- Keep `AGENTS.md` and `HANDOFF.md` concise; follow `AGENTS.md` (no Gemini Hydrogen).

## Next Step
Test Arabic live captions on a real phone/Chrome mic at `https://sawtak-wasel.pages.dev` (hard-refresh once so `sawtak-wasel-v8` activates).
