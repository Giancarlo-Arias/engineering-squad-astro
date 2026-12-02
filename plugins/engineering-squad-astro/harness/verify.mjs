#!/usr/bin/env node
import { readFileSync, existsSync, realpathSync } from "node:fs";
import { resolve, relative, isAbsolute, sep } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

export function checkConfig(config, root) {
  if (!Array.isArray(config.components) || !config.components.length) throw Error("No components configured");
  return config.components.map(c => {
    if (typeof c.path !== "string" || typeof c.name !== "string" || !Array.isArray(c.checks) || !c.checks.length) throw Error("Invalid component");
    const cwd=realpathSync(resolve(root,c.path)), rel=relative(realpathSync(root),cwd);
    if (rel===".." || rel.startsWith(".."+sep) || isAbsolute(rel)) throw Error("Component escapes project root");
    for(const check of c.checks) if(typeof check.name!=="string"||typeof check.run!=="string"||!check.run.trim()) throw Error("Invalid check");
    return {...c,cwd};
  });
}
export function verify(config,root,{setup=false,execute=(cmd,cwd)=>spawnSync(cmd,{cwd,shell:true,stdio:"inherit",timeout:600000})}={}) {
  const results=[];
  for(const c of checkConfig(config,root)){
    if(setup&&c.setup){
      const r=execute(c.setup,c.cwd);results.push({component:c.name,check:"setup",ok:r.status===0});
      if(r.status!==0){for(const k of c.checks)results.push({component:c.name,check:k.name,ok:false,skipped:true});continue;}
    }
    for(const k of c.checks){const r=execute(k.run,c.cwd);results.push({component:c.name,check:k.name,ok:r.status===0});}
  }
  return results;
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const root=resolve(process.cwd()),path=resolve(root,".claude/engineering-squad-astro.json");
  try{
    if(!existsSync(path))throw Error("Run adopt first; no check configuration");
    const result=verify(JSON.parse(readFileSync(path,"utf8")),root,{setup:process.argv.includes("--setup")});
    console.table(result);
    if(result.some(x=>!x.ok))process.exitCode=1;
  }catch(e){console.error(e.message);process.exitCode=1;}
}
