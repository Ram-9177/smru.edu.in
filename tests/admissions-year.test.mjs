import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import ts from "typescript";

// The admission year the site markets is one line in site-constants.ts. A year typed by hand is how a page ends up
// advertising last year's admissions.
const root = fileURLToPath(new URL("..", import.meta.url));

// Records, not marketing: notices, events, official documents and dated pages keep the year they carry.
const RECORDS = [
  "src/components/developer/",
  "src/components/icons/",
  "src/data/careers.ts",
  "src/data/compliance-pages.ts",
  "src/data/developer/",
  "src/data/events.ts",
  "src/data/governance-minutes.ts",
  "src/data/nasha-mukt-campus.ts",
  "src/data/phd-notice.ts",
  "src/data/ugc-proforma.ts",
  "src/lib/developer/",
  "src/lib/seo/sitemap.ts",
  "src/lib/shared/official-documents.ts",
  "src/views/Careers.tsx",
];
const MARKETING = /admission|enrol|session|intake|apply now|registration open|eligibility|fees|courses|which to choose|pathways for|b\.sc nursing/i;
const FACTS = [
  /Act No\. 10 of 2026|Ordinance No\. 2 of 2025/, // establishment
  /^export const PHD_[A-Z_]+ = "/, // the Ph.D. notification's own session, dates and file
  /^const ADMISSIONS_INTAKE = 20\d\d;$/, // the setting itself
  /CONTENT_LAST_UPDATED = /, // when a page was last updated
  /slug: "[a-z-]+-2026(?:-[a-z]+)?"/, // published addresses do not change with the year
];

function sources(folder) {
  return readdirSync(path.join(root, folder), { withFileTypes: true }).flatMap((entry) => {
    const file = `${folder}/${entry.name}`;
    if (entry.isDirectory()) return sources(file);
    return /\.tsx?$/.test(entry.name) ? [file] : [];
  });
}

function constants() {
  const code = ts.transpileModule(readFileSync(path.join(root, "src/lib/shared/site-constants.ts"), "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const mod = { exports: {} };
  new Function("module", "exports", code)(mod, mod.exports);
  return mod.exports;
}

test("the academic session follows the admission year", () => {
  const { ADMISSIONS_YEAR, ADMISSIONS_SESSION, ADMISSIONS_SESSION_LABEL } = constants();
  assert.match(ADMISSIONS_YEAR, /^20\d\d$/);
  const next = String(Number(ADMISSIONS_YEAR) + 1).slice(-2);
  assert.equal(ADMISSIONS_SESSION, `${ADMISSIONS_YEAR}-${next}`);
  assert.equal(ADMISSIONS_SESSION_LABEL, `${ADMISSIONS_YEAR}–${next}`);
});

test("no page types the admission year by hand", () => {
  const offenders = [];
  for (const file of [...sources("src"), ...sources("app")]) {
    if (RECORDS.some((record) => file.startsWith(record))) continue;
    readFileSync(path.join(root, file), "utf8").split("\n").forEach((line, index) => {
      if (!/\b20(?:2[4-9]|3\d)\b/.test(line) || !MARKETING.test(line)) return;
      if (!FACTS.some((fact) => fact.test(line))) offenders.push(`${file}:${index + 1} ${line.trim().slice(0, 110)}`);
    });
  }
  assert.deepEqual(offenders, []);
});
