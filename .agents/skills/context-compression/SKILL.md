---
name: context-compression
description: Create and maintain a short, structured handoff summary in HANDOFF.md when a conversation grows long or reaches a natural checkpoint. Use at task boundaries, before /compact, or when switching chats.
---

# context-compression

Reduce tokens spent per task without losing facts that would cause rework.

## Rules

1. **Compress at natural stops:** update the handoff when a task finishes, when chat context grows long, or before running `/compact` or opening a new chat.
2. **Preserve accuracy over brevity:** keep concrete facts, constraints, exact file paths, and verified statuses—never drop details that force re-investigation.
3. **Update `HANDOFF.md` instead of replaying history:** maintain one short, current [HANDOFF.md](../../../HANDOFF.md) at the repo root instead of retelling past turns in every prompt.

## Required Handoff Sections

Keep [HANDOFF.md](../../../HANDOFF.md) brief with these 6 sections:

- **Goal:** current objective and non-negotiable constraints.
- **Decisions:** key approved choices (not open brainstorms).
- **Modified Files:** exact paths touched and why.
- **Latest Commit / Version:** short SHA, branch sync, and live deploy version/ID.
- **Risks:** known issues, environment limits, or pending checks.
- **Next Step:** the single clearest immediate action.

## Verification

After updating `HANDOFF.md`, confirm all 6 sections are present, concise, and match actual `git log` / tool outputs.
