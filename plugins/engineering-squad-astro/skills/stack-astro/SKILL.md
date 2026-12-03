---
name: stack-astro
description: "Astro-first implementation standard for routes, markup, rendering, content, assets, integration and verification."
user-invocable: false
---

# stack-astro

## Scope and preparation
Read the profile, installed Astro version, package manager, lockfile, Astro config, adapter, routes, content configuration, scripts and two relevant existing sections. Preserve actual versions; consult official version-matched documentation before new APIs. Do not assume Tailwind, React or GSAP exists. Prefer static output when request-time execution is not needed; use the supported adapter and rendering mode for SSR endpoints. Record public site/base/locale, deployment and browser targets from the profile.
## Architecture
- Pages own URLs and route data; layouts own document shell/head; sections compose meaningful page content; reusable UI owns primitives. Content collections validate repeated content where justified. Shared styles hold tokens; effects own motion; server modules own private operations. Use existing naming and folder conventions, not compulsory refactoring.
- For new sites, propose src/pages, src/layouts, src/components/sections, src/components/ui, src/components/seo, src/content, src/styles, src/assets and src/scripts/effects. Keep public files for unchanged assets, not processed images.
- Default to Astro components and semantic HTML. Use typed Props and explicit data contracts, no blanket any or ts-ignore. Use a small processed script for simple enhancements and React islands only for genuine stateful interaction. Prefer client:visible/idle for noncritical interaction, client:load for immediately needed controls; client:only only with a justified fallback.
- Processed component scripts are bundled by Astro; use inline scripts only when the timing/security contract requires them. For navigation lifecycle use the installed version's supported events; teardown effects and listeners before replacing DOM and initialize exactly once per page.
## Content and design
Keep headings, text, links and primary content in initial HTML. Use real links and forms. Preserve reading order, keyboard, focus and contrast. Use the existing design system; Tailwind v4 CSS-first tokens when installed, otherwise existing CSS. Do not force Tailwind or a new UI library. For animation use the existing data-effect attribute contract; markup declares targets and a separate module owns lifecycle.
Use astro:assets responsive Image/Picture where appropriate, intrinsic dimensions, meaningful alt (empty only for decorative), modern formats and correct sizes. Prioritize actual LCP, lazy offscreen media; avoid indiscriminate preloading. Prefer licensed self-hosted fonts when suitable, subset and font-display strategy. Preserve locale and stable URLs, use seo-web.
## Server boundary
Never put secrets in PUBLIC_ variables, client imports, serialized props, generated HTML or source maps. Use server-side validation and authorization for private endpoints; scope API/data rules to actual server surfaces. Respect static versus runtime rendering; do not invent a server capability on a static host.
## Acceptance
Run configured checks and build, inspect output HTML and status/metadata for affected routes, verify desktop/tablet/mobile and keyboard in production preview where possible. Exercise no-JS content and reduced motion for effects, route swaps and cleanup. Check console/network and performance evidence. Label missing checks honestly; never equate build with browser QA. Official source: https://docs.astro.build/


## Islands and hydration contract
Astro components and framework components rendered without a client directive produce HTML without loading that component's client runtime. Choose a client island only for user interaction that requires it, and state the directive and reason in the feature contract.

| Directive | Use | Required verification |
|---|---|---|
| No client directive | Static HTML including static React UI | Rendered text/links exist; no unnecessary island runtime |
| client:load | Immediately needed interactive control | Initial HTML, hydration, first interaction and keyboard |
| client:idle | Noncritical interaction once the browser is idle | Initial HTML; eventual interactivity; no urgent control delayed |
| client:visible | Below-fold interactive component | Initial HTML; hydrate when entering view; resize and navigation |
| client:media | Interaction specific to a media query | Initial HTML; no hydration before match; interaction after match |
| client:only="react" | Client-only component that cannot render on server | Justify missing SSR; provide slot="fallback"; verify loading/failure and accessible alternatives |

Client directives belong on directly imported framework components inside .astro files, not ordinary Astro components. Prefer processed Astro scripts for small enhancements where appropriate. Do not hydrate a whole page just to animate or operate a single component. Pass serializable public props, keep server imports and private data outside the client graph, preserve deterministic SSR output and handle errors. Do not assume client:only is necessary to use browser APIs; move those APIs into the correct client lifecycle.

Server islands (server:defer) are a different capability: they defer server rendering and require the supported server runtime/adapter. Use a meaningful fallback, verify actual deployment support, caching, auth and serialized data according to the installed version. Do not confuse server islands with client hydration or propose server:defer for unsupported static hosting.

For all islands test HTML with JS disabled, with JS enabled test real interaction, check page/console errors, route swap cleanup and bundle loading. Match the installed Astro/integration version against https://docs.astro.build/en/reference/directives-reference/ and the official islands guide.
