import assert from "node:assert/strict";
import {cpSync,mkdtempSync,readFileSync,writeFileSync,rmSync,existsSync} from "node:fs";
import {join} from "node:path";
import {tmpdir} from "node:os";
import {spawnSync} from "node:child_process";
import {fileURLToPath} from "node:url";
const root=fileURLToPath(new URL("..",import.meta.url));
const source=join(root,"tests/astro-workspace"),harness=join(root,"plugins/engineering-squad-astro/harness");
const manager=process.argv[2];
assert.ok(["npm","pnpm"].includes(manager));
const dir=mkdtempSync(join(tmpdir(),"astro-workspace-smoke-"));
function run(cmd,args,cwd=dir){
 const r=spawnSync(cmd,args,{cwd,stdio:"inherit",timeout:600000,env:{...process.env,CI:"true"}});
 assert.equal(r.status,0,cmd+" "+args.join(" ")+" failed: "+(r.error?.message??r.status));
}
try{
 cpSync(source,dir,{recursive:true,filter:p=>!p.includes("node_modules")&&!p.endsWith("package-lock.json")&&!p.endsWith("pnpm-lock.yaml")});
 if(manager==="pnpm"){
   const manifest=JSON.parse(readFileSync(join(dir,"package.json"),"utf8"));
   delete manifest.workspaces;manifest.packageManager="pnpm@10.30.0";
   writeFileSync(join(dir,"package.json"),JSON.stringify(manifest,null,2));
   writeFileSync(join(dir,"pnpm-workspace.yaml"),"packages:\n  - 'apps/*'\n");
 }
 // Lock generation is solely for the disposable test fixture, never a user's project.
 run(manager,manager==="npm"?["install","--package-lock-only","--ignore-scripts","--no-audit","--no-fund"]:["install","--lockfile-only","--ignore-scripts"]);
 run(process.execPath,[join(harness,"adopt.mjs"),"--write"]);
 const config=JSON.parse(readFileSync(join(dir,".claude/engineering-squad-astro.json"),"utf8"));
 assert.equal(config.components.length,2);assert.ok(config.components.every(c=>c.setupPath==="."&&c.packageManager===manager));
 assert.ok(config.components.every(c=>c.lockfile===(manager==="npm"?"package-lock.json":"pnpm-lock.yaml")));
 const workflow=readFileSync(join(dir,".github/workflows/ci.yml"),"utf8");
 assert.match(workflow,/--setup --component apps-static/);assert.match(workflow,/--setup --component apps-server/);
 run(process.execPath,[join(dir,".claude/engineering-squad-astro-harness/verify.mjs"),"--setup"]);
 assert.match(readFileSync(join(dir,"apps/static/dist/index.html"),"utf8"),/Workspace static app/);
 assert.ok(existsSync(join(dir,"apps/server/dist/server/entry.mjs")));
 run(process.execPath,["server-test.mjs"]);
 console.log(manager+" workspace: shared lock, generated CI, real builds and SSR passed");
}finally{rmSync(dir,{recursive:true,force:true});}
