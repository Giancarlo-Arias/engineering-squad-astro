---
name: adopt
description: Adopt the full engineering-squad-astro standard in a new or existing Astro project, including multi-component detection, profile, shared checks, CI, advisory PR review, permissions, skills and gap report.
argument-hint: '[new]  (empty = existing project; "new" = start from scratch)'
disable-model-invocation: true
---

Adopt the engineering-squad-astro standard in this project. Mode: **$ARGUMENTS** (empty = existing project).
Answer in the team's response language. Show every file before writing it and **wait for the
user's OK** at each checkpoint (✋).

Templates live in `${CLAUDE_SKILL_DIR}/templates/`. The configuration format is described in
`${CLAUDE_SKILL_DIR}/reference/engineering-squad-astro-config.md`.

## 1. Detect components
- Existing project: inspect every deployable/testable unit by its Astro dependency and configuration, excluding dependencies, caches and build outputs. Inspect Git remotes and branches, existing CI, lockfiles, workspace declarations, lint/format/test configs and deployment files.
- Identify Astro by its declared dependency; React islands are part of Astro, not independently adopted React applications. Shared utilities or server modules belong to their Astro project. Unrelated projects are outside scope; never install other Engineering Squad packs automatically.
- New project: identify route/content structure, static or request-time rendering, adapter/deploy target, package manager/version, localization, required integrations and checks. Show an initialization plan based on the official installed-version documentation; initialize only after authorization, then run adoption on the created manifests. Do not invent a framework version, adapter, package or script.
- Use the plan mode of `node "${CLAUDE_PLUGIN_ROOT}/harness/adopt.mjs"` to detect standalone and common shared-lockfile Astro workspace components and propose checks/CI. Verify package membership, inherited package manager/version and setupPath at the installation root, with each check scoped to its component. Complex patterns, conflicting markers, nested locks or unsupported layouts require an explicit reviewed plan; do not guess.
- Record each component's name, path, stack, agent, package manager, lockfile, Node version, actual scripts, rendering/adapter and local start command. Existing conventions take priority over generated defaults; do not replace working tooling without authorization.

## 2. `.claude/engineering-squad-astro.json` ✋
- Select execution mode: Native (all Claude) or Hybrid (Opus orchestrator, Terra High complex code, Luna Low/Medium research, Sonnet design/QA). Installer preference is ${user_config.execution_mode}; confirm the project choice rather than silently enabling Hybrid. Existing projects retain their current mode. Read docs/EXECUTION.md or the execution-mode skill. Hybrid requires Codex installed/authenticated, explicit consent to scope/source sharing and account usage. Show model IDs/effort and repair limit; run doctor without paid calls, flag blockers. Native needs no Codex. Set execution.mode in the approved config. Never change Astro output or CI based on execution mode.
- Load standard-core, stack-astro, and react-islands for React; read the config reference and project-specific standards. Start from the detected plan or the example template.
- For every component, adapt the commands to real scripts, lockfiles and working directories. Include available type checks, lint, formatting check, unit/integration tests, Astro build and configured E2E checks, in the same order as CI. Never add an empty passing script. Propose genuinely missing tools separately with reasons and dependency approval.
- Preserve configured per-file format/lint commands (arrays with {file}), start and health, audit, forbidden patterns and protectedPaths. Scope rules to each component, use existing formatters, and retain known exceptions. Consider optional subagentBuild and dependency review/deny lists; defaults preserve existing projects.
- Inspect existing CI and determine exact runtime/tool versions. For workspaces, use the real install root and scoped commands; do not duplicate unscoped checks under multiple names.
- Existing project: after approval, execute every relevant check once and record pass/fail/not-run; never regenerate a lockfile or install dependencies without permission. If the setup step fails, stop that component and explain.
- Show the proposed complete config, check results and unresolved items; wait for OK before writing. Save an approved manual plan outside the repo and use the harness `--config <path>` to generate matching CI if needed. Existing files require a reviewed merge, not an overwrite.

## 3. Project profile in `CLAUDE.md` ✋
- If `CLAUDE.md` has no `## Project profile`, add it from
  `${CLAUDE_SKILL_DIR}/templates/CLAUDE.profile.md` (keep any existing content).
- Existing project: infer every value from the code (manifests, settings classes — **names of
  variables only, never values; never open `.env` files** —, Dockerfiles, CI, git remote). New
  project: ask for what can't be inferred.
- Mark unknowns with `TODO`. Show it and wait for OK.

## 4. Repository files ✋
Propose, show and write after OK (adapting placeholders to the profile):
- `.github/workflows/ci.yml`: generate one `ci-<component>` job per component using the shared verifier copied under .claude/engineering-squad-astro-harness/verify.mjs. Preserve existing CI integration, package-manager and Node versions, exact setup/checks, concurrency, timeout, permissions and credentials settings. Use the approved literal `baseBranch` for pull requests and push events; enable manual dispatch. Do not trigger a second CI run on pushes to feature branches. Show the generated workflow and compare local/CI commands before writing. For unusual Astro workspaces, generate explicit reviewed jobs or extend the plan; do not silently assume Node-only tooling.
- `.github/workflows/claude-review.yml`: generate it with the harness using the approved `language` and `baseBranch`, even if Claude credentials are not configured. Keep the check advisory (not required); eligible PRs may fail until authentication is configured. Confirm both workflows are present in the final repository-file inventory; merge missing files in existing adoptions without overwriting local changes.
- `.github/pull_request_template.md`, `.github/dependabot.yml` (one entry per ecosystem in use +
  github-actions), `.github/CODEOWNERS` (owners from the user).
- Per component, propose a deploy template only when the profile names the target. Static hosting, SSR adapters and request-time endpoints require different deployments. Never change deployment settings or publish automatically.
- `.gitignore` entries from `templates/gitignore.txt` that are missing.
- Never overwrite an existing file without showing the diff and getting OK.

## 5. Project orchestrator and permissions ✋
- Offer explicit selection of `agent: "engineering-squad-astro:orchestrator"` in project `.claude/settings.json` or personal `.claude/settings.local.json`, independently of permission approval. Preserve a different existing agent unless the user explicitly approves replacing it. Omit the template's agent key unless the shared selection is approved. If declined, start sessions with `claude --agent engineering-squad-astro:orchestrator`. Restart after saving; never change global user settings.
Plugins can't ship permission rules. Offer to merge `templates/settings.project.json` into
`.claude/settings.json` (shared) — allow the read-only and check commands, local commits with configured identity after authorization; ask before installs, deny pushes and secret files. Show the merged result; never remove existing rules.

## 6. Recommended skills ✋
Map existing bundled guidance to the project: Astro, React islands, design system, UI/UX, GSAP, motion, SEO, accessibility, performance, browser QA and Modern Web Guidance. Show a table (skill, source/revision, why, limitations/conflicts). For a missing skill, use find-skill to locate and inspect a pinned candidate in quarantine; no download, install or script execution without approval. Do not reinstall bundled skills or override the project's rules.

## 7. Gap report (existing project)
Review the code against the core and Astro standards and produce a table: rule · complies
(yes / partial / no) · evidence (`file:line`) · effort (low / medium / high). Priorities:
committed secrets, `.gitignore`, workflows without `permissions:` or unpinned actions, lockfiles,
non-parametrized SQL, forbidden data libraries, dependency rule tool, central error handling and
envelope, current-user abstraction, auth tests, duplicated migration numbers.
Also audit static/SSR boundaries, typed props, hydration, rendered content without JS, metadata and locale, responsive layout, image sizing, effect cleanup, reduced motion, package policies and missing production/browser checks. Distinguish not verified from noncompliance. Write the non-compliances to `## Known technical debt` in `CLAUDE.md` (after OK). **Don't fix
code** in this command.

## 8. Manual setup checklist
Give the user what only a person can do (mark what you could verify as done):
1. GitHub branch protection on the base branch: PRs required, `ci-<component>` checks required.
2. Claude GitHub App (`/install-github-app`) + secret `ANTHROPIC_API_KEY` or
   `CLAUDE_CODE_OAUTH_TOKEN` for the review workflow.
3. Deploy platform settings (wait for CI, root directories, environment variables by name).
4. If there is a database, document the reviewed migrations for a human to execute; never run production migrations automatically.
5. MCP credentials as environment variables (`GITHUB_PAT` for the `github` MCP; other approved integrations) and OAuth with `/mcp` for Atlassian.
6. Node.js and package-manager versions matching the project; Node 24 is the repository CI baseline.

## Limits
Adoption never pushes, publishes, deploys or silently overwrites existing files. In unattended mode, do not bypass the explicit configuration checkpoints: return a plan and the unresolved approvals instead. The script automates the supported subset; the orchestrator remains responsible for reviewing existing files and all checkpoints.

The permissions template includes the original Core's scoped GitHub/Atlassian MCP read, ask and deny rules under this plugin's namespace. Local commits use the configured identity; remote mutations require the applicable approval and remain subject to hard guardrails.

Browser QA defaults to the bundled Playwright MCP and existing Node.js Playwright Test scripts. Do not recommend or install Python Playwright as a routine dependency. The bundled upstream webapp-testing skill is optional, explicit user-invocation only, for specific unmet automation needs.
