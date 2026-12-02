#!/usr/bin/env node
// Adaptation of the supplied ZIP's SubagentStop verification concept.
// Only project-configured, explicitly opted-in components. Never installs dependencies.
import {readInput,projectRoot,loadConfig,git,recordEvent} from "./lib.mjs";
import {resolve,relative,isAbsolute,sep} from "node:path";
import {existsSync,readFileSync,realpathSync} from "node:fs";
import {spawnSync} from "node:child_process";
const input=await readInput(),root=projectRoot(input),{config}=loadConfig(root);
const agent=String(input.agent_type??"").split(":").pop();
if(input.stop_hook_active||config.subagentBuild!==true||!["astro-engineer","react-engineer","motion-engineer","creative-developer","design-engineer","seo-specialist","developer"].includes(agent))process.exit(0);
const findings=[];
for(const c of config.components??[]){
 if(c.stack!=="astro"||typeof c.path!=="string")continue;
 const dir=resolve(root,c.path);
 if(!existsSync(dir))continue;
 const r=relative(realpathSync(root),realpathSync(dir));
 if(r===".."||r.startsWith(".."+sep)||isAbsolute(r))continue;
 const changes=git(["status","--porcelain","--untracked-files=all","--",c.path||"."],root,5000);
 if(!changes.ok||!changes.output.trim())continue;
 const manifest=resolve(dir,"node_modules/astro/package.json");
 if(!existsSync(manifest)){findings.push(c.name+": Astro dependency missing; build not run.");continue;}
 let bin;try{const pkg=JSON.parse(readFileSync(manifest,"utf8"));bin=resolve(dir,"node_modules/astro",typeof pkg.bin==="string"?pkg.bin:pkg.bin.astro);}catch{findings.push(c.name+": Astro CLI unavailable.");continue;}
 const checks=existsSync(resolve(dir,"node_modules/@astrojs/check/package.json"))?["check","build"]:["build"];
 if(checks.length===1)findings.push(c.name+": @astrojs/check not installed; type check not run.");
 for(const cmd of checks){
   const result=spawnSync(process.execPath,[bin,cmd],{cwd:dir,encoding:"utf8",timeout:cmd==="check"?75000:150000,maxBuffer:2*1024*1024});
   recordEvent(root,config,input,{kind:"subagent-build",check:cmd,ok:result.status===0});
   if(result.status!==0)findings.push(c.name+" astro "+cmd+" failed: "+String(result.error?.message??result.stderr??result.stdout??"unknown error").slice(-1500));
 }
}
if(findings.length){process.stdout.write(JSON.stringify({decision:"block",reason:"Subagent verification: "+findings.join("\n")+"\nFix relevant errors or report unavailable checks accurately."}));}
