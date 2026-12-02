---
name: web-performance
description: "Production-preview performance, Core Web Vitals and motion budgets."
user-invocable: false
---

Measure production not dev. Record viewport, network, CPU, number of runs and medians. Field targets at p75: LCP ≤2.5s, CLS ≤0.1, INP ≤200ms. Lab results are not field measurements. Inspect LCP element, shifts, long tasks, JS transfer, font/image priority and scroll frames. Use real traces and Lighthouse where configured. Prioritize hero visibility, responsive media, deferred hydration and animation cleanup. Compare before/after without unintended design changes.
