import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { chromium } from "@playwright/test";
const url="http://127.0.0.1:4331";
const server=spawn(process.execPath,["dist/server/entry.mjs"],{cwd:"apps/server",env:{...process.env,HOST:"127.0.0.1",PORT:"4331"},stdio:"inherit"});
let browser;
try{
 let ready=false;
 for(let i=0;i<120;i++){
  if(server.exitCode!==null)throw Error("SSR server exited");
  try{const response=await fetch(url);if(response.ok){ready=true;break;}}catch{}
  await new Promise(r=>setTimeout(r,250));
 }
 assert.ok(ready,"SSR server failed to start");
 browser=await chromium.launch();
 const plain=await browser.newContext({javaScriptEnabled:false});
 const page=await plain.newPage();await page.goto(url);
 assert.equal(await page.locator("h1").textContent(),"Workspace SSR app");
 assert.equal(await page.locator("#fallback").textContent(),"Loading server island");
 assert.equal(await page.locator("#runtime").count(),0);await plain.close();
 const context=await browser.newContext();await context.addCookies([{name:"smoke",value:"server-cookie",url}]);
 const live=await context.newPage();const errors=[];live.on("pageerror",e=>errors.push(e.message));
 await live.goto(url);await live.locator("#runtime").waitFor({timeout:20000});
 assert.equal(await live.locator("#runtime").textContent(),"Runtime island: server-cookie");
 assert.equal(await live.locator("#fallback").count(),0);assert.deepEqual(errors,[]);
 await context.close();console.log("SSR server island: fallback and runtime cookie rendering passed");
}finally{if(browser)await browser.close();server.kill();}
