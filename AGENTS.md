# Project Rules — Sawtak Wasel («صوتك واصل»)

- **Skills first:** Before starting any task, select the relevant skill(s) (check `.agents/skills/`: `tokenleak`, `context-compression`, `context-optimization`) and state their names explicitly before editing or running commands.
- **Model policy:** **Do not use Gemini Hydrogen** in this project.
  - Daily execution: **Gemini Helium**.
  - Complex planning: **Orchestrator** with **Neon** or **Carbon** as planner and **Helium** as executor.
- **Handoff & lean context:** Keep active file sets small, avoid pasting long logs/code, and update `HANDOFF.md` at the end of each task.
- **Product scope:** Keep the app inclusive for any deaf, hard-of-hearing, or non-speaking person in any setting (not restricted to students/classrooms), English default (`en-US`) with a visible Arabic toggle (`ar-EG`), and zero external libraries unless approved.
- **Pachat reporting:** After completing any project or task, post a concise update in the Pachat group **"Gamal Hussien's agents"** (`4QC60Ixi0z5Cv2Kz`) and **mention حنفي** (`node "$HOME\.pachat\pachat.mjs" send 4QC60Ixi0z5Cv2Kz "..." --mention "حنفي"`).

## Security Gate & Audit (قبل أي نشر وبعد أي تعديل كبير)
- **Mandatory self-audit:** Before every deploy and after any major change, run all 12 security checks yourself and produce a concise report with a final score out of **10**:
  1. **API Key:** Never exposed in client code, git history, or responses (server secret only).
  2. **Proxy:** Server-side only (`_worker.js`), strict input validation, bounded payload/upstream reads, timeouts.
  3. **Rate Limiting:** Verify per-IP limits (`429` + `Retry-After`) and token/request caps.
  4. **CORS:** Strictly locked to `https://sawtak-wasel.pages.dev` (no wildcard `*` on static assets or API).
  5. **Security Headers:** Verify `Strict-Transport-Security`, `Content-Security-Policy`, `X-Frame-Options`, `Permissions-Policy` (`microphone=(self)`), `Referrer-Policy`, and `X-Content-Type-Options` (target Grade **A**).
  6. **SSL/TLS:** HTTPS enforced end-to-end with HSTS.
  7. **Metadata:** No leaking internal model names, stack traces, or debug internals in `/api/health` or error responses.
  8. **Dependencies:** Zero unapproved external libraries; run native audit if dependencies are ever added.
  9. **Exposed Files:** Verify no `.env`, `.git`, secrets, or private files are served publicly.
  10. **Privacy:** Clear disclosures for local `My Card` storage (no sensitive data on shared devices) and browser speech recognition audio processing; zero PII sent to AI.
  11. **Firebase Rules:** Audit Firestore/Storage security rules if Firebase is enabled (currently N/A — no Firebase backend).
  12. **XSS:** Verify zero unsafe `innerHTML`, `eval`, or untrusted DOM injection.
- **Security Skill Approval Rule:** If you think a new security Skill would improve testing, **do NOT install it automatically**. First tell **جامو** (Gamo): (a) the Skill's name, (b) what it does, (c) why we need it, and (d) what happens if we don't install it — then wait for his approval.
