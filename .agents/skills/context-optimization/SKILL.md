---
name: context-optimization
description: Structure work to keep active context lean across Sawtak Wasel tasks using small file sets, targeted references, task splitting, /compact, and skill-first workflow. Use at the start and end of every task.
---

# context-optimization

Keep every turn focused on the smallest working set that solves the current task cleanly.

## Rules

1. **Small active file set:** work with only the files directly needed for the current step; pull in other files on demand.
2. **Reference instead of pasting:** use `@path` references or short quoted line ranges instead of pasting long code blocks or logs.
3. **Split large work:** break multi-part changes into small independent tasks; use separate conversations for unrelated topics.
4. **Compact and reset intentionally:** run `/compact` at natural checkpoints and start a new chat when switching to an unrelated task.
5. **Skill selection before, handoff after:** before starting any task, select and name the relevant skill(s); after finishing, update [HANDOFF.md](../../../HANDOFF.md) via `context-compression`.

## Verification

At task start, confirm the selected skill names are stated. At task close, confirm `HANDOFF.md` reflects the new state without duplicating full history.
