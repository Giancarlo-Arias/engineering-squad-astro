# Engineering Squad Astro — Creative Web Engineering

*[Leer en español](README.es.md)*

[![Validate](https://github.com/Giancarlo-Arias/engineering-squad-astro/actions/workflows/validate.yml/badge.svg?branch=main)](https://github.com/Giancarlo-Arias/engineering-squad-astro/actions/workflows/validate.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Engineering Squad Astro turns [Claude Code](https://claude.com/claude-code) into an **Astro-first creative web engineering team with a written standard**: an orchestrator that plans and delegates, specialists for design, frontend development and motion graphics, independent reviewers, security, technical SEO and real-browser QA — backed by executable hooks and a shared verification harness.

Built on the architecture of [Engineering Squad](https://github.com/Giancarlo-Arias/engineering-squad), by Giancarlo Arias. This edition is a **standalone marketplace and plugin**. It does not require the Core plugin or install unrelated backend/mobile packs.

```text
                          ┌─────────────────────┐
 Request ───────────────▶ │     orchestrator    │
                          │  profile + contract │
                          └──────────┬──────────┘
           ┌──────────────┬──────────┴──────────┬──────────────┐
           ▼              ▼                     ▼              ▼
      Astro / React   UI/UX design         Motion / 3D       SEO
           └──────────────┴──────────┬──────────┴──────────────┘
                                     │
       Documentation researcher ◀── uncertainty ──▶ skill curator
                                     │
                                     ▼
                    Shared harness / verify
                 .claude/engineering-squad-astro.json
                                     ▼
           Code review  ·  Security  ·  Design review
                                     ▼
             Browser QA  ·  Accessibility  ·  Performance
                                     ▼
                      Local commit + report
                                     ▼
                  Human push / GitHub Actions
```

## Why use it

- **Astro first.** HTML-first rendering, typed components, selective hydration, content architecture, responsive media and modern CSS. React is used when an interactive island needs it.
- **Creative web engineering.** Combine art direction, UI/UX, GSAP timelines, ScrollTrigger, Motion, SVG, Canvas, Three.js and reference-based animation recreation with accessibility and performance.
- **Limits in code, not only in prompts.** Guardrail hooks inspect commands and sensitive access. Agents may commit locally using the existing Git identity, but do not publish automatically.
- **One source of truth for checks.** The project configuration drives the shared verifier and generated CI. Existing projects retain their own package manager and conventions.
- **Contract first, then parallel work.** The orchestrator assigns independent tasks with explicit implementation boundaries. Small changes need not launch every specialist.
- **Evidence instead of invented APIs.** A Haiku documentation researcher checks official sources and installed versions; a separate Haiku skill curator investigates external skills.
- **Independent review and browser QA.** Code, design, security, accessibility and performance are checked separately when relevant. Report checks that actually ran.
- **Your language.** English, Spanish or Portuguese response language; skills load on demand.

## What's inside

| Component | Contents |
|---|---|
| Plugin | `engineering-squad-astro`, version 0.1.0 |
| Agents | 20 specialized agent definitions |
| Skills | 72 skill definitions, including commands, standards, and selected upstream integrations |
| Hooks | 7 scripts with hook-specific responsibilities, plus shared utilities |
| Harness | Project adoption, verification and static skill inspection |
| Metrics | Local reports and anonymous export |
| Evals and curator | Reference cases, hidden tests, local improvement workflow |
| Automation | Validation on pushes/PRs, manual packaging and optional live evaluation |

### Agents

| Agent | Model | Responsibility |
|---|---|---|
| `orchestrator` | Opus | Plans, routes tasks, coordinates independent work and verification. |
| `astro-engineer` | Sonnet | Astro routes, layouts, islands, rendering and content. |
| `react-engineer` | Sonnet | React islands, state and interactive components. |
| `design-engineer` | Sonnet | Art direction, visual design and responsive systems. |
| `motion-engineer` | Sonnet | GSAP, ScrollTrigger, Motion, Lenis and animation lifecycle. |
| `motion-reviewer` | Sonnet | Independent motion and lifecycle review. |
| `creative-developer` | Sonnet | Three.js, WebGL, canvas, SVG and creative coding. |
| `seo-specialist` | Sonnet | Technical SEO, i18n, structured data, AEO/GEO. |
| `developer` | Sonnet | General web implementation. |
| `reviewer` · `code-reviewer` | Sonnet / Opus | Independent code and standards review. |
| `design-reviewer` | Sonnet | Visual fidelity, layout and motion review. |
| `security` | Opus | Security and dependency risk review. |
| `performance-auditor` | Haiku | Measure performance and prioritize fixes. |
| `accessibility-auditor` | Haiku | Accessibility and keyboard audit. |
| `documentation-researcher` | Haiku | Research official documentation for the installed version. |
| `skill-curator` | Haiku | Discover and inspect external skills. |
| `qa` | Sonnet | Browser QA and responsive regression checks. |
| `docs-writer` | — | Documentation and technical handoff. |
| `legacy-analyst` | Sonnet | Surveys existing web systems for migration to Astro. |

Model entries marked — use the configuration of the inherited agent definition; inspect the source for details.

### Skills and standards

| Area | Included guidance |
|---|---|
| Astro and frontend | stack-astro, react-islands, modern-platform, Tailwind design system |
| Design | Impeccable, Taste, UI/UX Pro Max, Frontend Design, Emil Design Engineering, shadcn |
| Motion | Eight official GSAP skills, Emil animation skills, creative-motion, Reanimate |
| Creative graphics | SVG, Canvas, Three.js, WebGL and motion engineering |
| Quality | SEO, accessibility, performance, visual references, browser QA; Webapp Testing (optional, explicit invocation) |
| Modern web | Google Modern Web Guidance; Vercel React Best Practices and a Web Interface Guidelines integration |
| Standards | Core, architecture, API, testing, security, GitHub |

The exact upstream revisions, licenses and distribution scope are documented in [skills-sources.json](skills-sources.json) and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). Motion AI Kit and Remotion are documentation-based integrations, not bundled upstream skill packages. Some included skills require additional approved tools or dependencies. Third-party tools are not automatically installed by the team.

### Commands

Run these inside Claude Code. Pass your request or target after the relevant command.

| Command | What it does |
|---|---|
| `/engineering-squad-astro:adopt` | Inspect an existing Astro project; propose its profile, shared verification config, permissions and CI. |
| `/engineering-squad-astro:feature` | Define the contract, implement with specialists, verify, review and test. |
| `/engineering-squad-astro:landing` | Build an Astro landing page with art direction, SEO and responsive QA. |
| `/engineering-squad-astro:redesign` | Improve an existing UI without unrelated changes. |
| `/engineering-squad-astro:section` | Build or refine a focused page section. |
| `/engineering-squad-astro:motion` | Implement and verify accessible motion and scroll sequences. |
| `/engineering-squad-astro:design-audit` | Review visual quality and reference fidelity. |
| `/engineering-squad-astro:seo` | Audit metadata, rendered HTML, localization and structured data. |
| `/engineering-squad-astro:performance` | Measure and optimize runtime and loading performance. |
| `/engineering-squad-astro:verify` | Run the configured project checks through the shared harness. |
| `/engineering-squad-astro:review` · `/engineering-squad-astro:deep-review` | Review standard compliance and technical correctness. |
| `/engineering-squad-astro:security-audit` | Audit application and dependency security. |
| `/engineering-squad-astro:ticket` | Implement a ticket against its acceptance criteria. |
| `/engineering-squad-astro:review-pr` | Independent PR review and local summary. |
| `/engineering-squad-astro:analyze-system` | Survey an existing system for migration to Astro. |
| `/engineering-squad-astro:migration` | Write a migration for an existing server module; never execute it. |
| `/engineering-squad-astro:commit` | Create a local commit and report identity, message, hash and checks. |
| `/engineering-squad-astro:pr` | Prepare a pull request description locally. |
| `/engineering-squad-astro:run` · `/engineering-squad-astro:qa` | Start configured services locally; test user flows in a browser. |
| `/engineering-squad-astro:deploy-check` | Check deployment readiness without deploying. |
| `/engineering-squad-astro:find-skill` | Discover and audit skills before approved installation. |
| `/engineering-squad-astro:doctor` | Diagnose plugin, hooks, tools and project configuration. |
| `/engineering-squad-astro:report` | Summarize local metrics and propose targeted improvements. |

### Hooks

| Hook | Event | Responsibility |
|---|---|---|
| `session-context` | `SessionStart` | Loads branch, status, project profile and configuration. |
| `guard` | `PreToolUse` | Checks commands and sensitive file access; blocks pushes, secret exposure and other prohibited operations. |
| `dependency-policy` | `PreToolUse` | Enforces the optional project dependency deny/review lists. |
| `usage` | `PreToolUse · UserPromptSubmit · SessionEnd` | Records agent, skill and command names and session lifecycle locally. |
| `format` | `PostToolUse` | Runs applicable configured formatting/lint checks after edits. |
| `stop-check` | `Stop` | Checks added lines for forbidden patterns before completion. |
| `verify-build` | `SubagentStop` | Optional local Astro check/build for changed components; does not install missing tools. |

The original Core hook architecture is complemented by Astro build verification, dependency policy and session-end tracking inspired by the supplied Astro configuration. See [docs/HOOKS.md](docs/HOOKS.md). The optional subagent build hook is enabled through the project configuration; it is not enabled by default.

## Islands and hydration

Astro and React without a `client:*` directive render static HTML without hydrating the component. Use `client:load` for immediate interaction, `client:idle` for noncritical interaction, `client:visible` below the fold, `client:media` for a breakpoint, and `client:only` only with justification and fallback. `server:defer` is a server island and needs a compatible runtime. The orchestrator requires an explicit hydration decision and QA of HTML without JS, real interaction and navigation.

## Execution modes

The same Core supports **Claude Native** (default) and **Claude + Codex Hybrid**. Opus always orchestrates; in Hybrid Terra High implements complex changes and repairs, Luna Low/Medium researches and explores, and Sonnet retains design, simple changes and QA. Choose during installation/adoption, or use `/engineering-squad-astro:execution-mode hybrid`, `native` or `status`. Hybrid requires an authenticated Codex CLI; project model IDs are configurable and live access depends on your account. No silent mode changes or automatic publication. See [Execution profiles](docs/EXECUTION.md).

## Install

Requirements: Claude Code, Node.js compatible with your Astro version (24 proposed if no runtime is pinned), Git, and the package manager used by your Astro project. Playwright MCP and existing Node.js Playwright Test scripts are the default QA tools. Python-based Webapp Testing is optional and explicitly user-invoked only; do not install Python Playwright for normal QA.

```text
/plugin marketplace add Giancarlo-Arias/engineering-squad-astro
/plugin install engineering-squad-astro@engineering-squad-astro
```

Choose the response language when configuring the plugin. Then open your Astro project in Claude Code:

```text
/engineering-squad-astro:adopt
/engineering-squad-astro:doctor
/engineering-squad-astro:verify
```

`adopt` detects independent Astro projects and proposes configuration, profile, CI, permissions and review. `adopt new` guides approved initialization. Common shared workspaces are detected automatically (root lockfile, per-app checks); complex or ambiguous layouts require an explicit reviewed plan. Existing files are never silently overwritten.

For everyday work:

```text
/engineering-squad-astro:landing Create a responsive product landing page
/engineering-squad-astro:motion Add a scroll-driven product story
/engineering-squad-astro:seo Audit technical SEO
/engineering-squad-astro:verify
```

See [Getting started](docs/GETTING-STARTED.md), [Configuration](docs/CONFIG.md) and [Plugin layout](docs/PACK-SPEC.md).

## MCP servers

| Server | Setup |
|---|---|
| Playwright | Bundled MCP configuration, launched through npx; browser dependencies may be required |
| GitHub | Optional MCP with GITHUB_PAT; read-only gh fallback |
| Atlassian | Optional MCP; OAuth through /mcp |

## Harness and CI/CD

The project file `.claude/engineering-squad-astro.json` declares components, working directories, setup, checks, formatting, linting and optional start commands. The adopted project's CI uses the copied verifier and the same configured checks as local verification. A missing script or tool is reported rather than treated as a successful check.

| Workflow | Trigger | Purpose |
|---|---|---|
| Validate | Push, PR, manual | Repository tests, UI/UX search smoke check and Claude plugin validation; no Anthropic API key required |
| Package candidate | Manual | Validate and produce a ZIP artifact without deploying |
| Live model evaluation | Manual confirmation | Run an evaluation with a configured Anthropic API key; may incur cost |

Run the repository checks locally:

```bash
node scripts/check.mjs
node evals/run.mjs --dry-run
```

The latter checks fixture/reference validity without a live model. The automated CI is not a substitute for live agent evaluation or browser testing of your own website. Project deployment is a separate human-controlled workflow.

## Unattended mode

```bash
export ENGINEERING_SQUAD_ASTRO_UNATTENDED=1
claude -p "/engineering-squad-astro:ticket #42"
```

Unlike the general Engineering Squad Core, the Astro edition **does not allow automatic push in unattended mode**. Approval requests become denials, and the agent reports decisions, checks, changed files and any local commit. A human handles remote publication. Use a disposable or appropriately sandboxed environment for unattended execution.

## Metrics

Local events are stored in `.claude/engineering-squad-astro/metrics.jsonl`. They record guard decisions, stop-check findings, formatting/lint outcomes and agent/skill/command usage, not prompt content, source code or secret values.

```text
/engineering-squad-astro:report
/engineering-squad-astro:report 30 anonymous
```

Anonymous reports can be reviewed before sharing with the maintainer. Disable metrics with `"metrics": false` in project config or `ENGINEERING_SQUAD_ASTRO_METRICS=off`.

## Evals and curator

The [evaluation runner](evals/README.md) includes reference tasks for slug generation, secret/push judgment and Astro content visibility without JavaScript. It compares results against checks and hidden expectations. Live evaluations require credentials and a budget.

The [curator](curator/README.md) reads anonymous reports, proposes bounded changes in isolated worktrees, compares evaluations and retains improved candidates locally. It does not automatically publish a branch. This is distinct from the skill-curator agent, which investigates upstream skills and their dependencies before installation approval.

## Security model

- Guardrails and project permissions are complementary layers; hooks are not a sandbox.
- Local commits use the existing configured Git identity. The agent reports the message, hash, author, changed files, checks and limitations.
- Pushes, releases and deployments are human-controlled. Unattended operation does not remove these limits.
- External skills are selected at pinned revisions with their respective notices. Script execution and installation require approval; inspect unknown or changing dependencies before use.
- Keep credentials outside source control. No private configuration from the supplied ZIP is distributed.

## License

MIT for the original project code — see [LICENSE](LICENSE).

Third-party skills retain their respective terms. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

**Maintainer:** [Giancarlo Arias](https://github.com/Giancarlo-Arias).

### Feature execution lifecycle
Native and Hybrid use one orchestrator-owned cycle: completed implementations → scoped integration → configured checks → independent review → applicable browser QA. Use the scratchpad `harness/feature-flow.mjs` ledger for multi-agent/Hybrid implementation, with the existing `execution.maxRepairRounds` budget across the entire feature. Implementers may run focused tests, but do not duplicate the shared suite. Reviewers consume actual check evidence. A repair returns to the responsible implementer and invalidates affected evidence. The ledger enforces its gate order and repair count when used; agents still own honest evidence, scope and concurrent-edit detection. See the feature skill. Safety hooks and standalone audits remain unchanged.
