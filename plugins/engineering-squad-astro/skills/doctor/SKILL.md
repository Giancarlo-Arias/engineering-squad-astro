---
name: doctor
description: Diagnose the engineering-squad-astro setup on this machine and repo — required tools, hooks working, engineering-squad-astro.json valid and its commands available, profile completeness, installed packs vs stacks, MCP credentials present, CI and review workflows. Read-only.
disable-model-invocation: true
---

Diagnose the engineering-squad-astro setup. **Read-only**: don't install, change or create anything; only report
and propose fixes.

1. **Tools:** `node --version` (≥ 18, hooks need it), `git --version`, `gh --version` +
   `gh auth status` (optional), and the tools each component needs (first word of its `setup` and
   `checks` commands: `uv`, `npm`, `dotnet`, `./mvnw`/`java`, `go`, `cargo`…).
2. **Hooks:** confirm the session-context information appeared at session start. Then run the
   guard hook on a harmless and a forbidden sample by piping JSON to it:
   `echo '{"tool_name":"Bash","tool_input":{"command":"git push"}}' | ENGINEERING_SQUAD_ASTRO_METRICS=off node "${CLAUDE_PLUGIN_ROOT}/hooks/scripts/guard.mjs"`
   must print a `deny` decision; the same with `git status` must print nothing. Keep
   `ENGINEERING_SQUAD_ASTRO_METRICS=off` (in PowerShell: `$env:ENGINEERING_SQUAD_ASTRO_METRICS='off'` first, then remove it)
   so the sample block isn't counted in the metrics. **Metrics:** on or off (`"metrics"` in the
   config, `ENGINEERING_SQUAD_ASTRO_METRICS`), and the size and date range of `.claude/engineering-squad-astro/metrics.jsonl`
   if it exists.
3. **Config:** `.claude/engineering-squad-astro.json` parses; every component path exists; every
   `forbidden[].pattern` compiles as a JavaScript regex; `format`/`lint` entries are arrays whose
   first element is an available command.
4. **Profile:** `CLAUDE.md` has `## Project profile`; count `TODO`/`<placeholder>` values.
5. **Agents/skills:** verify each component's configured agent and relevant standards exist. Confirm stack-astro, react-islands, bundled skill references and shared verifier; inspect optional build/dependency hook settings. Report missing upstream tools and scripts, not automatic installs.
6. **MCP:** which engineering-squad-astro MCP servers are connected (`/mcp` shows them); for `github`, whether the
   `GITHUB_PAT` environment variable is set (check existence only — **never print it**). `github` and
   `atlassian` are optional: report a missing `GITHUB_PAT` or pending Atlassian OAuth as ⚠️ (not ❌) and
   say the `gh` CLI is used instead.
7. **GitHub:** `.github/workflows/ci.yml` has one `ci-<name>` job per component with the shared verifier scoped to its component, with the same
   setup and checks; `claude-review.yml` exists and pins the action by SHA.

Report a checklist: item · status (✅ / ⚠️ / ❌) · fix.

8. Astro checks: confirm actual package-manager version, lockfile, Astro config and adapter, supported scripts, working directories and production preview/browser capability. Flag missing required checks, ambiguous workspaces and mismatches between copied and plugin verifier. Optional Claude review requires credentials only if enabled. No API key is needed for ordinary local/CI checks.

9. Execution: run `node "${CLAUDE_PLUGIN_ROOT}/harness/execution.mjs" doctor`. Native does not require Codex. Hybrid checks the CLI and login without model requests; actual Terra/Luna access remains unverified until an authorized invocation. Report the mode, IDs and readiness; never install/login or switch mode automatically.
