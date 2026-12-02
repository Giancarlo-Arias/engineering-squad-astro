import test from "node:test";import assert from "node:assert/strict";import {readFileSync} from "node:fs";
test("heading and reduced motion",()=>{const s=readFileSync("src/pages/index.astro","utf8");assert.match(s,/<h1[^>]*>Build a better website<\/h1>/);assert.match(s,/prefers-reduced-motion:\s*reduce/);});
