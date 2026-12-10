# Changelog

## 0.1.3
- Remove deprecated plugin-level default agent; use namespaced project/local settings or the CLI flag.
- Preserve existing agent preferences and add regression validation.

## 0.1.2
- Scope generated CI to pull requests targeting the approved base branch and pushes to that branch; retain manual dispatch and per-component jobs.
- Generate the advisory Claude Review workflow during adoption, with project language and branch filters; missing credentials remain visible rather than silently disabling review.
- Add regression coverage for both workflows.

## 0.1.1
- Align Hybrid delegation with the Core feature workflow: substitute providers for distinct tasks without adding a second verification/review/QA pipeline.
- Clarify web specialist ownership, shared evidence and preservation of existing visual direction; retain agents, skills, models and guardrails.
- Default to one additional Codex repair round per feature; preserve existing explicit settings.

## 0.1.0
- Independent Astro marketplace and specialized agents based on Engineering Squad Core.
- Core hooks plus ZIP-inspired subagent build, dependency policy and session-end hooks.
- Shared verification harness, local-only curator, Astro fixtures and CI.
- Pinned external web and motion skills with source inventory and license notices.
- Live model evaluation is manual and requires separately configured credentials.

### Workspace and permission verification
- Restore scoped Core MCP read/approval/deny permissions in the Astro namespace.
- Detect common npm/pnpm/Yarn/Bun shared workspace roots and verify per Astro app, without rewriting lockfiles during adoption.
- Add actual npm and pnpm workspace builds and a Node adapter server-island smoke test to CI.
- Make the explicitly authorized manual live evaluation execute rather than merely print its cost ceiling; absent credentials are an explicit failure.

### Optional hybrid execution
- Add per-project Native/Hybrid selection and configurable Terra/Luna routing under Opus orchestration.
- Isolate explicitly scoped Codex candidates and require Claude review/integration and real project checks.
- Add non-billable execution routing, isolation and failure tests; live account access remains an explicit diagnostic.

### Browser QA defaults
- Keep Playwright MCP and existing Node.js Playwright tests as the primary QA tools in both modes.
- Disable automatic invocation of the bundled upstream Python webapp-testing skill; preserve it for explicit optional use.
- Avoid redundant browser checks and excessive artifacts without dropping required coverage.
