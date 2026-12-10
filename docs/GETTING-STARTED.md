# Getting started

## 1. Installation
Install Claude Code, Git and a Node runtime compatible with the Astro project (repository CI uses Node 24). Use the actual package manager declared by the project. In Claude Code:
```text
/plugin marketplace add Giancarlo-Arias/engineering-squad-astro
/plugin install engineering-squad-astro@engineering-squad-astro
```

Start the orchestrator with `claude --agent engineering-squad-astro:orchestrator` from the project directory. During adoption, approve the namespaced `"agent": "engineering-squad-astro:orchestrator"` in `.claude/settings.json` (shared) or `.claude/settings.local.json` (personal) to start future sessions with plain `claude`. Existing projects should merge this key without replacing other settings. The plugin no longer selects a default agent.
Choose English, Español or Português. Restart the session to see the session-context hook. The marketplace is independent; no Core or backend/mobile packs required. For updates use Claude Code's marketplace update controls and restart the session.

## 2. Adoption
Open the Astro repository, not its parent folder. Run /engineering-squad-astro:adopt. For a new project use adopt new: approve the framework initialization plan first. The harness does not create a new Astro app itself.
The command has eight checkpoints: detect Astro units and tools; propose config and real checks; create/merge the project profile; generate/merge CI, optional Claude Review, PR template, dependabot, CODEOWNERS and ignore rules; merge permissions; map bundled skills and inspect missing ones; report evidence-based technical debt; report manual setup.
The harness plan is read-only. With approval it can create absent config, CI and verifier. Common shared workspaces are detected; ambiguous or complex layouts require an explicit reviewed configuration; existing files require a reviewed merge. Never overwrite a working configuration.
Run /engineering-squad-astro:doctor, then /engineering-squad-astro:verify. Report failures and missing dependencies separately. A project build does not prove browser behavior.

## 3. Daily workflow
| Task | Command |
|---|---|
| Build a feature | /engineering-squad-astro:feature |
| Landing or redesign | /engineering-squad-astro:landing or :redesign |
| One section | /engineering-squad-astro:section |
| Scroll animation | /engineering-squad-astro:motion |
| Review visual quality | /engineering-squad-astro:design-audit |
| Audit SEO/performance | /engineering-squad-astro:seo or :performance |
| Issue/ticket | /engineering-squad-astro:ticket |
| Verify | /engineering-squad-astro:verify |
| Review | /engineering-squad-astro:review or :deep-review |
| Browser flow | /engineering-squad-astro:qa |
| Local commit | /engineering-squad-astro:commit |
| PR description | /engineering-squad-astro:pr |
| Existing PR review | /engineering-squad-astro:review-pr |
| Deploy readiness | /engineering-squad-astro:deploy-check |
| Local metrics | /engineering-squad-astro:report |

Agents can prepare local commits after authorization, using the existing Git identity. A human performs push, PR publication, release and deployment.

## 4. Optional integrations
GitHub MCP uses GITHUB_PAT from the process environment; fine-grained, limited repository access. Without it use authenticated gh for read-only work. Atlassian MCP needs OAuth through /mcp; optional. Playwright MCP is bundled through npx and may require browser/runtime setup. Never paste credentials into repository files or chat. Use OS credential management/environment configuration and restart Claude Code. The optional Claude Review workflow requires the Claude GitHub App and a configured ANTHROPIC_API_KEY or CLAUDE_CODE_OAUTH_TOKEN; ordinary repository CI does not.
Some bundled design skills have Python/CLI or asset setup dependencies. Read their pinned source notices and approve acquisition/execution; no automatic install. The Modern Web Guidance skill retrieves guidance on demand.

## 5. Troubleshooting
- No session context: restart after plugin installation and run doctor.
- Missing config: adopt from the correct Astro root; inspect lockfiles and packageManager conflicts. Review the detected workspace membership and setup root; only unsupported or ambiguous layouts need an explicit plan.
- Existing CI: compare checks and manually merge rather than deleting existing files.
- Hook deny: inspect the reason; never bypass it. Report false positives with redacted evidence.
- Missing script or failed setup: use the real project tools and fix the cause with approval; never regenerate the lockfile silently.
- Browser unavailable: report QA not run. Do not substitute source inspection for visual proof.
- GitHub/Atlassian not authenticated: normal if optional; use available read-only alternatives.
- Live eval: use dry-run first; real calls require credentials and a budget.

See CONFIG.md for fields, HOOKS.md for boundaries, and PACK-SPEC.md for maintenance.

Choose Native or Hybrid at adoption; existing projects can use `/engineering-squad-astro:execution-mode hybrid` or `native`. Hybrid requires installed, authenticated Codex CLI and user consent to scoped source sharing. Run doctor; native mode has no Codex dependency. See [Execution profiles](EXECUTION.md).

Browser QA uses Playwright MCP first and existing Node.js Playwright Test scripts for regression tests. Python Webapp Testing remains an explicit optional skill (`/engineering-squad-astro:webapp-testing`); do not install its Python dependencies or invoke it routinely. Avoid duplicating checks and keep the required evidence.
