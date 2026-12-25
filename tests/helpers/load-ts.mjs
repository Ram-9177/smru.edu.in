import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

// Runs a site module with the real modules it imports ("@/..." and relative), so a test checks what a page is given,
// not how the source is written. For data and SEO builders; it does not render components.
const root = fileURLToPath(new URL("../..", import.meta.url));
const nodeRequire = createRequire(import.meta.url);
const cache = new Map();

function resolve(base) {
  return [base, `${base}.ts`, `${base}.tsx`, `${base}/index.ts`].find((file) => /\.tsx?$/.test(file) && existsSync(file));
}

export function loadTs(file) {
  const absolute = path.resolve(root, file);
  if (cache.has(absolute)) return cache.get(absolute).exports;
  const mod = { exports: {} };
  cache.set(absolute, mod);
  const { outputText } = ts.transpileModule(readFileSync(absolute, "utf8"), {
    fileName: absolute,
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
  });
  const load = (id) => {
    if (!id.startsWith("@/") && !id.startsWith(".")) return nodeRequire(id);
    const target = resolve(id.startsWith("@/") ? path.join(root, "src", id.slice(2)) : path.resolve(path.dirname(absolute), id));
    if (!target) throw new Error(`${id} not found from ${file}`);
    return loadTs(target);
  };
  new Function("module", "exports", "require", outputText)(mod, mod.exports, load);
  return mod.exports;
}
