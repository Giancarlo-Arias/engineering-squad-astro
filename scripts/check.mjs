#!/usr/bin/env node
import { readdirSync,readFileSync,existsSync,statSync } from "node:fs";
import { join,resolve } from "node:path";
import {fileURLToPath} from "node:url";
import { spawnSync } from "node:child_process";
const root=fileURLToPath(new URL("..",import.meta.url));
const errors=[];function walk(dir){return readdirSync(dir).flatMap(name=>{if([".git","node_modules"].includes(name))return[];const path=join(dir,name);return statSync(path).isDirectory()?walk(path):[path];});}
for(const path of walk(root)){
  if(path.endsWith(".json"))try{JSON.parse(readFileSync(path,"utf8"));}catch(e){errors.push(path+": "+e.message);}
  if(path.endsWith("/SKILL.md")||/\/agents\/[^/]+\.md$/.test(path)){const s=readFileSync(path,"utf8");if(!/^---\r?\n[\s\S]*?\r?\n---/.test(s)||!/^description\s*:/m.test(s))errors.push(path+": missing metadata");}
}
const m=JSON.parse(readFileSync(join(root,".claude-plugin/marketplace.json"),"utf8"));
for(const e of m.plugins){const path=join(root,e.source,".claude-plugin/plugin.json");if(!existsSync(path)||JSON.parse(readFileSync(path,"utf8")).name!==e.name)errors.push(e.name+": manifest mismatch");}
const p=join(root,"plugins/engineering-squad-astro/hooks/tests/hooks.test.mjs");
for(const path of [p,join(root,"scripts/astro.test.mjs"),join(root,"scripts/execution.test.mjs"),join(root,"evals/tests/evals.test.mjs"),join(root,"curator/tests/curator.test.mjs")]){
 if(!existsSync(path)){errors.push("Missing test "+path);continue;}
 const r=spawnSync(process.execPath,["--test",path],{cwd:root,stdio:"inherit",timeout:180000});if(r.status!==0)errors.push("Failed: "+path);
}
// First-party contract and workflow validation (vendor metadata is validated by Claude).
const plugin=join(root,"plugins/engineering-squad-astro");
const defaultSettings=JSON.parse(readFileSync(join(plugin,"settings.json"),"utf8"));
if(Object.hasOwn(defaultSettings,"agent"))errors.push("Deprecated plugin-level agent default");
const adoptionSettings=JSON.parse(readFileSync(join(plugin,"skills/adopt/templates/settings.project.json"),"utf8"));
if(adoptionSettings.agent!=="engineering-squad-astro:orchestrator")errors.push("Missing namespaced project orchestrator default");
const firstParty=["standard-core","standard-architecture","standard-api","standard-data","standard-testing","standard-security","standard-github","adopt","feature","verify","doctor","review-pr","analyze-system","migration","stack-astro","react-islands","creative-motion","execution-mode","codex-delegate"];
const requiredAgents=["orchestrator","developer","reviewer","code-reviewer","security","qa","docs-writer","legacy-analyst","astro-engineer","react-engineer","motion-engineer","motion-reviewer","design-engineer","design-reviewer","creative-developer","seo-specialist","accessibility-auditor","performance-auditor","documentation-researcher","skill-curator"];
for(const [folder,names,suffix] of [["skills",firstParty,"/SKILL.md"],["agents",requiredAgents,".md"]]){
 for(const name of names){
  const path=join(plugin,folder,name+suffix);
  if(!existsSync(path)){errors.push("Missing first-party definition "+name);continue;}
  const content=readFileSync(path,"utf8"),front=content.split(/^---\s*$/m)[1]??"";
  if(!new RegExp("^name: [\"']?"+name+"[\"']?\\s*$","m").test(front))errors.push("Name mismatch "+path);
  if(folder==="agents"&&!/^model:\s*(opus|sonnet|haiku|inherit)\s*$/m.test(front))errors.push("Missing model "+path);
  if(content.length<300)errors.push("Incomplete first-party definition "+path);
 }
}
// Optional upstream Python QA must not become an automatically loaded skill.
const optionalQA=readFileSync(join(plugin,"skills/webapp-testing/SKILL.md"),"utf8").split(/^---\s*$/m)[1]??"";
if(!/^disable-model-invocation:\s*true\s*$/m.test(optionalQA))errors.push("Python webapp-testing must remain explicit invocation only");
const hooks=JSON.parse(readFileSync(join(plugin,"hooks/hooks.json"),"utf8")).hooks;
for(const entries of Object.values(hooks))for(const entry of entries)for(const hook of entry.hooks??[]){
 const script=hook.args?.find(x=>x.startsWith("$"+"{CLAUDE_PLUGIN_ROOT}/"));
 if(script&&!existsSync(join(plugin,script.split("}/")[1])))errors.push("Missing hook script "+script);
}
for(const path of walk(root).filter(x=>/\.mjs$/.test(x)&&!x.includes("/reference/")&&!x.includes("/fixture/")&&!x.includes("/hidden/"))){
 const r=spawnSync(process.execPath,["--check",path],{encoding:"utf8"});
 if(r.status!==0)errors.push("Syntax error "+path+": "+r.stderr);
}
if(errors.length){console.error(errors.join("\n"));process.exitCode=1;}else console.log("Repository checks passed");
