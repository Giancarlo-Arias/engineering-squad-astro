#!/usr/bin/env node
import { readFileSync, existsSync, mkdirSync, writeFileSync, copyFileSync, readdirSync, lstatSync } from "node:fs";
import { resolve, dirname, join, relative, basename } from "node:path";
import { fileURLToPath } from "node:url";
import { checkConfig } from "./verify.mjs";

const lockNames = [["pnpm","pnpm-lock.yaml"],["npm","package-lock.json"],["yarn","yarn.lock"],["bun","bun.lock"],["bun","bun.lockb"]];
const ignored = new Set(["node_modules",".git",".astro",".claude","dist","build","coverage",".cache",".output",".netlify",".vercel"]);
const readJson = path => JSON.parse(readFileSync(path,"utf8"));
const astroDep = pkg => pkg.dependencies?.astro || pkg.devDependencies?.astro;
const portable = p => p.replaceAll("\\","/");
function manifests(root) {
  const list=[];
  function walk(dir) {
    const file=join(dir,"package.json");
    if(existsSync(file) && !lstatSync(file).isSymbolicLink()) list.push({dir,pkg:readJson(file)});
    for (const e of readdirSync(dir,{withFileTypes:true})) if(e.isDirectory()&&!e.name.startsWith(".")&&!ignored.has(e.name)) walk(join(dir,e.name));
  }
  walk(root);
  return list;
}
function runtime(dir,pkg,root) {
  for (const folder of [...new Set([dir,root])]) for(const file of [".nvmrc",".node-version"]) {
    const path=join(folder,file);
    if(existsSync(path)) {
      const value=readFileSync(path,"utf8").trim();
      if(!/^(?:v?\d+(?:\.\d+){0,2}|lts\/[a-z]+|node)$/.test(value)) throw Error("Review Node version in " + portable(relative(root,path)));
      return {nodeVersionFile:portable(relative(root,path))};
    }
  }
  const value=pkg.engines?.node;
  if(value && /^\d+(?:\.\d+){0,2}$/.test(value)) return {nodeVersion:value};
  return {nodeVersion:"24",runtimeNote:value ? "Review engines.node constraint: "+value : "Review default Node 24 before adopting"};
}
export function detect(root) {
  root=resolve(root);
  const found=manifests(root).filter(x=>astroDep(x.pkg));
  if(!found.length)throw Error("No Astro dependency in this project; initialize Astro separately first");
  const rootPkg=existsSync(join(root,"package.json"))?readJson(join(root,"package.json")):{};
  if((rootPkg.workspaces || existsSync(join(root,"pnpm-workspace.yaml"))) && found.some(x=>x.dir!==root))
    throw Error("Shared workspace detected: review package-manager root and scoped checks; provide --config <approved-plan.json>");
  const names=new Set(), ports=new Set();
  const components=found.map(({dir,pkg},i)=>{
    const path=portable(relative(root,dir))||".";
    const locks=lockNames.filter(([,f])=>existsSync(join(dir,f)));
    const managers=[...new Set(locks.map(([m])=>m))];
    if(managers.length!==1)throw Error("Exactly one lockfile family required for "+path+"; inspect workspaces manually");
    const manager=managers[0],managerVersion=pkg.packageManager?.split("@").slice(1).join("@")?.split("+")[0];
    if(pkg.packageManager&&pkg.packageManager.split("@")[0]!==manager)throw Error("packageManager and lockfile conflict in "+path);
    const yarnClassic=manager==="yarn"&&(managerVersion?.startsWith("1.")||(!managerVersion&&!existsSync(join(dir,".yarnrc.yml"))));
    const setup={npm:"npm ci",pnpm:"pnpm install --frozen-lockfile",yarn:yarnClassic?"yarn install --frozen-lockfile":"yarn install --immutable",bun:"bun install --frozen-lockfile"}[manager];
    const scripts=pkg.scripts??{};
    if(typeof scripts.build!=="string"||!scripts.build.trim())throw Error("Astro build script missing in "+path);
    const checks=["check","typecheck","lint","format:check","test","build","test:e2e"].filter(x=>typeof scripts[x]==="string"&&scripts[x].trim());
    const run=name=>manager+" run "+name;
    let name=path==="."?"web":path.replace(/[^a-zA-Z0-9_-]+/g,"-").replace(/^-+/,"");
    if(!name)name="web";
    const prefix=name;for(let j=2;names.has(name);j++)name=prefix+"-"+j;names.add(name);
    let port=4321+i;
    const match=typeof scripts.dev==="string"&&scripts.dev.match(/--port(?:=|\s+)(\d+)/);
    if(match)port=Number(match[1]);else if(found.length>1&&scripts.dev)port=undefined;
    if(port&&ports.has(port))port=undefined;if(port)ports.add(port);
    const dev=scripts.dev&&port?{run:run("dev"),port,health:"http://localhost:"+port+"/"}:undefined;
    const deps={...pkg.dependencies,...pkg.devDependencies};
    const format=deps.prettier&&existsSync(join(dir,"node_modules","prettier","bin","prettier.cjs"))?[{glob:"**/*.{astro,ts,tsx,js,jsx,css,json,md}",run:["node","node_modules/prettier/bin/prettier.cjs","--write","{file}"]}]:[];
    return {name,path,stack:"astro",agent:"engineering-squad-astro:astro-engineer",packageManager:manager,packageManagerVersion:managerVersion,lockfile:portable(relative(root,join(dir,locks[0][1]))),...runtime(dir,pkg,root),setup,checks:checks.map(name=>({name,run:run(name)})),format,lint:[],start:dev};
  });
  return {version:1,baseBranch:"main",components,forbidden:[],protectedPaths:[],stopCheck:true,builtinPatterns:true,subagentBuild:false,dependencies:{denied:[],review:[]}};
}
function plainVersion(value) {
  if(!/^[0-9]+(?:\.[0-9]+){0,2}(?:-[A-Za-z0-9.-]+)?$/.test(value))throw Error("Provide an exact or major package manager version");
  return value;
}
const q = JSON.stringify;
export function ci(config) {
  if(!Array.isArray(config.components)||!config.components.length)throw Error("No CI components");
  const jobs=[], names=new Set();
  for(const c of config.components) {
    if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(c.name??"")||names.has(c.name))throw Error("Invalid or duplicate CI component");
    names.add(c.name);
    if(c.stack && c.stack!=="astro")throw Error("Only Astro components can be adopted");
    if(!["npm","pnpm","yarn","bun"].includes(c.packageManager))throw Error("Review CI toolchain for "+c.name+"; unsupported package manager");
    const manager=c.packageManager, version=c.packageManagerVersion;
    const steps=["  ci-"+c.name+":","    name: ci-"+c.name,"    runs-on: ubuntu-latest","    timeout-minutes: 25","    env:","      CI: 'true'","    steps:","      - uses: actions/checkout@v7","        with:","          persist-credentials: false","      - uses: actions/setup-node@v7","        with:"];
    if(c.nodeVersionFile)steps.push("          node-version-file: "+q(c.nodeVersionFile));else steps.push("          node-version: "+q(c.nodeVersion??"24"));
    if(manager==="pnpm")steps.push("      - name: Set up pnpm","        run: npm install --global pnpm@"+plainVersion(version??"10"));
    if(manager==="yarn"){if(!version)throw Error("Provide Yarn version in approved config");steps.push("      - name: Set up Yarn","        run: npm install --global corepack && corepack enable && corepack prepare yarn@"+plainVersion(version)+" --activate");}
    if(manager==="bun") {if(!version)throw Error("Provide Bun version in approved config");steps.push("      - name: Set up Bun","        run: npm install --global bun@"+plainVersion(version));}
    if(manager==="npm"&&version)steps.push("      - name: Set up npm","        run: npm install --global npm@"+plainVersion(version));
    steps.push("      - name: Shared verification","        run: node .claude/engineering-squad-astro-harness/verify.mjs --setup --component "+c.name);
    jobs.push(steps.join("\n"));
  }
  return ["name: CI","on:","  push:","  pull_request:","permissions:","  contents: read","concurrency:","  group: ci-${{ github.ref }}","  cancel-in-progress: true","jobs:",...jobs,""].join("\n");
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  try {
    const root=process.cwd(),args=process.argv.slice(2);let manual,write=false;
    for(let i=0;i<args.length;i++){if(args[i]==="--write")write=true;else if(args[i]==="--config"&&args[i+1])manual=args[++i];else throw Error("Unknown or incomplete argument: "+args[i]);}
    const config=manual?readJson(resolve(root,manual)):detect(root);
    checkConfig(config,root);
    const workflow=ci(config);
    const targets=[join(root,".claude/engineering-squad-astro.json"),join(root,".github/workflows/ci.yml"),join(root,".claude/engineering-squad-astro-harness/verify.mjs")];
    if(!write){console.log(JSON.stringify(config,null,2));console.log(workflow);console.log("Existing targets (review and merge manually):",targets.filter(existsSync).map(x=>portable(relative(root,x))).join(", ")||"none");}
    else{
      if(targets.some(existsSync))throw Error("Existing file: review and merge manually; no overwrite");
      for(const path of targets)mkdirSync(dirname(path),{recursive:true});
      writeFileSync(targets[0],JSON.stringify(config,null,2)+"\n",{flag:"wx"});
      writeFileSync(targets[1],workflow,{flag:"wx"});
      copyFileSync(join(dirname(fileURLToPath(import.meta.url)),"verify.mjs"),targets[2]);
      console.log("Created config, CI and shared harness. Complete profile, permissions and repository-file checkpoints through adopt.");
    }
  } catch(error){console.error(error.message);process.exitCode=1;}
}
