import {test,expect} from "@playwright/test";
test("SSR and static HTML without JavaScript",async({browser})=>{
 const context=await browser.newContext({javaScriptEnabled:false});
 try {
  const page=await context.newPage();await page.goto("http://127.0.0.1:4329/");
  await expect(page.getByRole("heading")).toBeVisible();
  for(const id of ["static","load","idle","media","visible"])await expect(page.locator("#"+id)).toHaveText(id+": 0");
  await expect(page.locator("#only")).toHaveCount(0);
  await expect(page.getByText("Loading island")).toBeVisible();
  await expect(page.locator("#static").locator("xpath=ancestor::astro-island")).toHaveCount(0);
 } finally {await context.close();}
});
test("selective hydration and real interactions",async({page})=>{
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.goto("/");
 const check=async id=>{
  const b=page.locator("#"+id);await expect(b).toHaveAttribute("data-ready","true",{timeout:15000});await b.click();await expect(b).toHaveText(id+": 1");
 };
 await expect(page.locator("#static")).toHaveAttribute("data-ready","false");
 await page.locator("#static").click();await expect(page.locator("#static")).toHaveText("static: 0");
 await check("load");await check("idle");await check("only");
 await expect(page.locator("#media")).toHaveAttribute("data-ready","false");
 await expect(page.locator("#visible")).toHaveAttribute("data-ready","false");
 await page.setViewportSize({width:1200,height:800});await check("media");
 await page.locator("#visible").scrollIntoViewIfNeeded();await check("visible");
 expect(errors).toEqual([]);
});
