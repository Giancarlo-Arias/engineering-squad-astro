# Execution profiles

Both modes use the same Astro Core, standards, guardrails, hooks, verification harness and CI. Native is the backward-compatible default. During adoption choose Native or Hybrid; switch an adopted project with /engineering-squad-astro:execution-mode native or hybrid. Check with status and doctor. Selection is per project and does not change Astro rendering or install new dependencies.

| Responsibility | Native | Hybrid |
|---|---|---|
| Orchestrator and final approval | Opus | Opus |
| Public documentation and skill search | Haiku | GPT-6 Luna Low |
| Code exploration and initial performance/accessibility research | Haiku | GPT-6 Luna Medium |
| Simple coding and design | Sonnet | Sonnet |
| Complex implementation and repairs | Sonnet | GPT-6.1 Terra High |
| Technical/security review | Opus | Opus |
| Browser QA and visual review | Sonnet | Sonnet |

Config: execution.mode = native or hybrid; implementationModel = gpt-6.1-terra; researchModel = gpt-6-luna; implementationEffort = high; researchEffort = low; auditEffort = medium; maxRepairRounds = 1 (0–2; explicit existing values remain valid). These are configurable model IDs, not a guarantee of access through every account. Missing execution preserves Native. Small or trivial tasks need not call Codex.

Hybrid prerequisites: current Codex CLI installed and authenticated through the user's approved account, supported model IDs, available quota, working OS sandbox and explicit consent to share scoped source with another provider. No API key is required by the plugin itself. Account login and model access are not implied by an existing Claude subscription. Check with codex --version, codex login status, and doctor. A real model call may consume quota; do not trigger it merely for installation/CI. See https://developers.openai.com/cookbook/examples/codex/build_iterative_repair_loops_with_codex and https://developers.openai.com/api/docs/models.

The bridge uses stdin, explicit model/effort and a temporary copy of the approved file scope. Research uses cached public search, no private source; audits use read-only. Implementation uses workspace-write and disabled shell network, never unrestricted access. It refuses known protected files, symlinks and out-of-scope candidate changes, does not apply any changes automatically, and does not expose project credentials by design. This is defense in depth, NOT an OS sandbox or secret scanner: Codex's own sandbox and configuration remain essential; do not delegate sensitive source, credentials or secrets. Claude hooks do not intercept internal Codex actions. Use a trusted CLI installation and user configuration; do not allow untrusted external MCPs, hooks or skills. Opus inspects returned files, integrates via normal Claude tools and checks the real project. Both modes use the original Core-style feature flow: implementation, integration, real checks, independent review, fixes/re-verification and applicable QA. Hybrid substitutes the provider for assigned work rather than adding a second review pipeline. If reviews, tests or QA fail, return concrete findings to the original owner and re-run affected checks. Codex repairs share one feature-wide allowance (one additional round by default; existing explicit values up to two are respected). Assign specialists distinct criteria and reuse applicable evidence; preserve baseline visual direction unless the user approves a change. Unresolved failures are not approved. No silent provider fallback, commits by Codex, push, deployment or automatic publication.

The repository tests exercise routing, arguments, candidate isolation, protected paths and error handling with a simulated CLI. They do not validate account-specific live model access. Full live hybrid evaluation needs an authenticated Claude and Codex session and quota authorization.
