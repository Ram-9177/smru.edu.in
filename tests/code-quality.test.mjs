import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

const root = new URL("../", import.meta.url);
const read = (file) => readFile(new URL(file, root), "utf8");
const CODE_ROOTS = ["app", "src/components", "src/context", "src/data", "src/hooks", "src/lib", "src/types", "src/views"];

async function sources(dir) {
  const entries = await readdir(new URL(`${dir}/`, root), { recursive: true, withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile() && /\.tsx?$/.test(entry.name))
    .map((entry) => path.relative(root.pathname, path.join(entry.parentPath, entry.name)));
}

test("type checking stays strict and no file opts out of it", async () => {
  const { compilerOptions } = JSON.parse(await read("tsconfig.json"));
  for (const option of ["strict", "noUnusedLocals", "noUnusedParameters", "noFallthroughCasesInSwitch"]) {
    assert.equal(compilerOptions[option], true, option);
  }
  for (const option of ["strictNullChecks", "noImplicitAny"]) assert.notEqual(compilerOptions[option], false, option);

  const files = (await Promise.all(CODE_ROOTS.map(sources))).flat();
  assert.ok(files.length > 200, "the source folders were found");
  for (const file of files) assert.doesNotMatch(await read(file), /@ts-(nocheck|ignore)/, file);
});

// Pages are built once and opened later. A year read from the clock while the page loads differs from the built text
// after New Year, which React reports as an error on every page.
test("the year in the phone menu starts as the year of the build", async () => {
  const menu = await read("src/components/MobileMenu.tsx");
  assert.match(menu, /useState\(buildYear\)/);
  assert.match(menu, /useEffect\(\(\) => setYear\(new Date\(\)\.getFullYear\(\)\), \[\]\)/);
  assert.equal(menu.match(/new Date\(/g).length, 1, "the clock is read only after loading");
  assert.match(await read("app/layout.tsx"), /<AppShell buildYear=\{new Date\(\)\.getFullYear\(\)\}/);
});
