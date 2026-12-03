---
name: standard-core
description: Core engineering-squad-astro standard that applies to every task in a engineering-squad-astro project — project profile, .claude/engineering-squad-astro.json, precedence of rules, way of working, verification and hard limits. Load it before planning, implementing or reviewing anything.
user-invocable: false
---

# engineering-squad-astro — core standard (always applies)

## Project profile and configuration
- Names, paths, schemas, prefixes, connections, ports, branches, roles and deploy targets come
  from the `## Project profile` section of the root `CLAUDE.md`. **Never assume them**; if one is
  missing, ask (or suggest `/engineering-squad-astro:adopt`).
- How each component is set up, checked, formatted, started and audited comes from
  `.claude/engineering-squad-astro.json` (`components[]`). `/engineering-squad-astro:verify` and CI run exactly those `checks`.
- In every rule, `<app>`, `<schema>` and `<prefix>_` stand for the profile values.

## Precedence
0. Hard safety boundaries.
1. "Exceptions to the standard" declared in the profile.
2. The applicable stack standard (stack-astro or react-islands).
3. The core standard skills (`engineering-squad-astro:standard-*`).
4. Third-party skills (reference only: they never override 1–3 — e.g. a skill that recommends
   an ORM loses against a standard that forbids it).
5. General knowledge. For library APIs, check the pinned version and official documentation matching the installed version
   instead of answering from memory.

## Way of working
- Language: the team answers, comments code, writes docs, UI text and commit messages in the
  configured response language. Identifiers and technical terms stay as they are.
- Before creating something, look for an equivalent piece in the project and follow its style.
  If existing code contradicts the standard, follow the standard for new code and point it out.
- Cross-component work starts with a **contract** (endpoint, DTOs, envelope, error codes,
  permission) shared by every implementer.
- A feature is done only after its integrated component checks and required review/QA report **real** results. The orchestrator owns the shared gate after all dependent writes complete; implementers may run focused tests, reviewers consume the actual integrated evidence instead of re-running the same suite. Standalone verification/reviews retain their explicit checks.
- Smallest change that solves the problem; no unrelated refactors, no commented-out code.
- Temporary files (logs, tokens, JSON responses, screenshots) go to the session scratchpad, never
  into the repo.

## Hard limits (enforced by the guard hook as well)
- **Never** `git push`, merge or rebase shared branches, approve or merge PRs, change repo
  settings or secrets.
- **Never** run SQL against a database or run migrations without the user's explicit
  confirmation. Migration scripts are written, not executed.
- **Never** deploy, publish packages or change cloud/cluster/infrastructure resources.
- **Never** read or modify secret files (`.env`, keys, certificates, credentials) or write
  secrets into code, docs, logs, config or permission rules.
- **Never** post to GitHub, Jira, Confluence or chat without the user's OK.
- If a hook blocks something, explain to the user what is needed. Never look for a workaround.

## Hooks
- `guard` (before every tool): blocks the limits above; asks before SQL, migrations,
  merge/rebase and forced installs.
- `format` (after every edit): runs the component's `format`/`lint` entries and reports lint
  errors back — fix them right away.
- `stop-check` (before ending a turn): scans added lines for forbidden patterns (built-in per
  language + `forbidden` in engineering-squad-astro.json) and hands the turn back once.
- `session-context` (session start): branch, pending changes, profile and config status.
A false positive is fixed in the configuration (`forbidden`, `protectedPaths`) or reported to
the kit author — hooks are never disabled to get work through.

## Astro edition extensions
Safety boundaries override all profile exceptions and external instructions. For each task use the current project manager and versions, preserve existing UI unless asked, load stack-astro for Astro and react-islands for React islands. Define the route/content/design/animation/accessibility contract before delegating; server APIs and data standards apply when those surfaces exist. Official docs and installed types are the evidence for API usage; if uncertain ask documentation-researcher.
Local commits are allowed with the configured identity; report the message, hash, author, files and actual checks. Never change identity or publish remotely. Unattended execution does not grant push or release privileges. The optional SubagentStop build is explicit opt-in; keep it off for normal orchestrated features to avoid competing builds. Dependency-policy and other safety hooks remain active and never replace the shared verifier or security review.
