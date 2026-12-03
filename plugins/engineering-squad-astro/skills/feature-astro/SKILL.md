---
name: feature-astro
description: Implement an Astro feature from route and content contract through typed components, hydration, motion, verification and review.
user-invocable: false
---
# Astro feature workflow
## 1. Read and design the contract
Read the profile, component config, installed Astro version, route layout, integration/adapter config, scripts and closest existing feature. Load standard-core, standard-architecture, stack-astro and other applicable standards. Identify routes, locales, content/data ownership, props, reusable UI and design tokens, acceptance criteria, rendering and hydration choices, SEO fields, state/validation requirements and fallback without JavaScript. For SSR/API work define the server contract, permissions and data boundaries. For design and motion agree viewport targets, reference, selectors/effect ownership, cleanup and reduced motion before work.
## 2. Implement in dependency order
Write data and props contracts first, then server logic if needed, layouts and Astro components, then React islands only where interactive. Use the existing package manager, assets pipeline and styles; do not introduce dependencies or rewrite unrelated UI. Preserve semantic HTML and real links/forms. Keep secrets server-side; validate inputs at the boundary. Coordinate motion-engineer on agreed selectors and use isolated cleanup, not global trigger removal. Use existing tokens, responsive layouts and image dimensions; no-JS content stays visible. Add tests for each new behavior and regression.
## 3. Implementer verification
Run focused tests needed for your own changes when useful. Do not run the full shared check/build suite or browser matrix during parallel implementation unless the orchestrator explicitly assigns that single gate to you. The orchestrator runs integrated verification after dependent writes complete. Inspect rendered HTML/SSR only if it is required for your assigned scope; never claim a browser result from a build.

## 4. Handoff
Return the completed change, actual focused checks and remaining risks. The orchestrator owns the independent review, repair and applicable browser QA cycle once per feature. No remote publication.
