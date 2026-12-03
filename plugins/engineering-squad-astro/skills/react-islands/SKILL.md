---
name: react-islands
description: "React within Astro, not a standalone SPA or Next.js pack."
user-invocable: false
---

# react-islands

Inspect island boundaries, installed React integration and hydration directives. Define typed serializable props, stable IDs/keys and server-rendered fallback. Select hydration according to interaction urgency; keep static content in Astro. Do not access browser globals during server render, leak private imports or create hydration mismatch. Use local state first, derive values during render, keep effect dependencies correct and cleanup subscriptions/async/animation work on unmount. Reuse project UI primitives; implement accessible labels, keyboard/focus and pending/error/empty/success states. Use React Best Practices on demand, excluding RSC/Next-specific rules. Verify user behavior, initial HTML, hydration and bundle impact. Do not install React or a state library without approval.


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
