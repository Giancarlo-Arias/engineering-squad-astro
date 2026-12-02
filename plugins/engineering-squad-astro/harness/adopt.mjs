#!/usr/bin/env node
import { readFileSync, existsSync, mkdirSync, writeFileSync, copyFileSync } from "node:fs";
import { resolve, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
export function detect(root) {
  const pkg=JSON.parse(readFileSync(join(root,"package.json"),"utf8"));
  if(!pkg.dependencies?.astro&&!pkg.devDependencies?.astro)throw Error("No Astro dependency in this project");
  const locks=[["pnpm","pnpm-lock.yaml"],["npm","package-lock.json"],["yarn","yarn.lock"],["bun","bun.lock"],["bun","bun.lockb"]].filter(([,f])=>existsSync(join(root,f)));
  const managers=[...new Set(locks.map(([m])=>m))];
  if(managers.length!==1)throw Error("Exactly one lockfile family required; inspect workspaces manually");
  const manager=managers[0];
  const managerVersion=pkg.packageManager?.split('@').slice(1).join('@')?.split('+')[0];
  if(pkg.packageManager&&pkg.packageManager.split("@")[0]!==manager)throw Error("packageManager and lockfile conflict");
  const setup={npm:"npm ci",pnpm:"pnpm install --frozen-lockfile",yarn:"yarn install --immutable",bun:"bun install --frozen-lockfile"}[manager];
  const scripts=pkg.scripts??{};
  if(!scripts.build)throw Error("Astro build script missing");
  const checkNames=["check","lint","format:check","test","build","test:e2e"].filter(x=>typeof scripts[x]==="string"&&scripts[x].trim());
  const run=name=>manager+" run "+name;
  return {version:1,baseBranch:"main",components:[{name:"web",path:".",stack:"astro",agent:"engineering-squad-astro:astro-engineer",packageManager:manager,packageManagerVersion:managerVersion,setup,checks:checkNames.map(name=>({name,run:run(name)})),format:[],lint:[],start:scripts.dev?{run:run("dev"),port:4321,health:"http://localhost:4321/"}:undefined}],forbidden:[],protectedPaths:[],stopCheck:true,builtinPatterns:true,subagentBuild:false,dependencies:{denied:[],review:[]}};
}
export function ci(config){
  const manager=config.components[0].packageManager;
  const version=config.components[0].packageManagerVersion;
  const init=manager==="pnpm"?(version?"      - uses: pnpm/action-setup@v4\n        with:\n          version: "+JSON.stringify(version)+"\n":"      - uses: pnpm/action-setup@v4\n        with:\n          version: 10\n"):manager==="yarn"?"      - run: corepack enable\n":manager==="bun"?"      - uses: oven-sh/setup-bun@v2\n":"";
  return "name: CI\non:\n  push:\n  pull_request:\npermissions:\n  contents: read\njobs:\n  ci-web:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v7\n        with:\n          persist-credentials: false\n      - uses: actions/setup-node@v7\n        with:\n          node-version: 22\n"+init+"      - run: node .claude/engineering-squad-astro-harness/verify.mjs --setup\n";
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const root=process.cwd(),config=detect(root),workflow=ci(config);
  if(!process.argv.includes("--write")){console.log(JSON.stringify(config,null,2));console.log(workflow);}
  else{
    const targets=[join(root,".claude/engineering-squad-astro.json"),join(root,".github/workflows/ci.yml"),join(root,".claude/engineering-squad-astro-harness/verify.mjs")];
    if(targets.some(existsSync))throw Error("Existing file: review and merge manually; no overwrite");
    for(const path of targets)mkdirSync(dirname(path),{recursive:true});
    writeFileSync(targets[0],JSON.stringify(config,null,2)+"\n");writeFileSync(targets[1],workflow);
    copyFileSync(join(dirname(fileURLToPath(import.meta.url)),"verify.mjs"),targets[2]);
    console.log("Created config, CI and shared harness.");
  }
}
