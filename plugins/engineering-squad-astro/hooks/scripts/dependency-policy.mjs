#!/usr/bin/env node
// The ZIP uses a fixed denylist. Astro edition uses an explicit project policy instead,
// so an existing framework or approved animation library is not arbitrarily banned.
import {readInput,projectRoot,loadConfig,ask,deny,unattendedMode} from "./lib.mjs";
import {basename} from "node:path";
const input=await readInput(),{config}=loadConfig(projectRoot(input)),data=input.tool_input??{};
const policies=config.dependencies??{};
const blocked=Array.isArray(policies.denied)?policies.denied:[];
const reviewed=Array.isArray(policies.review)?policies.review:[];
if(!blocked.length&&!reviewed.length)process.exit(0);
let candidates=[];
if(["Bash","PowerShell"].includes(input.tool_name)){
 const cmd=String(data.command??"");
 for(const m of cmd.matchAll(/\b(?:npm|pnpm|yarn|bun)\s+(?:add|install|i)\b([^;&|\n]*)/gi)){
   candidates.push(...m[1].trim().split(/\s+/).filter(x=>x&&!x.startsWith("-")).map(x=>x.replace(/^(['"])(.*)\1$/,"$2").replace(/@[^@/]+$/,"")));
 }
}else if(basename(String(data.file_path??""))==="package.json"){
 const fragments=[data.content,data.new_string,...(data.edits??[]).map(x=>x.new_string)].filter(x=>typeof x==="string");
 candidates=fragments.flatMap(s=>[...s.matchAll(/"(@?[a-z0-9][\w.-]*(?:\/[\w.-]+)?)"\s*:\s*"[^"]+"/gi)].map(m=>m[1]));
}
const matches=(name,pattern)=>typeof pattern==="string"&&(pattern.endsWith("/*")?name.startsWith(pattern.slice(0,-1)):name===pattern);
for(const name of candidates){if(blocked.some(x=>matches(name,x)))deny("Dependency denied by project policy: "+name);if(reviewed.some(x=>matches(name,x))){const reason="Dependency requires explicit project approval: "+name;unattendedMode()?deny(reason):ask(reason);}}
