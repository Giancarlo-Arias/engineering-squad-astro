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
for(const path of [p,join(root,"scripts/astro.test.mjs"),join(root,"evals/tests/evals.test.mjs"),join(root,"curator/tests/curator.test.mjs")]){
 if(!existsSync(path)){errors.push("Missing test "+path);continue;}
 const r=spawnSync(process.execPath,["--test",path],{cwd:root,stdio:"inherit",timeout:180000});if(r.status!==0)errors.push("Failed: "+path);
}
if(errors.length){console.error(errors.join("\n"));process.exitCode=1;}else console.log("Repository checks passed");
