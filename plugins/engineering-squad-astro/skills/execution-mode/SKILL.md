---
name: execution-mode
description: Choose or inspect the project execution mode (Claude Native or Claude + Codex Hybrid) without reinstalling the plugin.
argument-hint: '[native|hybrid|status]'
disable-model-invocation: true
---

Read .claude/engineering-squad-astro.json and the execution profile reference. With no argument offer Native (Opus, Sonnet, Haiku) or Hybrid (Opus/Sonnet plus Terra High implementation and Luna research). With status, run the read-only execution.mjs status command. Existing projects without an execution object remain Native.

For a mode change show the proposed execution object and preserve every other setting. Ask for approval before editing; in unattended mode do not change mode. If not adopted, run adopt instead. Hybrid requires the user's informed agreement to send scoped project files to the configured Codex account and use its quota. Run the doctor command first; do not install tools, sign in or use a paid probe automatically. If Codex is unavailable, explain the blocker; no silent switch to Claude. Default implementation model gpt-6.1-terra/high, research gpt-6-luna/low, code exploration/audits gpt-6-luna/medium, maxRepairRounds 1 (existing explicit values 0..2 remain valid). Models and efforts remain configurable. Opus is always the orchestrator; Sonnet keeps small implementation, design and QA.

After approval edit only execution in the project config, run the status and doctor checks, and report the mode. No push, no remote changes. No change to CI, Astro output or other project settings.
