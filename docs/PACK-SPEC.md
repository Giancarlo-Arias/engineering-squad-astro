# Standalone Astro plugin specification

Engineering Squad Astro has one marketplace and one plugin. It preserves the Core engineering method but deliberately does not bundle unrelated Python, Java, .NET, mobile or Next.js stack packs. Astro pages, SSR endpoints, React islands, design, motion, creative graphics and web quality share the same project profile and verifier.

## Layout
```text
.claude-plugin/marketplace.json
plugins/engineering-squad-astro/
  .claude-plugin/plugin.json
  .mcp.json
  agents/
  skills/<name>/SKILL.md
  hooks/hooks.json
  hooks/scripts/
  hooks/tests/
  harness/
scripts/
evals/
curator/
docs/
skills-sources.json
THIRD_PARTY_NOTICES.md
```
The manifest and marketplace names must match. User configuration declares response language. Agents use stable names and explicit model/tool responsibilities. Skills have frontmatter name and description, optional user-invocable settings and references to files shipped with that skill. Use a named skill rather than injecting every guideline into the always-on context. Commands are user-invocable skills. Avoid unresolved links to other marketplaces or nonexistent agents.

## Adding a specialist
Declare scope, read-only vs implementation ownership, model, tools, preparation, contract, procedure, acceptance checks, reporting and limits. The orchestrator is the only delegator; parallel work needs disjoint files. Keep markup and motion ownership explicit. Reviewers never edit. Lower-cost research/audits must provide evidence; escalate when uncertain. No agent changes Git identity or publishes.

## Adding a web standard
Start from the applicable Core standard. Add precise Astro-specific decisions and exceptions rather than dropping general safety/testing/review requirements. Scope backend/API/data rules to actual Astro server modules; do not impose them on static pages. Provide implementation and verification guidance, evidence expectations, and examples that are compatible with the installed version. Update orchestrator routing and related reviews.

## Adding an external skill
Record official repository, immutable revision, license, attribution, distribution scope and adaptations in skills-sources.json and THIRD_PARTY_NOTICES.md. Verify redistribution rights before vendoring. Review scripts, dependencies, data transfers, referenced files and conflicting instructions; static audit is not a sandbox. No runtime auto-install. If license or scope cannot be verified, use a documentation-only integration rather than copying upstream content.

## Harness and CI
Configuration is the source of truth for commands. The verifier validates component paths, selected names and checks; generated CI selects the same component and setup. Retain lockfile and actual runtime. Existing project workflows must be merged, not overwritten. Add tests for behavior, invalid configuration, failure and skip semantics, multi-site detection and shared-workspace ambiguity. Hooks retain original tests and new Astro-specific tests. Never weaken guard rules merely to make tests pass.

## Release verification
Run node scripts/check.mjs, plugin validation and the dry-run evaluation fixtures. For behavior changes, add independent unit/integration and browser tests appropriate to the affected surface. Live model evals require explicit approval, credentials and a budget. Package validation is not a guarantee of agent quality or production browser performance. Update English/Spanish README, changelog and version when intentionally releasing; record unverified checks. Maintain human control of Git publication and releases.
