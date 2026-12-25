import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { loadTs } from "./helpers/load-ts.mjs";

// The course pages used to tell Ph.D. applicants that no entrance exam is announced, that eligibility is confirmed at
// counselling and to apply on the UG/PG portal, while the Registrar's notification says otherwise.
const root = fileURLToPath(new URL("..", import.meta.url));
const { schools } = loadTs("src/data/schools.ts");
const { PHD_NOTICE, PHD_PROGRAMMES } = loadTs("src/data/phd-notice.ts");
const { PHD_ENTRANCE_TEST_DATE } = loadTs("src/lib/shared/site-constants.ts");
const academic = loadTs("src/lib/seo/academic.ts");
const { getProgrammeAnswerFirst } = loadTs("src/lib/seo/programme-answer.ts");

const all = schools.flatMap((school) =>
  school.departments.flatMap((department) => department.programs.map((program) => ({ school, department, program }))),
);
const doctoral = all.filter(({ program }) => program.slug.startsWith("phd-"));
const listed = PHD_PROGRAMMES.flatMap((group) => group.programmes);
const pageText = ({ school, department, program }) =>
  [
    ...academic.buildProgramAnswers(school, department, program),
    ...academic.buildProgramFaqs(school, department, program),
  ].map((item) => `${item.question} ${item.answer}`).join("\n") +
  getProgrammeAnswerFirst({ school, department, program, schoolSlug: school.slug, departmentSlug: department.slug, programSlug: program.slug });

test("every Ph.D. course page gives the notification's eligibility and entrance examination", () => {
  assert.equal(doctoral.length, 18);
  for (const entry of doctoral) {
    const text = pageText(entry);
    const { slug } = entry.program;
    assert.ok(text.includes(PHD_NOTICE.eligibility.marks), `${slug}: marks`);
    assert.ok(text.includes(PHD_NOTICE.eligibility.exemption), `${slug}: exemption`);
    assert.ok(text.includes(PHD_ENTRANCE_TEST_DATE), `${slug}: test date`);
    assert.doesNotMatch(text, /no (?:university )?entrance exam|apply\.smru\.edu\.in|PhD PhD|counselling|software and intelligent/i, slug);
  }
});

test("a Ph.D. course page names the form only when its programme is on the admission form", () => {
  const { phdListedProgramme } = loadTs("src/lib/seo/phd-programme.ts");
  const unlisted = doctoral.filter(({ program }) => !phdListedProgramme(program)).map(({ program }) => program.slug).sort();
  assert.deepEqual(unlisted, ["phd-chemistry", "phd-mathematics", "phd-physiotherapy-neurology"]);
  for (const entry of doctoral) {
    const name = phdListedProgramme(entry.program);
    if (name) assert.ok(listed.includes(name), name);
    assert.equal(/Apply with the form on the Ph\.D\. Admissions page/.test(pageText(entry)), Boolean(name), entry.program.slug);
  }
});

test("Ph.D. tuition is the notification's, and absent where the notification names no discipline", () => {
  const { getProgrammeFee } = loadTs("src/data/programme-fees.ts");
  const annual = (slug) => {
    const { school, department } = doctoral.find(({ program }) => program.slug === slug);
    return getProgrammeFee(`/schools/${school.slug}/${department.slug}/${slug}`)?.annualINR;
  };
  for (const slug of ["phd-physiotherapy", "phd-occupational-therapy", "phd-audiology", "phd-speech-hearing", "phd-special-education", "phd-inclusive-education", "phd-psychology", "phd-applied-psychology", "phd-clinical-psychology", "phd-rehabilitation-psychology"]) assert.equal(annual(slug), 125000, slug);
  for (const slug of ["phd-cse", "phd-business-administration", "phd-law"]) assert.equal(annual(slug), 100000, slug);
  for (const slug of ["phd-physics", "phd-english", "phd-mathematics", "phd-chemistry"]) assert.equal(annual(slug), undefined, slug);
});

test("a school or department with a Ph.D. says the Ph.D. has an entrance examination", () => {
  for (const school of schools) {
    const has = school.departments.some((department) => department.programs.some((program) => program.slug.startsWith("phd-")));
    const exam = academic.buildSchoolFaqs(school).find((item) => /entrance exam/.test(item.question)).answer;
    assert.equal(exam.includes(PHD_ENTRANCE_TEST_DATE), has, school.slug);
    for (const department of school.departments) {
      const own = department.programs.some((program) => program.slug.startsWith("phd-"));
      const answer = academic.buildDepartmentFaqs(school, department).find((item) => /entrance exam/.test(item.question)).answer;
      assert.equal(answer.includes(PHD_ENTRANCE_TEST_DATE), own, department.slug);
    }
  }
});

test("no page says there is no entrance exam without the Ph.D.'s", () => {
  for (const file of ["src/views/ExamNotification.tsx", "app/exam-notification/page.tsx", "src/lib/seo/home-faqs.ts"]) {
    assert.match(readFileSync(path.join(root, file), "utf8"), /PHD_ENTRANCE_NOTE/, file);
  }
  assert.doesNotMatch(readFileSync(path.join(root, "src/lib/seo/info-pages.ts"), "utf8"), /"Announcement pending"/);
});

test("other courses keep their admission wording", () => {
  const bpt = all.find(({ program }) => program.slug === "bpt");
  assert.match(pageText(bpt), /apply\.smru\.edu\.in/);
  assert.ok(!pageText(bpt).includes(PHD_ENTRANCE_TEST_DATE));
});

test("the Ph.D. enquiry number is the one the owner gave", () => {
  assert.equal(PHD_NOTICE.enquiries.phone, "9640554060");
  assert.equal(PHD_NOTICE.enquiries.phoneHref, "tel:+919640554060");
});

test("Ph.D. pages call the Ph.D. number, and every other page the general one", () => {
  const { SITE_CONTACT, callNumber } = loadTs("src/lib/shared/site-constants.ts");
  const phdPages = doctoral.map(({ school, department, program }) => `/schools/${school.slug}/${department.slug}/${program.slug}/`);
  for (const page of ["/phd-admissions/", "/research/", ...phdPages]) assert.equal(callNumber(page), "9640554060", page);
  for (const page of ["/", "/admissions/", "/schools/", "/contact/"]) assert.equal(callNumber(page), SITE_CONTACT.primaryPhone, page);
});

test("every Apply on a Ph.D. page, course pages included, is the Desk's form; other pages keep the portal", () => {
  const { PHD_APPLY_URL, isPhdFormPage, resolveApplyLink } = loadTs("src/lib/shared/site-constants.ts");
  const paths = doctoral.map(({ school, department, program }) => `/schools/${school.slug}/${department.slug}/${program.slug}`);
  for (const pathname of ["/phd-admissions", "/phd-admissions/", ...paths, ...paths.map((item) => `${item}/`)]) {
    assert.ok(isPhdFormPage(pathname), pathname);
    assert.equal(resolveApplyLink({ pathname }), PHD_APPLY_URL, pathname);
  }
  for (const pathname of ["/", "/admissions/", "/schools/law/", "/schools/law/legal-studies/", "/schools/health-allied-health-sciences/physiotherapy/bpt/"]) {
    assert.ok(!isPhdFormPage(pathname), pathname);
    assert.equal(resolveApplyLink({ pathname }), "https://apply.smru.edu.in", pathname);
  }
  const read = (file) => readFileSync(path.join(root, file), "utf8");
  assert.match(read("src/views/Program.tsx"), /navigate\.push\(PHD_APPLY_URL\)/);
  assert.match(read("src/views/Program.tsx"), /partners\.length > 0 && !isPhd/); // that card links to the portal
  assert.match(read("src/views/Admissions.tsx"), /PHD_APPLICATIONS_OPEN \? PHD_APPLY_URL : "\/phd-admissions"/);
});
