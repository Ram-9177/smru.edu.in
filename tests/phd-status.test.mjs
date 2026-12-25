import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import ts from "typescript";

// Whether the Ph.D. cycle takes applications is one switch. A page that says it by hand keeps saying it after the
// cycle changes, and applicants act on it.
const root = fileURLToPath(new URL("..", import.meta.url));
const SWITCH = "src/lib/shared/site-constants.ts";

function constants(open) {
  const source = readFileSync(path.join(root, SWITCH), "utf8").replace(
    /PHD_APPLICATIONS_OPEN: boolean = (?:true|false)/,
    `PHD_APPLICATIONS_OPEN: boolean = ${open}`,
  );
  const code = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const mod = { exports: {} };
  new Function("module", "exports", code)(mod, mod.exports);
  return mod.exports;
}

function sources(folder) {
  return readdirSync(path.join(root, folder), { withFileTypes: true }).flatMap((entry) => {
    const file = `${folder}/${entry.name}`;
    if (entry.isDirectory()) return sources(file);
    return /\.tsx?$/.test(entry.name) ? [file] : [];
  });
}

// The Ph.D. runs its own calendar (the Winter Session notification of 16 December 2026), not the UG/PG admission year.
test("the status line follows the switch and names the Ph.D. session and its dates", () => {
  for (const [open, word] of [[true, "open"], [false, "closed"]]) {
    const c = constants(open);
    assert.equal(c.PHD_APPLICATIONS_OPEN, open);
    assert.ok(c.PHD_ADMISSIONS_STATUS_MESSAGE.startsWith(`Ph.D. Admissions ${c.PHD_SESSION_LABEL}: Applications ${word}`));
    if (open) {
      for (const date of [c.PHD_APPLICATIONS_START, c.PHD_APPLICATIONS_END, c.PHD_ENTRANCE_TEST_DATE]) assert.ok(c.PHD_ADMISSIONS_STATUS_MESSAGE.includes(date), date);
    }
  }
});

test("no page states the Ph.D. status by hand", () => {
  const offenders = [];
  for (const file of [...sources("src/views"), ...sources("src/components"), ...sources("src/lib/seo"), ...sources("app")]) {
    readFileSync(path.join(root, file), "utf8").split("\n").forEach((line, index) => {
      const states = /applications (?:open|closed)\b|cycle complete\b/i.test(line);
      // "2026–27 cycle complete" labels a notice from that year, which stays true whatever the switch says.
      if (states && !/PHD_APPLICATIONS_OPEN|2026–27 cycle complete/i.test(line)) offenders.push(`${file}:${index + 1} ${line.trim().slice(0, 90)}`);
    });
  }
  assert.deepEqual(offenders, []);
});

test("while applications are open the Ph.D. page offers the application and leads with the current notification", () => {
  const page = readFileSync(path.join(root, "src/views/PhdAdmission.tsx"), "utf8");
  assert.match(page, /PHD_APPLICATIONS_OPEN[\s\S]{0,200}PHD_APPLY_URL/);
  // The July notice of the same year is a record: offered once, after the current one, under "Earlier Notices".
  const current = page.indexOf("PHD_NOTIFICATION_HREF");
  const earlier = page.indexOf("Earlier Notices");
  assert.ok(current > 0 && current < earlier && earlier < page.indexOf("PHD_JULY_NOTICE.href"));
  assert.equal(page.match(/PHD_JULY_NOTICE\.href/g).length, 1);
  // The revised schedule and addendum it superseded are no longer offered.
  assert.doesNotMatch(page, /Notice_Revised_Schedule_PhD_Admissions_2026_27|SMRU_PhD_Addendum/);
});

test("the Ph.D. page lists exactly the programmes on the admission form", () => {
  const form = [
    "Computer Science and Engineering (CSE)", "CSE (AIML)", "Computer Science", "Mechanical Engineering", "English",
    "Business Administration", "Physics", "Law", "Physiotherapy", "Occupational Therapy", "Speech & Hearing Sciences",
    "Audiology", "Special Education", "Inclusive Education", "Psychology", "Applied Psychology", "Clinical Psychology",
    "Rehabilitation Psychology",
  ];
  const { outputText } = ts.transpileModule(readFileSync(path.join(root, "src/data/phd-notice.ts"), "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  });
  const mod = { exports: {} };
  new Function("module", "exports", outputText)(mod, mod.exports);
  const listed = mod.exports.PHD_PROGRAMMES.flatMap((group) => group.programmes);
  assert.deepEqual([...listed].sort(), [...form].sort());
  assert.equal(mod.exports.PHD_PROGRAMME_COUNT, form.length);
  assert.match(readFileSync(path.join(root, "src/views/PhdAdmission.tsx"), "utf8"), /PHD_PROGRAMMES\.map/);
});

test("Call Us dials the Ph.D. enquiry number on Ph.D. pages only", () => {
  const { PHD_PHONE, SITE_CONTACT, callUsNumber } = constants(true);
  const notice = readFileSync(path.join(root, "src/data/phd-notice.ts"), "utf8");
  assert.ok(notice.includes(`phone: "${PHD_PHONE}"`) && notice.includes(`phoneHref: "tel:+91${PHD_PHONE}"`));
  for (const page of ["/phd-admissions", "/phd-admissions/", "/schools/law/legal-studies/phd-law/"]) {
    assert.equal(callUsNumber(page), PHD_PHONE, page);
  }
  for (const page of ["/", "/contact/", "/schools/law/legal-studies/llm/"]) {
    assert.equal(callUsNumber(page), SITE_CONTACT.primaryPhone, page);
  }
});
