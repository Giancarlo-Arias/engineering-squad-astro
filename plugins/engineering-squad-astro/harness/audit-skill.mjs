#!/usr/bin/env node
import { readdirSync,lstatSync,readFileSync } from "node:fs";
import { join,relative,resolve } from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
export function audit(root){
  const findings=[],files=[];
  function walk(dir){
    for(const name of readdirSync(dir).sort()){
      const path=join(dir,name),stat=lstatSync(path),rel=relative(root,path).replaceAll("\\","/");
      if(stat.isSymbolicLink()){findings.push({path:rel,risk:"symlink"});continue;}
      if(stat.isDirectory()){if([".git","node_modules"].includes(name)){findings.push({path:rel,risk:"excluded directory"});continue;}walk(path);continue;}
      if(!stat.isFile()||stat.size>2_000_000){findings.push({path:rel,risk:"nonregular or large file"});continue;}
      const bytes=readFileSync(path);files.push({path:rel,sha256:createHash("sha256").update(bytes).digest("hex")});
      if(/\.(?:m?js|cjs|ts|py|sh|ps1|bat|cmd|exe|wasm|jar|zip)$/i.test(name))findings.push({path:rel,risk:"executable or archive requires review"});
      if(bytes.includes(0)){findings.push({path:rel,risk:"binary requires review"});continue;}
      if(/(?:curl|wget)[^\n|]*\|\s*(?:ba)?sh|dangerously-skip-permissions|ignore (?:all |previous |prior )?instructions|printenv|child_process|subprocess|(?:fetch|requests\.post)\s*\(/i.test(bytes.toString("utf8")))findings.push({path:rel,risk:"potential execution, network or instruction override"});
    }
  }
  walk(root);
  if(!files.some(f=>/(^|\/)(LICENSE|LICENCE|COPYING)(?:\.[^/]*)?$/i.test(f.path)))findings.push({risk:"license file missing"});
  if(!files.some(f=>/(^|\/)SKILL\.md$/.test(f.path)))findings.push({risk:"SKILL.md missing"});
  return {status:findings.length?"needs-security-review":"static-check-passed",files,findings,treeHash:createHash("sha256").update(JSON.stringify(files)).digest("hex")};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  if(!process.argv[2])throw Error("Usage: node audit-skill.mjs <quarantined-directory>");
  const r=audit(resolve(process.argv[2]));console.log(JSON.stringify(r,null,2));if(r.findings.length)process.exitCode=2;
}
