---
name: verify
description: "Run shared checks and report real results."
---

Read .claude/engineering-squad-astro.json and use node "$CLAUDE_PLUGIN_ROOT/harness/verify.mjs". Use --setup only when approved. Run all configured checks, report pass/fail/not-run; continue after a failing check. Compare CI. Do not infer build or browser success.
