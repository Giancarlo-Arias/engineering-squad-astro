# Project configuration

The file `.claude/engineering-squad-astro.json` is the shared machine-facing contract for an Astro project. Human-facing project facts live in the Project profile of CLAUDE.md. The hooks and shared verifier read the config; the adopted CI invokes the same verifier.

## Example
```json
{
  "version": 1,
  "language": "Español",
  "baseBranch": "main",
  "components": [{
    "name": "web",
    "path": ".",
    "stack": "astro",
    "agent": "engineering-squad-astro:astro-engineer",
    "packageManager": "pnpm",
    "packageManagerVersion": "10",
    "nodeVersion": "22",
    "lockfile": "pnpm-lock.yaml",
    "setup": "pnpm install --frozen-lockfile",
    "checks": [
      {"name": "check", "run": "pnpm run check"},
      {"name": "build", "run": "pnpm run build"}
    ],
    "format": [],
    "lint": [],
    "start": {"run": "pnpm run dev", "port": 4321, "health": "http://localhost:4321/"}
  }],
  "forbidden": [],
  "protectedPaths": [],
  "stopCheck": true,
  "builtinPatterns": true,
  "subagentBuild": false,
  "dependencies": {"denied": [], "review": []},
  "metrics": true
}
```
This is an example, not a mandated runtime version. Adopt inspects the project; use its actual lockfile and scripts. Never invent a passing script to fill a missing check.

## Field reference
| Field | Meaning |
|---|---|
| version | Configuration schema revision, currently 1 |
| language | Optional project language override |
| baseBranch | Literal PR target and push CI branch (default main); approve the actual default branch |
| components[].name | Unique CI-safe identifier; job ci-name |
| components[].path | Existing project-relative component directory; verifier resolves symlinks and rejects paths outside project |
| components[].stack / agent | Astro and configured Astro specialist |
| packageManager / packageManagerVersion | npm, pnpm, yarn or bun; version when known, review defaults |
| nodeVersion / nodeVersionFile | Runtime version or repository-relative .nvmrc/.node-version; review engine ranges |
| lockfile | Repository-relative lockfile |
| setupPath | Optional separate project-relative install directory for an approved workspace |
| setup | Approved frozen dependency installation command; runs only with --setup |
| checks | Ordered objects with unique name and actual shell command; run from component directory |
| format / lint | Per-file glob and argv array (no shell), with {file} placeholder; relative to component path |
| start | Local start command, port and health URL |
| audit | Optional approved read-only dependency audit command |
| forbidden | Additional stop-check entries with glob, pattern (JS regex), message and optional tests/flags |
| protectedPaths | Extra protected path globs |
| stopCheck / builtinPatterns | Configure stop-check pattern behavior; changes require a human review |
| subagentBuild | Optional local Astro CLI verification on changed components; false by default |
| dependencies.denied / review | Project-specific deny/review package lists, empty by default |
| metrics | Local metrics recording, false to disable |

## Adoption and CI
Run the plugin harness adopt.mjs with no flags for a proposed config and workflow. It detects independent Astro manifests and common shared workspaces declared in package.json (npm/Yarn/Bun) or a simple pnpm-workspace.yaml packages block. Each matched Astro package uses the owning workspace lockfile and setupPath, with checks run in its own directory. Common *, **, ? and exclusion patterns are supported; complex glob/YAML syntax, missing or conflicting lockfiles and ambiguous layouts require a reviewed explicit plan via --config <path>. The CLI --write creates the config, CI, copied verifier and advisory Claude Review workflow; it refuses existing targets. The adopt skill handles profile, permissions and repository-file merge checkpoints separately. Keep existing CI if it already represents the approved checks; show drift.

CI runs for PRs targeting baseBranch, pushes to baseBranch, and manual dispatch, not feature-branch pushes. Claude Review runs on eligible PRs targeting baseBranch and stays non-required; without authentication the check may fail. Draft, fork and Dependabot PRs are skipped. Existing adoptions should merge the corrected workflows without overwriting unrelated settings. Docker smoke checks are separate and only appropriate for an existing, reviewed container setup.

Every generated ci-name job invokes the copied verifier with --setup --component name. For local verification use the same copied file without --setup unless installation is approved. --component can be repeated; no scope means all components. A failed setup skips subsequent checks in that component; a failed check does not stop the remaining checks. Exit code is nonzero for failed/skipped checks. Identical local setup commands at the same resolved path are reused in one invocation; CI jobs run independently.

## Format, checks and start
Use real scripts from the package manifest and CI, not guesses. Per-file formatter/linter arrays should be fast and use the installed binary. A missing formatter is not a successful formatting check. Existing format/lint configuration must be preserved. For multiple dev servers declare explicit distinct ports and health URLs; do not kill unrelated processes. Browser QA is separate from build checks. Use production preview for performance and visual release verification when available.

## Security and metrics
Treat config as executable project policy, review setup/check commands before running, and never accept untrusted changes that weaken the guard. ProtectedPaths and pattern exceptions do not grant permission to read secrets or publish. Hooks are not a sandbox. Metrics record names/counts locally, not prompts or source; disable with metrics:false or ENGINEERING_SQUAD_ASTRO_METRICS=off. See HOOKS.md and the README security model.

## Shared workspace example
An npm or pnpm root declaring apps/* with apps/web and apps/docs has two CI jobs. Both components share setupPath: "." and the root lockfile, while path is apps/web or apps/docs. Local verification installs once per unique setup command/root. CI installs separately per job. Independently locked sites that are not members retain their own setupPath. Preserve the real workspace declarations; do not create nested lockfiles to bypass detection.
