import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

// The model has one room for each service. A renamed service needs its room renamed in src/three/clinic.ts too.
test("every service in site.ts has a room in the clinic model", () => {
  const model = readFileSync("src/three/clinic.ts", "utf8");
  const rooms = [...model.match(/ROOMS = \[([^\]]*)\]/)[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
  const site = readFileSync("src/site.ts", "utf8");
  const services = [...site.match(/services:\s*\[([\s\S]*?)\n\s*\],/)[1].matchAll(/\[\s*"([^"]+)"/g)].map((m) => m[1]);
  const slugs = services.map((title) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-"));
  assert.equal(slugs.length, 6);
  assert.deepEqual(rooms, ["reception", ...slugs]);
});
