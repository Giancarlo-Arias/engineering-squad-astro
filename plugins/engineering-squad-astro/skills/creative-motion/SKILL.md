---
name: creative-motion
description: "Astro effect architecture, scroll sequences, lifecycle, responsive motion and accessible fallbacks."
user-invocable: false
---

# creative-motion

## Contract and ownership
Before implementing, agree with the Astro engineer which section, selectors/data-effect attributes, trigger range, timeline, responsive behavior and reduced-motion fallback belong to the effect. Inspect existing registry and reuse compatible effects. Load the relevant pinned GSAP skills or official docs for the installed motion library. Do not introduce a second animation/scroll library without approval.
## Lifecycle
One reusable module per effect when the project structure permits; accept a scoped root and return cleanup. Register GSAP plugins in one registry, not repeatedly in components. Use gsap.context or gsap.matchMedia for owned timelines and ScrollTriggers. Keep cleanup for listeners, observers, timers, raf, tickers and scroll integration. Never kill other modules' triggers globally. Initialize idempotently and clean up at Astro navigation swaps, using the actual version's supported lifecycle. React islands use scoped unmount cleanup. Coordinate markup ownership; do not rewrite content to implement an effect.
## Accessibility and responsive
Content must be visible before JS runs and if JS fails. Apply hidden/transformed initial states only after the enhancement is ready. Reduced motion removes nonessential pin, scrub, parallax and automatic movement; preserve the same content and controls. Avoid flashes, provide pause for applicable persistent animation, maintain keyboard focus and scroll anchors, and preserve native modal scrolling. Use the same breakpoints as the design system; simplify expensive effects on small screens and touch. No hover-only content.
## Performance
Prefer transform/opacity for motion; measure exceptions. Avoid per-frame layout reads/writes, excessive triggers, permanent will-change and repeated refresh in scroll callbacks. Batch long lists where appropriate, invalidate responsive measurements and refresh after relevant geometry changes. Check pin spacing and transformed ancestors. Defer heavy canvas/WebGL/video; pause hidden or offscreen work. Synchronize existing Lenis only with compatible APIs and dispose owned ticker/listeners. Disable debug markers in production.
## Verification
Check actual build, slow/fast/reverse scroll, resize, middle-of-page reload, back/forward navigation, keyboard, reduced motion and mobile/touch. Inspect console and network; measure layout shift/frame cost only with real instrumentation. The orchestrator assigns independent motion-reviewer the distinct effect/lifecycle criteria when appropriate; share browser evidence with QA instead of repeating identical cases. Motion-reviewer returns severity, reproduction, evidence and fix. Record no-JS and fallback behavior. Never fabricate visual results.
