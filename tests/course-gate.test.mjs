import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { runInNewContext } from "node:vm";
import { loadTs } from "./helpers/load-ts.mjs";

// Courses open after one short form (PROJECT.md §3). School names stay visible; nobody is locked out when the form
// itself cannot be shown; and the browser keeps no personal data.
const root = fileURLToPath(new URL("..", import.meta.url));
const read = (file) => readFileSync(path.join(root, file), "utf8");

const storage = (broken = false) => {
  const items = new Map();
  const guard = () => { if (broken) throw new Error("storage is blocked"); };
  return {
    items,
    getItem: (key) => { guard(); return items.get(key) ?? null; },
    setItem: (key, value) => { guard(); items.set(key, String(value)); },
  };
};

function browser({ broken = false } = {}) {
  const attributes = new Map();
  const documentElement = {
    getAttribute: (name) => attributes.get(name) ?? null,
    setAttribute: (name, value) => void attributes.set(name, value),
    removeAttribute: (name) => void attributes.delete(name),
  };
  return { document: { documentElement }, localStorage: storage(broken), sessionStorage: storage(broken) };
}

// A page load: the head script, then the site's own code, in the same browser.
function visit(env) {
  env.document.documentElement.removeAttribute("data-courses");
  const gate = loadTs("src/lib/leads/course-gate.ts");
  runInNewContext(gate.COURSE_GATE_SCRIPT, env);
  Object.assign(globalThis, env);
  return gate;
}

test("a first visit is locked, and one form opens the courses on every later visit", () => {
  const env = browser();
  const gate = visit(env);
  assert.equal(gate.coursesOpen(), false);
  let told = 0;
  const stop = gate.onCoursesChange(() => told++);
  gate.openCourses();
  stop();
  assert.equal(gate.coursesOpen(), true);
  assert.equal(told, 1, "what is on screen is told to change at once");
  assert.equal(visit(env).coursesOpen(), true);
});

test("the browser remembers only that the form was filled, no personal data", () => {
  const env = browser();
  visit(env).openCourses();
  assert.deepEqual([...env.localStorage.items.values()], ["open"]);
});

test("a send refused by the hourly limit opens the courses for this visit only", () => {
  const env = browser();
  visit(env).openCourses({ thisVisitOnly: true });
  assert.equal(visit(env).coursesOpen(), true);
  env.sessionStorage = storage();
  assert.equal(visit(env).coursesOpen(), false, "the next visit asks again");
});

test("a browser that blocks storage can still open the courses", () => {
  const gate = visit(browser({ broken: true }));
  assert.equal(gate.coursesOpen(), false);
  gate.openCourses();
  assert.equal(gate.coursesOpen(), true);
});

test("without the script nothing is hidden: the lock is only ever added by it", () => {
  const css = read("src/styles/globals.css");
  assert.match(css, /html\[data-courses="locked"\] \.course-lock-content\s*{\s*display: none/);
  assert.match(css, /html:not\(\[data-courses="locked"\]\) \.course-lock-card\s*{\s*display: none/);
});

test("every place that lists courses is behind the lock", () => {
  for (const file of [
    "src/components/SchoolsMegaMenu.tsx",
    "src/views/Schools.tsx",
    "src/views/School.tsx",
    "src/views/Programmes.tsx",
    "src/views/AcademicStructure.tsx",
    "src/views/SchoolOfLaw.tsx",
    "src/views/NursingLandingClient.tsx",
    "src/views/Explore.tsx",
    "app/schools/[schoolSlug]/[deptSlug]/[programSlug]/page.tsx",
  ]) assert.match(read(file), /<CourseLock\b/, file);
  assert.match(read("src/components/search/SiteSearchClient.tsx"), /useCoursesOpen\(\)/);
});

test("the Ph.D. page's list is locked too, and its own form opens the courses", () => {
  const phd = read("src/views/PhdAdmission.tsx");
  assert.match(phd, /<CourseLock\b[^>]*>\s*<div[^>]*>\s*{PHD_PROGRAMMES\.map/);
  assert.match(phd, /onSaved=\{openCourses\}/);
});

test("a course page tells search engines that part of it is behind a form", () => {
  const { buildGatedPageSchema } = loadTs("src/lib/seo/schema.ts");
  const schema = buildGatedPageSchema({ title: "BPT", description: "d", pathname: "/schools/a/b/bpt" });
  assert.equal(schema.isAccessibleForFree, false);
  assert.equal(schema.hasPart.cssSelector, ".course-lock-content");
});

test("the course form talks to ONE Desk and to nobody else", async (t) => {
  const { fetchLeadForm, submitLead } = loadTs("src/lib/leads/lead-form.ts");
  const { DESK_PUBLIC_API, COURSE_LEAD_FORM_KEY } = loadTs("src/lib/shared/site-constants.ts");
  const calls = [];
  const form = { key: COURSE_LEAD_FORM_KEY, version: 3, fields: [{ id: "name", label: "Name", type: "text", required: true }] };
  t.mock.method(globalThis, "fetch", async (url, init) => {
    calls.push({ url, method: init.method ?? "GET", body: init.body && JSON.parse(init.body) });
    return init.method === "POST"
      ? Response.json({ data: { reference: "L0001", thankYou: { title: "Courses are open", message: "" } } }, { status: 201 })
      : Response.json({ data: form });
  });
  const loaded = await fetchLeadForm(DESK_PUBLIC_API, COURSE_LEAD_FORM_KEY);
  const sent = await submitLead(DESK_PUBLIC_API, loaded, { name: "Asha Rao" }, { consent: true, honeypot: "", page: "/schools/", referrer: "", utm: {} });
  assert.equal(sent.kind, "saved");
  assert.deepEqual(calls.map(({ method, url }) => `${method} ${url}`), [
    "GET https://desk.smru.edu.in/api/v2/lead-forms/course-enquiry",
    "POST https://desk.smru.edu.in/api/v2/lead-forms/course-enquiry/submissions",
  ]);
  assert.deepEqual(calls[1].body.answers, { name: "Asha Rao" });
  // The pop-up has no other way out: no address of its own, only the Desk's.
  const popup = read("src/components/LeadFormModal.tsx") + read("src/components/CourseFormHost.tsx");
  assert.doesNotMatch(popup, /https?:\/\/(?!www\.w3\.org)|fetch\(|apply\.smru|nopaperforms/);
});

test("a visitor who sent the form but met the Desk's hourly limit still sees the courses", () => {
  assert.match(read("src/components/LeadFormModal.tsx"), /result\.kind === "rate_limited"\) onLimit\?\.\(\)/);
  assert.match(read("src/components/CourseFormHost.tsx"), /onLimit=\{openForVisit\}/);
});

test("a school's pages open that school's own Desk form; any other page the general one", () => {
  const { courseFormKey, schoolFormKey, SCHOOL_SLUGS, COURSE_LEAD_FORM_KEY } = loadTs("src/lib/shared/site-constants.ts");
  assert.equal(courseFormKey("/schools/law/"), "school-law");
  assert.equal(courseFormKey("/schools/psychology/clinical-psychology/"), "school-psychology");
  assert.equal(courseFormKey("/schools/health-allied-health-sciences/physiotherapy/bpt/"), "school-health-allied-health-sciences");
  for (const page of ["/schools/", "/search/", "/academic-structure/", "/schools/no-such-school/", "/"]) assert.equal(courseFormKey(page), COURSE_LEAD_FORM_KEY);
  // every school in the site's data has a form key the Desk accepts (small letters, digits and dashes, 3 to 64 long)
  const data = read("src/data/official-courses.ts");
  const inData = [...new Set([...data.matchAll(/schoolSlug: "([a-z0-9-]+)"/g)].map((m) => m[1]))].sort();
  assert.deepEqual([...SCHOOL_SLUGS].sort(), inData);
  for (const slug of SCHOOL_SLUGS) assert.match(schoolFormKey(slug), /^[a-z0-9][a-z0-9-]{1,62}[a-z0-9]$/);
});

test("a school whose form is not open uses the general form; with neither open, nothing unlocks without a form", () => {
  const host = read("src/components/CourseFormHost.tsx");
  assert.match(host, /setFormKey\(courseFormKey\(window\.location\.pathname\)\)/);
  assert.match(host, /const useGeneralForm = useCallback\(\(\) => setFormKey\(COURSE_LEAD_FORM_KEY\), \[\]\)/);
  assert.match(host, /onUnavailable=\{useGeneralForm\}/);
});

test("departments are locked with the courses", () => {
  assert.match(read("app/schools/[schoolSlug]/[deptSlug]/page.tsx"), /<CourseLock\b[^>]*>\s*<Department \/>/);
  // The school page must not name its departments outside the lock (quick links, FAQ).
  assert.doesNotMatch(read("src/views/School.tsx"), /buildSchoolDepartmentLinks/);
  assert.doesNotMatch(read("src/lib/seo/academic.ts"), /comprises: \$\{departments\.join/);
  assert.match(read("app/departments/page.tsx"), /<CourseLock\b[^>]*>\s*<LinkGridSection title="Department Directory"/);
  assert.match(read("src/views/School.tsx"), /<CourseLock\b[^>]*>[\s\S]*id="programs"[\s\S]*id="departments"[\s\S]*<\/CourseLock>/);
  assert.match(read("src/components/search/SiteSearchClient.tsx"), /new Set\(\["Department", "Programme", "Law Programme"\]\)/);
});

test("the pop-up's send button is always in view: it stays under the questions, which scroll by themselves", () => {
  const modal = read("src/components/LeadFormModal.tsx");
  const scrollArea = modal.slice(modal.indexOf("lead-form-scroll"), modal.indexOf("<footer"));
  assert.match(scrollArea, /<form id=\{formId\}/);
  assert.doesNotMatch(scrollArea, /type="submit"/);
  assert.match(modal, /<footer[^>]*shrink-0[\s\S]*type="submit" form=\{formId\}[\s\S]*<\/footer>/);
});
