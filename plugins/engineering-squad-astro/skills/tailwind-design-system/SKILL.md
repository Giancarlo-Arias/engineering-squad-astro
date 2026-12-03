---
name: tailwind-design-system
description: "Tailwind v4 or existing CSS design tokens in Astro."
user-invocable: false
---

# tailwind-design-system

Detect installed Tailwind version/integration. For v4 CSS-first projects use supported @import/@theme and existing variables, not an invented v3 config. Preserve color, type, space, radius, shadow, easing and duration tokens; use semantic aliases and existing theme strategy. Keep reusable primitives consistent and use CSS for layout or motion not cleanly represented by utilities. Avoid arbitrary values repeated across components, conflicting cascade, dynamically constructed class strings that scanning misses, and unnecessary dark mode if outside scope. Check contrast, focus, real breakpoints and generated CSS. Do not migrate Tailwind versions or install UI libraries without approval.
