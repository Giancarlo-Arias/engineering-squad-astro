---
name: web-performance
description: "Production performance, assets, hydration, CWV and motion budgets."
user-invocable: false
---

# web-performance

Use configured production build and preview, not dev for release metrics. Record device/viewport, throttling, route, cache state and tooling. Inspect JS/CSS/media/font sizes, requests and waterfalls, LCP discovery, layout shifts, long tasks and interaction timing. Repeat comparable measurements when feasible and report median; distinguish lab metrics from field CWV and INP estimates. Use selective hydration, lazy heavy effects, intrinsic media dimensions, correct sizes, optimized fonts and appropriate cache/compression. Avoid excessive third-party scripts, eager WebGL, redundant effects, layout animation and persistent GPU allocations. Optimize smallest measured bottlenecks without changing design; compare before/after with identical conditions. Missing measurements are not passes. Report budgets declared by the project rather than inventing requirements.
