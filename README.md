# Engineering Squad Astro — Creative Web Engineering

Independent Astro-first edition of [Engineering Squad](https://github.com/Giancarlo-Arias/engineering-squad), by Giancarlo Arias. Built from the Core orchestration, guardrails, hooks, metrics, curator and evaluation runner, with Astro-specific agents, standards, browser QA and shared local/CI harness.

## Install in Claude Code

```text
/plugin marketplace add Giancarlo-Arias/engineering-squad-astro
/plugin install engineering-squad-astro@engineering-squad-astro
/engineering-squad-astro:adopt
/engineering-squad-astro:doctor
```

## Verification

`node scripts/check.mjs` runs automated checks. CI validates plugin manifests without API credentials; live model evaluation is separate, manually authorized, and requires an API key. See docs/HOOKS.md, docs/CONFIG.md, and skills-sources.json for exact scope and upstream versions. Third-party tooling requires approval before running installers/scripts. No automatic remote publication by agents. This is v0.1.0, an initial implementation, not a claim of real-model or browser certification.
