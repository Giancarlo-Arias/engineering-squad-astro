---
name: browser-qa
description: "Real browser QA matrix for Astro changes."
user-invocable: false
---

# browser-qa

Read configured start/health and expected route, role and acceptance criteria. Start only needed services, prefer production preview for release evidence; store logs/screenshots outside repo and stop only owned processes. Test actual desktop/tablet/mobile, responsive overflow, links, forms, loading/error/empty/success, keyboard/focus, reduced motion, JS-disabled content, resize, scroll and client navigation/back where relevant. Inspect console/network and response status. Compare reference screenshots under equivalent viewport and data. Report route, viewport, steps, expected/actual, screenshot path, severity and verdict. Mark unavailable browser/tool/credential checks not run; never modify production code to pass QA.

## Tool selection
Use Playwright MCP first and existing project Playwright Test scripts (Node.js) for repeatable regression checks. Use focused snapshots and screenshots; do not repeat equivalent checks in another runner. Python webapp-testing is an optional explicit user command, not an automatic dependency or fallback. If normal browser tools cannot verify a criterion, report it and ask before using that optional skill. Keep required coverage unchanged.
