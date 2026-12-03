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
6. `/engineering-squad-astro:verify` for the touched components → `reviewer` → fix 🔴/🟡 → re-verify.
7. `qa` for UI and motion; design-reviewer, motion-reviewer, accessibility-auditor, performance-auditor and seo-specialist as appropriate. `docs-writer` when contracts or usage change.
8. Report: files per component, contract, checks with real results, review verdict, pending.

## Execution routing
Use the project's execution profile before delegation. In Native retain the existing workflow. In Hybrid the Opus orchestrator routes complex implementation and repairs through codex-delegate (Terra High), public research/skill search and bounded exploration through Luna, while Sonnet owns simple changes, design and QA. Read and follow the orchestrator's execution profile and codex-delegate contract, including explicit file scope, independent verification and at most two repair rounds (configured limit). Do not skip review/QA, silently fall back or approve failing changes. Keep the existing workflow's acceptance criteria.
