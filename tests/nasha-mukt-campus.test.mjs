import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import ts from "typescript";

const root = fileURLToPath(new URL("..", import.meta.url));
const read = (file) => readFileSync(path.join(root, file), "utf8");

function committee() {
  const code = ts.transpileModule(read("src/data/nasha-mukt-campus.ts"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const mod = { exports: {} };
  new Function("module", "exports", code)(mod, mod.exports);
  return mod.exports;
}

test("the download button's file exists and its size is right", () => {
  const { NMCC_ORDER } = committee();
  const file = path.join(root, "public", NMCC_ORDER.href);
  assert.ok(existsSync(file));
  assert.equal(statSync(file).size, NMCC_ORDER.bytes);
});

test("the committee has the order's 15 members, in order, with one chairperson and one Nodal Officer", () => {
  const { NMCC_MEMBERS } = committee();
  assert.deepEqual(NMCC_MEMBERS.map((member) => member.no), Array.from({ length: 15 }, (_, index) => index + 1));
  for (const role of ["Patron", "Chairperson", "Nodal Officer"]) {
    assert.equal(NMCC_MEMBERS.filter((member) => member.role === role).length, 1, role);
  }
});

test("the page is linked from the footer and Mandatory Disclosure", () => {
  assert.match(read("src/components/Footer.tsx"), /href="\/nasha-mukt-campus"/);
  assert.match(read("app/mandatory-disclosure/page.tsx"), /link: "\/nasha-mukt-campus"/);
});
