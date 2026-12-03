#!/usr/bin/env node
// SessionStart — gives Claude, before the first prompt, the real state of the repository and
// the team's ground rules. Plugins can't ship CLAUDE.md, so the always-on rules travel here.
// Facts only, phrased as statements.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import {
  agentBranchPrefix,
  CONFIG_PATH,
  git,
  loadConfig,
  projectRoot,
  readInput,
  recordEvent,
  respond,
  responseLanguage,
  unattendedMode,
} from "./lib.mjs";

const input = await readInput();
const root = projectRoot(input);
const { config, exists: hasConfig, error } = loadConfig(root);
const lines = ["engineering-squad-astro — project state at session start:"];

const branch = git(["rev-parse", "--abbrev-ref", "HEAD"], root, 5_000);
if (branch.ok) {
  lines.push(`- Current branch: ${branch.output.trim()}.`);
  const status = git(["status", "--porcelain"], root, 10_000);
  if (status.ok) {
    const changes = status.output.split("\n").filter(Boolean);
    const untracked = changes.filter((l) => l.startsWith("??")).length;
    lines.push(changes.length ? `- Uncommitted changes: ${changes.length} files (${untracked} untracked).` : "- Working tree is clean.");
  }
} else {
  lines.push("- This folder is not a git repository.");
}

const claudeMd = join(root, "CLAUDE.md");
if (existsSync(claudeMd)) {
  const content = readFileSync(claudeMd, "utf8");
  const profile = content.split(/^## (?:Project profile|Perfil del proyecto|Perfil do projeto)\s*$/im)[1];
  if (profile === undefined) {
    lines.push("- CLAUDE.md has no '## Project profile' section yet (/engineering-squad-astro:adopt creates it).");
  } else {
    const section = profile.split(/^## (?!#)/m)[0];
    const pending = (section.match(/\bTODO\b|<[A-Za-z][^>\n]{0,40}>/g) ?? []).length;
    lines.push(pending ? `- Project profile present, with ${pending} pending values (TODO or <placeholder>).` : "- Project profile present and complete.");
  }
} else {
  lines.push("- There is no CLAUDE.md at the root (/engineering-squad-astro:adopt creates the project profile).");
}

if (error) lines.push(`- ${error}`);
else if (hasConfig) {
  const components = (config.components ?? []).map((c) => `${c.name ?? c.path} (${c.stack ?? "generic"}, ${c.path})`);
  lines.push(`- ${CONFIG_PATH}: components ${components.length ? components.join("; ") : "none declared"}.`);
} else {
  lines.push(`- ${CONFIG_PATH} does not exist: the format hook uses built-in defaults; verify requires an explicit reviewed configuration or manual checks until /engineering-squad-astro:adopt creates it.`);
}

for (const folder of new Set(["", ...(config.components ?? []).map((c) => c.path ?? "")])) {
  const base = join(root, folder);
  if (!existsSync(base)) continue;
  const env = existsSync(join(base, ".env"));
  const example = existsSync(join(base, ".env.example"));
  if (env || example) lines.push(`- ${folder || "."}/.env ${env ? "exists" : "does not exist"}; .env.example ${example ? "exists" : "does not exist"}.`);
}

const mode = config.execution?.mode ?? "native";
lines.push(`- Execution profile: ${["native","hybrid"].includes(mode)?mode:"invalid; run doctor"}. ${mode==="hybrid"?"Opus orchestrates; load codex-delegate before routing complex coding or research; Sonnet remains QA/design.": "Use Claude agents; no Codex calls by default."}`);
const language = responseLanguage(config);
lines.push(
  "",
  "engineering-squad-astro ground rules for this session:",
  `- The team answers, writes code comments, docs, UI text and commit messages in ${language}.`,
  "- Names, paths, schemas, ports and commands come from the project profile (CLAUDE.md) and .claude/engineering-squad-astro.json; they are never assumed.",
  "- Precedence: safety boundaries > approved project profile > Astro standards > external guidance > general knowledge.",
  "- A task is finished only after the area's checks run and their real result is reported.",
  "- Nobody pushes, merges or approves PRs, runs SQL or migrations without explicit confirmation, deploys, or writes secrets. The guard hook enforces this; a block is explained to the user, never worked around.",
  "- Temporary files (logs, tokens, JSON responses, screenshots) go to the session scratchpad, never into the repo.",
);

if (unattendedMode()) {
  lines.push("", "engineering-squad-astro UNATTENDED MODE — make conservative decisions locally.",
    "- Actions requiring confirmation are denied.",
    "- Local commits only with configured Git identity. No push or publication in any mode.",
    "- Report decisions, changed files, checks, commit message, hash and author. A human handles remote publication.");
}

recordEvent(root, config, input, {
  kind: "session",
  source: typeof input.source === "string" ? input.source : null,
  stacks: [...new Set((config.components ?? []).map((c) => c?.stack ?? "generic"))],
  components: (config.components ?? []).length,
});

respond({ hookSpecificOutput: { hookEventName: "SessionStart", additionalContext: lines.join("\n") } });
