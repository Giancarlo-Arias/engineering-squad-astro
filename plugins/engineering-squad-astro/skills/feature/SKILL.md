---
name: feature
description: Build a feature across one or more components — fix the contract, delegate each component to its stack agent in parallel, verify, review and QA. Works for Astro, React islands and supporting web modules.
argument-hint: '<FeatureName> <short description>'
disable-model-invocation: true
---

Build the feature: **$ARGUMENTS**

1. Read the profile and `.claude/engineering-squad-astro.json`. Decide which components the feature touches.
2. Explore the closest existing feature in each component and list the files to create/change
   per layer.
3. Establish the **contract** before parallel work: route/locale, content, props, rendering/hydration, design references and responsive behavior, motion selector/lifecycle and acceptance criteria. For server APIs also define endpoint, method, DTOs, envelope, error codes, permissions and migrations.
4. Show the plan (files per component, contract, migrations, tests) and **wait for OK**. In
   unattended mode (stated in the session context) don't wait: keep the plan in the final report
   and record every choice you made under **Decisions taken**.
5. Implement: for each component launch its `agent` (from engineering-squad-astro.json) in parallel with the
   contract, the reference feature, and the instruction to load feature-astro for Astro work and relevant standards for supporting web modules. Migration scripts are written first and never
   executed.
6. Wait for all dependent implementers; integrate scoped changes. Follow the orchestrator's single feature flow: integrated checks → independent review → applicable consolidated QA. Repair only concrete failures, within the same feature-wide budget. Do not duplicate checks inside implementer, review or QA handoffs.
7. `docs-writer` when contracts or usage change. Report files, actual checks, review/QA verdict and blockers.

## Execution routing
Use the project's execution profile before delegation. In Native retain the existing workflow. In Hybrid the Opus orchestrator routes complex implementation and repairs through codex-delegate (Terra High), public research/skill search and bounded exploration through Luna, while Sonnet owns simple changes, design and QA. Read and follow the orchestrator's execution profile and codex-delegate contract, including explicit file scope, independent verification and at most two repair rounds (configured limit). Do not skip review/QA, silently fall back or approve failing changes. Keep the existing workflow's acceptance criteria.

## Feature ledger (multi-agent or Hybrid implementation)
Use one file outside the repository in the session scratchpad. All commands run from the adopted project root. Invoke via `node "${CLAUDE_PLUGIN_ROOT}/harness/feature-flow.mjs" <ledger> <action> [arguments]`.
- `start [--qa] [component ...]`: once per feature, after reviewing approved checks; --qa for user-visible or browser-dependent work. Empty component scope means all. Resume via status, never recreate a ledger to reset repairs.
- `integrated`: only after all dependent writes have completed and scoped diffs are inspected and integrated.
- `verify`: runs actual configured commands once for this revision. A second call without new writes is rejected. Failure moves to failed, not review. Keep command output in scratchpad when large.
- `review pass|fail <evidence>`: independent review verdict; security review included where required. Evidence is an artifact path or concise finding summary.
- `qa pass|fail|skip <evidence>`: after review passes; skip is allowed only when QA was not required. Unavailable required QA is a blocker, not a pass.
- `repair <reason>`: only after failure; consumes one feature-wide repair round and returns to implementing. After repair, integrate and verify again; recheck review/QA criteria invalidated by the change, retaining unaffected evidence.
- `block <reason>`: unresolved blocker; `status`: inspect current state.
The ledger sequences gates and counts repairs; it does not independently inspect edits, reviewer truthfulness or browser artifacts. Do not modify sources after integration except through a recorded repair. If user/concurrent edits invalidate the revision, record the blocker and reconcile rather than reusing stale evidence. A directly requested standalone audit or verify need not create a feature ledger.
