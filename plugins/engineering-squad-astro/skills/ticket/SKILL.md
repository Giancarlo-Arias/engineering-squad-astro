---
name: ticket
description: Work a Jira ticket or GitHub issue end to end — read it, propose plan and contract, implement with the agents after OK, verify every acceptance criterion and report. In unattended mode it runs without confirmations and ends in a local implementation and a human-ready handoff.
argument-hint: '<JIRA-KEY | #issue>'
disable-model-invocation: true
---

Work the ticket **$ARGUMENTS**.

1. Read it: Jira key → Atlassian MCP (description, acceptance criteria, subtasks, comments,
   links and linked Confluence pages); `#n` → `gh issue view n --comments` or the `github` MCP.
   If the source isn't reachable/authenticated, say so and stop.
2. Read the profile and `.claude/engineering-squad-astro.json` and explore the related code. Summarize:
   - What the ticket asks and what already exists.
   - Contract (endpoints, DTOs, permissions, migrations) when it spans components.
   - Files to create/change and which agent does each part.
   - How each acceptance criterion will be verified (test, QA in browser, manual).
   - Doubts or ambiguities.
3. **Wait for the user's confirmation** before implementing.
4. Implement through the components' agents (in parallel once the contract is fixed), run
   `/engineering-squad-astro:verify`, pass the change through `reviewer` (+ `security` if it touches auth,
   permissions or personal data), fix 🔴/🟡, and finish with `qa` if there is UI.
5. Report criterion by criterion (done / pending, with evidence), the real check results and
   what's pending. Suggest a branch name (`<type>/<KEY>-<description>`) if still on the base
   branch. Don't comment on or transition the ticket unless asked.

## Unattended mode
Nobody can answer confirmations. Keep the original criterion-by-criterion flow but record conservative decisions locally. If the ticket cannot be read or is too ambiguous, stop with the missing evidence or questions; do not invent work. Execute configured checks, request independent reviews and QA as applicable, then commit locally only when authorized using the configured Git identity, never --no-verify. Record the commit message, hash, author, changed files, failures first, decisions, unexecuted migrations and a ready-to-paste PR description. No push, draft PR creation, release, deployment or remote ticket transition; a human performs remote actions.

## Execution routing
Use the project's execution profile before delegation. In Native retain the existing workflow. In Hybrid the Opus orchestrator routes complex implementation and repairs through codex-delegate (Terra High), public research/skill search and bounded exploration through Luna, while Sonnet owns simple changes, design and QA. Read and follow the orchestrator's execution profile and codex-delegate contract, including explicit file scope, independent verification and at most two repair rounds (configured limit). Do not skip review/QA, silently fall back or approve failing changes. Keep the existing workflow's acceptance criteria.
