import test from "node:test";import assert from "node:assert/strict";import {mkdtempSync,writeFileSync,rmSync,mkdirSync} from "node:fs";import {tmpdir} from "node:os";import {join} from "node:path";
import {detect,ci,claudeReview} from "../plugins/engineering-squad-astro/harness/adopt.mjs";
import {verify} from "../plugins/engineering-squad-astro/harness/verify.mjs";
import {audit} from "../plugins/engineering-squad-astro/harness/audit-skill.mjs";
const temp=()=>mkdtempSync(join(tmpdir(),"astro-squad-"));
test("shared local and CI verification",()=>{const d=temp();try{writeFileSync(join(d,"package.json"),JSON.stringify({dependencies:{astro:"*"},scripts:{check:"astro check",build:"astro build"}}));writeFileSync(join(d,"pnpm-lock.yaml"),"");const c=detect(d);assert.match(ci(c),/verify\.mjs --setup/);const calls=[];const r=verify(c,d,{setup:true,execute:cmd=>{calls.push(cmd);return{status:0}}});assert.equal(r.length,3);assert.deepEqual(calls,["pnpm install --frozen-lockfile","pnpm run check","pnpm run build"]);}finally{rmSync(d,{recursive:true,force:true});}});
test("failed setup prevents subsequent execution",()=>{const d=temp();try{const calls=[];const r=verify({components:[{name:"web",path:".",setup:"fail",checks:[{name:"build",run:"build"}]}]},d,{setup:true,execute:cmd=>{calls.push(cmd);return{status:1}}});assert.deepEqual(calls,["fail"]);assert.equal(r[1].skipped,true);}finally{rmSync(d,{recursive:true,force:true});}});
test("quarantine audit detects scripts and missing license",()=>{const d=temp();try{writeFileSync(join(d,"SKILL.md"),"# skill");writeFileSync(join(d,"script.mjs"),"fetch('https://example.invalid')");const r=audit(d);assert.equal(r.status,"needs-security-review");assert.ok(r.findings.some(x=>x.risk.includes("license")));assert.ok(r.findings.some(x=>x.risk.includes("executable")));}finally{rmSync(d,{recursive:true,force:true});}});

test("new hooks are registered",async()=>{const {readFileSync}=await import("node:fs");const h=JSON.parse(readFileSync(new URL("../plugins/engineering-squad-astro/hooks/hooks.json",import.meta.url)));assert.ok(h.hooks.SubagentStop);assert.ok(h.hooks.SessionEnd);assert.ok(h.hooks.PreToolUse.some(x=>x.hooks.some(y=>y.args?.[0]?.endsWith("dependency-policy.mjs"))));});

test("multi-site detection and one CI job per independent Astro site",()=>{
  const d=temp();try{
    for(const name of ["site-a","site-b"]){const path=join(d,name);mkdirSync(path);writeFileSync(join(path,"package.json"),JSON.stringify({dependencies:{astro:"*"},scripts:{build:"astro build"}}));writeFileSync(join(path,"package-lock.json"),"{}");}
    const c=detect(d);assert.equal(c.components.length,2);assert.match(ci(c),/ci-site-a:/);assert.match(ci(c),/ci-site-b:/);
    const calls=[];const results=verify(c,d,{components:["site-b"],execute:(cmd,cwd)=>{calls.push(cwd);return{status:0}}});assert.equal(results.length,1);assert.deepEqual(calls,[join(d,"site-b")]);assert.throws(()=>verify(c,d,{components:["missing"]}),/Unknown component/);
  }finally{rmSync(d,{recursive:true,force:true});}
});
test("shared npm workspace uses root lock and component-local checks",()=>{
 const d=temp();try{
 writeFileSync(join(d,"package.json"),JSON.stringify({workspaces:["apps/*"],packageManager:"npm@11.6.2"}));writeFileSync(join(d,"package-lock.json"),"{}");
 for(const name of ["web","docs"]){mkdirSync(join(d,"apps",name),{recursive:true});writeFileSync(join(d,"apps",name,"package.json"),JSON.stringify({dependencies:{astro:"*"},scripts:{build:"astro build"}}));}
 const c=detect(d);assert.equal(c.components.length,2);assert.ok(c.components.every(x=>x.setupPath==="."&&x.lockfile==="package-lock.json"&&x.packageManager==="npm"));
 const calls=[];const result=verify(c,d,{setup:true,execute:(cmd,cwd)=>{calls.push([cmd,cwd]);return{status:0}}});
 assert.equal(calls.filter(x=>x[0]==="npm ci").length,1);assert.ok(calls.some(x=>x[0]==="npm run build"&&x[1]===join(d,"apps","web")));assert.ok(result.every(x=>x.ok));assert.match(ci(c),/ci-apps-web:/);
 }finally{rmSync(d,{recursive:true,force:true});}
});
test("pnpm workspace patterns and exclusions",()=>{
 const d=temp();try{
 writeFileSync(join(d,"package.json"),JSON.stringify({packageManager:"pnpm@10.30.0"}));writeFileSync(join(d,"pnpm-workspace.yaml"),"packages:\n  - 'apps/*'\n  - '!apps/legacy'\n");writeFileSync(join(d,"pnpm-lock.yaml"),"");
 for(const name of ["web","legacy"]){mkdirSync(join(d,"apps",name),{recursive:true});writeFileSync(join(d,"apps",name,"package.json"),JSON.stringify({dependencies:{astro:"*"},scripts:{build:"astro build"}}));}
 writeFileSync(join(d,"apps","legacy","package-lock.json"),"{}");
 const c=detect(d);assert.equal(c.components.find(x=>x.name==="apps-web").packageManager,"pnpm");assert.equal(c.components.find(x=>x.name==="apps-legacy").setupPath,"apps/legacy");
 writeFileSync(join(d,"apps","web","package-lock.json"),"{}");assert.throws(()=>detect(d),/both local and shared/);
 }finally{rmSync(d,{recursive:true,force:true});}
});
test("missing workspace lockfile and unsupported patterns are explicit errors",()=>{
 const d=temp();try{
 writeFileSync(join(d,"package.json"),JSON.stringify({workspaces:["apps/*"]}));mkdirSync(join(d,"apps","web"),{recursive:true});writeFileSync(join(d,"apps","web","package.json"),JSON.stringify({dependencies:{astro:"*"},scripts:{build:"astro build"}}));
 assert.throws(()=>detect(d),/Exactly one lockfile/);
 writeFileSync(join(d,"package.json"),JSON.stringify({workspaces:["apps/{web,docs}"]}));assert.throws(()=>detect(d),/complex workspace glob/);
 }finally{rmSync(d,{recursive:true,force:true});}
});
test("shared setup is executed once locally and failures never appear as passes",()=>{
 const d=temp();try{
 const c={components:["a","b"].map(name=>({name,path:".",setup:"install",checks:[{name:"build",run:"build"}]}))};
 const calls=[];const r=verify(c,d,{setup:true,execute:cmd=>{calls.push(cmd);return{status:cmd==="install"?0:1}}});
 assert.deepEqual(calls,["install","build","build"]);assert.equal(r.filter(x=>!x.ok).length,2);
 }finally{rmSync(d,{recursive:true,force:true});}
});
test("reject path traversal, duplicated components and YAML injection through names",()=>{
 const d=temp();try{
 const make=(name,path=".")=>({name,path,checks:[{name:"build",run:"build"}],packageManager:"npm"});
 assert.throws(()=>verify({components:[make("web","..")]},d),/escapes/);
 assert.throws(()=>verify({components:[make("web"),make("web")]},d),/duplicate/);
 assert.throws(()=>ci({components:[make("web; bad")]}),/Invalid/);
 }finally{rmSync(d,{recursive:true,force:true});}
});
test("real shell exit codes are reflected in verification",()=>{
 const d=temp();try{
 const c={components:[{name:"web",path:".",checks:[{name:"pass",run:'node -e "process.exit(0)"'},{name:"fail",run:'node -e "process.exit(3)"'},{name:"after",run:'node -e "process.exit(0)"'}]}]};
 const r=verify(c,d);assert.deepEqual(r.map(x=>x.ok),[true,false,true]);
 }finally{rmSync(d,{recursive:true,force:true});}
});

// Keep the CI event policy and advisory review present across new adoptions.
test("CI filters PRs and pushes by literal baseBranch and supports manual dispatch",()=>{
 const component={name:"web",stack:"astro",packageManager:"npm"};
 for(const branch of ["main","master","release/stable"]){
   const output=ci({baseBranch:branch,components:[component]});
   const quoted=JSON.stringify(branch);
   assert.ok(output.includes("  pull_request:\n    branches: ["+quoted+"]\n  push:\n    branches: ["+quoted+"]\n  workflow_dispatch:"));
   assert.equal((output.match(/^  ci-web:$/gm)||[]).length,1);
 }
 assert.throws(()=>ci({baseBranch:"**",components:[component]}),/literal baseBranch/);
});
test("Claude Review is generated independently of credentials",()=>{
 const output=claudeReview({baseBranch:"master",language:"Español"});
 assert.ok(output.includes('branches: ["master"]'));
 assert.ok(output.includes("Write every comment in Español."));
 assert.ok(output.includes("name: Claude Review"));
 assert.ok(output.includes("anthropic_api_key: ${{ secrets.ANTHROPIC_API_KEY }}"));
 assert.ok(output.includes("github.actor != 'dependabot[bot]'"));
 assert.ok(!output.includes("<BASE BRANCH>")&&!output.includes("<RESPONSE LANGUAGE>"));
 assert.throws(()=>claudeReview({language:"English\ninvalid"}),/single-line/);
});
test("adoption writes both workflows without overwriting existing files",async()=>{
 const {spawnSync}=await import("node:child_process");
 const {fileURLToPath}=await import("node:url");
 const {existsSync,readFileSync}=await import("node:fs");
 const d=temp();try{
  writeFileSync(join(d,"package.json"),JSON.stringify({dependencies:{astro:"*"},scripts:{build:"astro build"}}));
  writeFileSync(join(d,"package-lock.json"),"{}");
  const script=fileURLToPath(new URL("../plugins/engineering-squad-astro/harness/adopt.mjs",import.meta.url));
  const config=detect(d);config.baseBranch="master";config.language="Español";
  writeFileSync(join(d,"approved.json"),JSON.stringify(config));
  const run=()=>spawnSync(process.execPath,[script,"--config","approved.json","--write"],{cwd:d,encoding:"utf8"});
  const result=run();assert.equal(result.status,0,result.stderr);
  const ciPath=join(d,".github/workflows/ci.yml"),reviewPath=join(d,".github/workflows/claude-review.yml");
  assert.ok(existsSync(ciPath)&&existsSync(reviewPath));
  assert.equal(readFileSync(ciPath,"utf8"),ci(config));
  assert.equal(readFileSync(reviewPath,"utf8"),claudeReview(config));
  assert.notEqual(run().status,0);
  assert.equal(readFileSync(reviewPath,"utf8"),claudeReview(config));
 }finally{rmSync(d,{recursive:true,force:true});}
});
