import test from "node:test";
import assert from "node:assert/strict";
import {mkdtempSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {startFlow,advance,verifyIntegrated} from "../plugins/engineering-squad-astro/harness/feature-flow.mjs";
const withFlow=(fn,execution={mode:"hybrid",maxRepairRounds:1})=>{
 const root=mkdtempSync(join(tmpdir(),"squad-flow-"));
 const config={execution,components:[{name:"web",path:".",checks:[{name:"build",run:"build"},{name:"check",run:"check"}]}]};
 try{fn(startFlow(config,root,{qaRequired:true}),config,root);}finally{rmSync(root,{recursive:true,force:true});}
};
test("implementation completes before one integrated check, independent review and QA",()=>withFlow((s,c,r)=>{
 const calls=[];const run=cmd=>{calls.push(cmd);return {status:0};};
 assert.throws(()=>verifyIntegrated(s,c,r,run),/Cannot verify/);
 s=advance(s,"integrated");s=verifyIntegrated(s,c,r,run);
 assert.deepEqual(calls,["build","check"]);
 assert.throws(()=>verifyIntegrated(s,c,r,run),/Cannot verify/);
 assert.throws(()=>advance(s,"qa",{verdict:"pass",evidence:"browser"}),/Cannot qa/);
 s=advance(s,"review",{verdict:"pass",evidence:"diff review"});
 assert.throws(()=>advance(s,"qa",{verdict:"skip",evidence:"none"}),/cannot be skipped/);
 s=advance(s,"qa",{verdict:"pass",evidence:"browser"});assert.equal(s.stage,"done");
}));
test("check failure returns to owner, does not reset repair count across later QA failure",()=>withFlow((s,c,r)=>{
 s=advance(s,"integrated");s=verifyIntegrated(s,c,r,()=>({status:1}));assert.equal(s.stage,"failed");
 assert.throws(()=>advance(s,"review",{verdict:"pass",evidence:"review"}),/Cannot review/);
 s=advance(s,"repair",{evidence:"build error"});assert.equal(s.repairs,1);
 s=advance(s,"integrated");s=verifyIntegrated(s,c,r,()=>({status:0}));
 s=advance(s,"review",{verdict:"pass",evidence:"diff"});
 s=advance(s,"qa",{verdict:"fail",evidence:"scroll regression"});
 s=advance(s,"repair",{evidence:"scroll regression"});assert.equal(s.stage,"blocked");assert.equal(s.repairs,1);
}));
test("Native and legacy configs use the same gate and default repair budget",()=>withFlow((s,c,r)=>{
 delete c.execution;const old=startFlow(c,r);assert.equal(old.maxRepairs,2);
 const next=advance(old,"integrated");assert.equal(verifyIntegrated(next,c,r,()=>({status:0})).stage,"verified");
},{mode:"native"}));
test("review failure cannot reach QA and explicit blockers are terminal",()=>withFlow((s,c,r)=>{
 s=advance(s,"integrated");s=verifyIntegrated(s,c,r,()=>({status:0}));
 s=advance(s,"review",{verdict:"fail",evidence:"security finding"});assert.equal(s.stage,"failed");
 assert.throws(()=>advance(s,"qa",{verdict:"pass",evidence:"browser"}),/Cannot qa/);
 s=advance(s,"block",{evidence:"missing authorization"});assert.throws(()=>advance(s,"repair",{evidence:"retry"}),/Cannot repair/);
}));
