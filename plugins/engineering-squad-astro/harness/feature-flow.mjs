#!/usr/bin/env node
// Feature-wide acceptance gate. Local scratchpad ledger, not a security sandbox.
import {existsSync,readFileSync,writeFileSync,realpathSync,renameSync,unlinkSync,lstatSync} from "node:fs";
import {resolve,dirname,basename,relative,isAbsolute,sep} from "node:path";
import {fileURLToPath} from "node:url";
import {execution} from "./execution.mjs";
import {verify,checkConfig} from "./verify.mjs";

export function startFlow(config,root,{components=[],qaRequired=false}={}){
 const all=checkConfig(config,root);
 if(!Array.isArray(components)||components.some(n=>!all.some(c=>c.name===n)))throw Error("Unknown feature component");
 return {version:1,root:realpathSync(root),components:components.length?[...new Set(components)]:all.map(c=>c.name),
  qaRequired:Boolean(qaRequired),maxRepairs:execution(config).maxRepairRounds,repairs:0,revision:0,
  stage:"implementing",history:[]};
}
export function advance(state,action,{results,verdict,evidence}={}){
 const s=structuredClone(state);
 const requireStage=(stage)=>{if(s.stage!==stage)throw Error("Cannot "+action+" from "+s.stage);};
 const note=()=>{if(typeof evidence!=="string"||!evidence.trim()||evidence.length>2000)throw Error("Provide concise evidence or artifact path (1..2000 characters)");return evidence;};
 const record=(stage,data={})=>{s.history.push({revision:s.revision,action,...data});s.stage=stage;return s;};
 if(action==="integrated"){requireStage("implementing");s.revision++;return record("integrated");}
 if(action==="verify"){
  requireStage("integrated");
  if(!Array.isArray(results)||!results.length||results.some(x=>typeof x.ok!=="boolean"))throw Error("Actual check results required");
  return record(results.every(x=>x.ok)?"verified":"failed",{results});
 }
 if(action==="review"){
  requireStage("verified");if(!["pass","fail"].includes(verdict))throw Error("Review must pass or fail");
  return record(verdict==="pass"?"reviewed":"failed",{verdict,evidence:note()});
 }
 if(action==="qa"){
  requireStage("reviewed");if(!["pass","fail","skip"].includes(verdict))throw Error("Invalid QA verdict");
  if(verdict==="skip"&&s.qaRequired)throw Error("Required QA cannot be skipped");
  return record(verdict==="fail"?"failed":"done",{verdict,evidence:note()});
 }
 if(action==="repair"){
  requireStage("failed");const reason=note();
  if(s.repairs>=s.maxRepairs)return record("blocked",{evidence:"Repair budget exhausted: "+reason});
  s.repairs++;return record("implementing",{evidence:reason});
 }
 if(action==="block"){
  if(["done","blocked"].includes(s.stage))throw Error("Feature already terminal");
  return record("blocked",{evidence:note()});
 }
 throw Error("Unknown feature action");
}
export function verifyIntegrated(state,config,root,execute){
 if(state.stage!=="integrated")throw Error("Cannot verify from "+state.stage);
 if(realpathSync(root)!==state.root)throw Error("Ledger belongs to another project");
 const results=verify(config,root,{components:state.components,...(execute?{execute}:{})});
 return advance(state,"verify",{results});
}
function ledgerPath(root,arg){
 if(!arg)throw Error("Provide a scratchpad ledger path");
 const path=resolve(realpathSync(dirname(resolve(arg))),basename(resolve(arg)));
 const rel=relative(root,path);
 if(!rel||(!rel.startsWith(".."+sep)&&rel!==".."&&!isAbsolute(rel)))throw Error("Ledger must be outside the repository");
 if(existsSync(path)&&(!lstatSync(path).isFile()||lstatSync(path).isSymbolicLink()))throw Error("Expected regular ledger file");
 return path;
}
function main(){
 const root=realpathSync(process.cwd()),[arg,action,...args]=process.argv.slice(2);
 const path=ledgerPath(root,arg);
 const config=JSON.parse(readFileSync(resolve(root,".claude/engineering-squad-astro.json"),"utf8"));
 const lock=path+".lock";writeFileSync(lock,"",{flag:"wx"});
 try{
  let state;
  if(action==="start"){
   const components=args.filter(a=>a!=="--qa");
   if(components.some(a=>a.startsWith("--")))throw Error("Unknown start option");
   state=startFlow(config,root,{components,qaRequired:args.includes("--qa")});
   writeFileSync(path,JSON.stringify(state,null,2)+"\n",{flag:"wx"});
  }else{
   state=JSON.parse(readFileSync(path,"utf8"));
   if(state.version!==1||state.root!==root)throw Error("Invalid feature ledger or project");
   if(action!=="status"){
    if(action==="verify")state=verifyIntegrated(state,config,root);
    else if(["review","qa"].includes(action))state=advance(state,action,{verdict:args[0],evidence:args.slice(1).join(" ")});
    else state=advance(state,action,{evidence:args.join(" ")});
    const tmp=path+".next";writeFileSync(tmp,JSON.stringify(state,null,2)+"\n",{flag:"wx"});renameSync(tmp,path);
   }
  }
  console.log(JSON.stringify({stage:state.stage,revision:state.revision,repairs:state.repairs,maxRepairs:state.maxRepairs,components:state.components,qaRequired:state.qaRequired,last:state.history.at(-1)},null,2));
  if(["failed","blocked"].includes(state.stage))process.exitCode=1;
 }finally{unlinkSync(lock);}
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{main();}catch(e){console.error(e.message);process.exitCode=1;}
}
