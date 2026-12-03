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
## 3. Verify
Use verify on the affected components and record actual checks. Inspect generated static HTML or SSR response as appropriate. Hand off production-preview browser QA criteria (desktop/tablet/mobile, keyboard, reduced motion, route navigation and errors) to the orchestrator's shared QA stage; do not start a separate QA pipeline. Check canonical/locale/metadata, performance and layout shifts where relevant. Do not claim a browser result from a build.
## 4. Review and handoff
Return the completed implementation and actual checks to the orchestrator. Its normal Feature flow owns independent reviewer/code-reviewer, specialist audits and QA; do not launch another review sequence. Resolve assigned blocking findings, rerun affected checks and report the exact files, contracts, checks, screenshots or measurements, decisions and pending items. No remote publication.
