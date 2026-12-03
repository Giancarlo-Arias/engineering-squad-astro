---
name: verify
description: Run every check of the project's components (the same commands as CI, from .claude/engineering-squad-astro.json) and report a results table. Works for any language.
argument-hint: '[component name …]  (empty = all components)'
---

Verify the project. Scope: **$ARGUMENTS** (empty = every component).

1. Read .claude/engineering-squad-astro.json. If absent, propose adopt; inspect actual manifest commands and label any manual fallback as such.
2. Use the copied shared verifier at .claude/engineering-squad-astro-harness/verify.mjs when present (same as CI), otherwise the plugin's harness/verify.mjs. For a component scope pass --component <name> (repeatable). Use --setup only after dependency installation has been approved. Compare the copied verifier against the plugin version and report drift.
3. Setup failure blocks subsequent checks for that component; do not regenerate lockfiles without approval. Run all configured checks in order and report failures, skipped and unavailable checks; do not stop after the first failed check. Review shell commands and their working directories first.
4. Compare CI jobs, package-manager/runtime setup and selected component configuration. Report mismatches. A successful build is not browser QA; real visual/interaction checks belong to qa and the relevant auditors.

Report a table: component · check · result (OK / FAIL) · tests passed/failed (if any) · first
relevant error line. If something fails, analyze the likely cause, but **don't fix it** unless
the user asks.
