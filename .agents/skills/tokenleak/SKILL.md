---
name: tokenleak
description: Minimize token usage during file inspection, search, commands, tests, and replies in Sawtak Wasel. Use when reading code, searching the repo, running checks, or summarizing results.
---

# tokenleak

Prevent unnecessary context growth while keeping the evidence needed for accurate work.

## Rules

1. **Search before reading:** locate exact files and line numbers first (`Select-String` / targeted search), then read only the needed line range.
2. **Never read whole large files:** avoid loading full files like `app.js` or `style.css` when a small span answers the question.
3. **Cap command, test, and log output:** filter to counts, pass/fail summaries, and exact error lines; suppress verbose noise while preserving exit status.
4. **Do not re-read in-context files:** reuse files already read or written in the current conversation unless they changed externally.
5. **Batch independent calls in parallel:** group unrelated reads and searches into a single turn.
6. **Compute with short scripts:** aggregate, count, or transform data with a brief `node` or PowerShell command instead of pulling raw data into context.
7. **Lead with the result:** start every reply with the outcome, concisely, citing file paths or short quotes instead of repeating details.

## Verification

Confirm that each tool call targets only the data required for the next decision, and keep final summaries short.
