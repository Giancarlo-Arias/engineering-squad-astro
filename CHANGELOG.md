# Changelog

## Unreleased
- Unify Native and Hybrid implementation, verification, independent review and QA in one feature-owned lifecycle; avoid duplicate checks during parallel implementation.
- Add a scratchpad feature ledger with real integrated checks, ordered gates and feature-wide repair budget; preserve candidate isolation and safety hooks.
- Limit repeated specialist audits and verbose handoffs; retain standalone audit and verification commands.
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
