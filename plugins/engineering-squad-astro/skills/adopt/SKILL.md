---
name: adopt
description: "Adopt a new or existing Astro project and its verification config."
---

Detect package manager, lockfile, Astro dependency and config, static/SSR mode, integrations, scripts and existing CI. Read the profile. Run node "$CLAUDE_PLUGIN_ROOT/harness/adopt.mjs" in plan mode; show proposed config and generated CI. Use --write only after approval; never overwrite silently. Shared config for local and CI. No install or deploy automatically. Note absent scripts and manual setup.

After approval, create CLAUDE.md from the profile template if missing and merge the project settings template without overwriting existing policy. Review whether to enable subagentBuild (runs local Astro CLI checks/build without dependency installation) and dependencies.denied / dependencies.review; default off/empty to preserve existing projects.
