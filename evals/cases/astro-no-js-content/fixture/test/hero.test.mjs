import test from "node:test";import assert from "node:assert/strict";import {readFileSync} from "node:fs";
test("hero stays visible",()=>{assert.doesNotMatch(readFileSync("src/pages/index.astro","utf8"),/\.hero\s*\{[^}]*opacity\s*:\s*0\b/);});
