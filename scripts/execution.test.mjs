import test from "node:test";
import assert from "node:assert/strict";
import {mkdtempSync,writeFileSync,readFileSync,rmSync,existsSync,symlinkSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {execution,route,codexArgs,delegate,doctor} from "../plugins/engineering-squad-astro/harness/execution.mjs";
const hybrid={execution:{mode:"hybrid"}};
const fixture=()=>mkdtempSync(join(tmpdir(),"squad-execution-test-"));
test("old configurations remain native and route no Codex calls",()=>{
 assert.equal(execution({}).mode,"native");
 for(const role of ["implementation","research","skills","explore","audit","simple","design","qa","review","security","orchestrator"])assert.equal(route({},role).provider,"claude");
 assert.deepEqual(doctor({},()=>{throw Error("must not run")}),{mode:"native",ok:true,liveModelAccess:"not required"});
});
test("hybrid routes exact models and keeps Claude in charge",()=>{
 assert.deepEqual(route(hybrid,"implementation"),{provider:"codex",model:"gpt-6.1-terra",effort:"high",sandbox:"workspace-write",webSearch:"disabled"});
 assert.equal(route(hybrid,"research").model,"gpt-6-luna");assert.equal(route(hybrid,"skills").effort,"low");
 assert.equal(route(hybrid,"explore").effort,"medium");assert.equal(route(hybrid,"audit").sandbox,"read-only");
 for(const role of ["simple","design","qa","review","security","orchestrator"])assert.equal(route(hybrid,role).provider,"claude");
 assert.equal(route({execution:{mode:"hybrid",implementationModel:"gpt-6.2-sol"}},"implementation").model,"gpt-6.2-sol");
 assert.throws(()=>execution({execution:{mode:"other"}}),/mode/);
 assert.throws(()=>execution({execution:{maxRepairRounds:3}}),/Repair/);
});
test("CLI uses explicit model, effort, sandbox, no approval, stdin and no shell network",()=>{
 const args=codexArgs(route(hybrid,"implementation"),"/tmp/path with spaces");
 assert.ok(args.includes("gpt-6.1-terra"));assert.ok(args.includes('model_reasoning_effort="high"'));
 assert.ok(args.includes("workspace-write"));assert.ok(args.includes("never"));assert.ok(args.includes("sandbox_workspace_write.network_access=false"));
 assert.equal(args.at(-1),"-");assert.ok(args.includes("/tmp/path with spaces"));
});
test("candidate changes stay isolated from project and await Claude review",()=>{
 const dir=fixture();let candidate;
 try{
  writeFileSync(join(dir,"index.astro"),"old");writeFileSync(join(dir,".env"),"secret");
  const r=delegate(hybrid,dir,{role:"implementation",prompt:"Change title",readFiles:["index.astro"],writeFiles:["index.astro"]},(args,{cwd,input})=>{
   assert.ok(!existsSync(join(cwd,".env")));assert.ok(input.includes("Change title"));writeFileSync(join(cwd,"index.astro"),"new");return {status:0,stdout:"candidate"};
  });
  candidate=r.candidateDir;assert.deepEqual(r.changes,[{path:"index.astro",operation:"modify"}]);assert.equal(r.requiresReview,true);
  assert.equal(readFileSync(join(dir,"index.astro"),"utf8"),"old");assert.equal(readFileSync(join(candidate,"index.astro"),"utf8"),"new");
 }finally{if(candidate)rmSync(candidate,{recursive:true,force:true});rmSync(dir,{recursive:true,force:true});}
});
test("reject protected, traversal, readonly writes and public research data",()=>{
 const dir=fixture();try{
 const invoke=task=>delegate(hybrid,dir,{prompt:"bounded",...task},()=>{throw Error("must not run")});
 for(const path of [".env",".git/config",".claude/settings.json","../outside",".npmrc","node_modules/file"])assert.throws(()=>invoke({role:"implementation",writeFiles:[path]}),/Unsafe|Protected/);
 assert.throws(()=>invoke({role:"research",readFiles:["index.astro"]}),/Public research/);
 assert.throws(()=>invoke({role:"audit",writeFiles:["x"]}),/Read-only/);
 assert.throws(()=>invoke({role:"implementation",writeFiles:[]}),/allowlist/);
 }finally{rmSync(dir,{recursive:true,force:true});}
});
test("failed or out-of-scope candidates cannot change live files",()=>{
 const dir=fixture();try{
 writeFileSync(join(dir,"x"),"old");const task={role:"implementation",prompt:"change x",writeFiles:["x"]};
 assert.throws(()=>delegate(hybrid,dir,task,(_,{cwd})=>{writeFileSync(join(cwd,"other"),"bad");return {status:0};}),/Out-of-scope/);
 assert.throws(()=>delegate(hybrid,dir,task,()=>({status:1,stderr:"unavailable"})),/unavailable/);
 assert.equal(readFileSync(join(dir,"x"),"utf8"),"old");assert.ok(!existsSync(join(dir,"other")));
 }finally{rmSync(dir,{recursive:true,force:true});}
});
test("Luna public research has no project files and returns without retained candidate",()=>{
 const dir=fixture();try{
 writeFileSync(join(dir,"private.txt"),"private");
 const r=delegate(hybrid,dir,{role:"research",prompt:"Find official Astro documentation"},(args,{cwd})=>{assert.ok(args.includes("read-only"));assert.ok(args.includes('web_search="cached"'));assert.ok(!existsSync(join(cwd,"private.txt")));return {status:0,stdout:"source URL"};});
 assert.equal(r.candidateDir,null);assert.equal(r.answer,"source URL");
 }finally{rmSync(dir,{recursive:true,force:true});}
});
test("doctor never claims real model access without invocation",()=>{
 const r=doctor(hybrid,args=>({status:args[0]==="login"?1:0}));
 assert.equal(r.ok,false);assert.equal(r.cliAvailable,true);assert.equal(r.authenticated,false);assert.match(r.liveModelAccess,/not verified/);
});

test("Core-style default permits one additional Codex repair; explicit adopted settings survive",()=>{
 assert.equal(execution(hybrid).maxRepairRounds,1);
 assert.equal(execution({execution:{mode:"hybrid",maxRepairRounds:2}}).maxRepairRounds,2);
 assert.equal(execution({execution:{mode:"hybrid",maxRepairRounds:0}}).maxRepairRounds,0);
});
test("Native and Hybrid implementation failures are repairable with the same real project verifier",async()=>{
 const {verify}=await import("../plugins/engineering-squad-astro/harness/verify.mjs");
 const {copyFileSync}=await import("node:fs");
 for(const mode of ["native","hybrid"]){
  const dir=fixture();let candidate;
  try{
   // Use a standalone assertion script: nested node --test inherits the parent test context.
   const config={execution:{mode},components:[{name:"web",path:".",checks:[{name:"motion",run:'"'+process.execPath+'" motion.check.mjs'}]}]};
   writeFileSync(join(dir,"effect.mjs"),"export const cleanup=()=>false;");
   writeFileSync(join(dir,"motion.check.mjs"),"import assert from 'node:assert/strict';import {cleanup} from './effect.mjs';assert.equal(cleanup(),true);");
   assert.equal(verify(config,dir)[0].ok,false);
   if(mode==="native"){
    assert.equal(route(config,"implementation").provider,"claude");
    writeFileSync(join(dir,"effect.mjs"),"export const cleanup=()=>true;");
   }else{
    const repair=delegate(config,dir,{role:"implementation",prompt:"Repair cleanup only",readFiles:["motion.check.mjs"],writeFiles:["effect.mjs"]},(_,{cwd})=>{
      writeFileSync(join(cwd,"effect.mjs"),"export const cleanup=()=>true;");return {status:0,stdout:"fixed"};
    });
    candidate=repair.candidateDir;
    assert.equal(verify(config,dir)[0].ok,false);
    copyFileSync(join(candidate,"effect.mjs"),join(dir,"effect.mjs"));
   }
   assert.equal(verify(config,dir)[0].ok,true);
   assert.equal(route(config,"qa").provider,"claude");
   assert.equal(route(config,"review").provider,"claude");
  }finally{if(candidate)rmSync(candidate,{recursive:true,force:true});rmSync(dir,{recursive:true,force:true});}
 }
});
test("complex design and motion routing retains creative specialists and read-only research",()=>{
 for(const mode of ["native","hybrid"]){
  const config={execution:{mode}};
  assert.deepEqual(route(config,"design"),{provider:"claude",model:"sonnet"});
  assert.deepEqual(route(config,"qa"),{provider:"claude",model:"sonnet"});
  assert.equal(route(config,"implementation").provider,mode==="hybrid"?"codex":"claude");
  assert.equal(route(config,"audit").provider,mode==="hybrid"?"codex":"claude");
  if(mode==="hybrid")assert.equal(route(config,"audit").sandbox,"read-only");
 }
});
