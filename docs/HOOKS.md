# Hook architecture
Original Core hooks: session-context, guard, format, stop-check and usage. ZIP-inspired additions: SubagentStop local Astro check/build (explicit opt-in, missing tools reported); dependency policy for shell installs and manifest edits; SessionEnd metrics. The original secret and command protections are covered by the Core guard. SQLCl/Oracle/.NET rules and personal panel/Windows notifications from the ZIP are excluded intentionally. No duplicate formatters or automatic installs. Project config: subagentBuild: true enables the build hook; dependencies: {denied: [], review: []} defines exact package names or @scope/* patterns. Hooks are defense in depth, not a sandbox.


## Astro-specific checks
- stop-check scans added lines including .astro for unsafe TypeScript, debug GSAP markers and secret-looking PUBLIC_ variables. These are pattern checks, not a full compiler or security scanner.
- dependency-policy enforces configured denied and review package names for common package-manager commands and package.json edits. Empty lists impose no additional package policy. It is not a package-manager sandbox.
- verify-build is opt-in through subagentBuild. It runs installed Astro CLI check/build for changed Astro components when implementation agents stop; it never installs missing packages. Missing checks and failures are reported, and the shared verifier remains authoritative.
- Session context and usage metrics retain the Core behavior, with Astro names and namespace. The curator protects imported skills and safety-critical instructions.
