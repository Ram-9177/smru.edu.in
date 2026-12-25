import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import ts from "typescript";

// Lead forms are built in ONE Desk and only shown here (docs/integrations/desk-lead-forms.md). These tests hold the
// website's half of that contract: what it accepts from the Desk, what it checks, what it sends, how it reads answers.
const root = fileURLToPath(new URL("..", import.meta.url));

function lib() {
  const source = readFileSync(path.join(root, "src/lib/leads/lead-form.ts"), "utf8");
  const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  const mod = { exports: {} };
  new Function("module", "exports", code)(mod, mod.exports);
  return mod.exports;
}

const PHD = {
  key: "phd-winter-2026-27",
  version: 1,
  status: "open",
  title: "Apply for Ph.D. Admission",
  submitLabel: "Submit",
  fields: [
    { id: "name", label: "Name (as per 10th/SSC)", type: "text", required: true, maxLength: 100 },
    { id: "mobile", label: "Mobile number", type: "tel", required: true },
    { id: "email", label: "Email ID", type: "email", required: true },
    { id: "category", label: "Social category", type: "select", required: true, options: ["SC", "ST", "OBC", { value: "PH", label: "PwD (PH)" }, "General"] },
    { id: "pgDiscipline", label: "PG discipline", type: "text", required: true },
    { id: "pgPercentage", label: "PG marks percentage", type: "number", required: true, min: 0, max: 100, step: 0.01 },
    { id: "programme", label: "Ph.D. programme", type: "select", required: true, options: ["Law", "Physics", "Law"] },
  ],
  consent: { required: true, text: "I agree to be contacted." },
};
const GOOD = { name: "Asha Rao", mobile: "+91 98765-43210", email: "asha@example.com", category: "OBC", pgDiscipline: "Physics", pgPercentage: "62.5", programme: "Physics" };

test("the Desk's form is read as built; what cannot be shown is dropped, not rendered", () => {
  const { parseLeadForm } = lib();
  const form = parseLeadForm({
    ...PHD,
    fields: [
      ...PHD.fields,
      { id: "photo", label: "Photo", type: "file", required: true }, // a type the website does not render
      { id: "stream", label: "Stream", type: "select", required: true, options: [] }, // a choice with no choices
      { id: "name", label: "Duplicate", type: "text" }, // an id used twice
      { id: "1bad", label: "Bad id", type: "text" },
    ],
  });
  assert.deepEqual(form.fields.map((f) => f.id), ["name", "mobile", "email", "category", "pgDiscipline", "pgPercentage", "programme"]);
  assert.deepEqual(form.fields.find((f) => f.id === "category").options.map((o) => o.label), ["SC", "ST", "OBC", "PwD (PH)", "General"]);
  assert.deepEqual(form.fields.find((f) => f.id === "programme").options.map((o) => o.value), ["Law", "Physics"]); // listed once
  assert.equal(form.consent.required, true);
  assert.equal(parseLeadForm({ fields: [] }), null); // no key
  assert.equal(parseLeadForm("nonsense"), null);
  assert.equal(parseLeadForm({ ...PHD, status: "closed" }).status, "closed");
});

test("answers are checked the way the Desk checks them", () => {
  const { parseLeadForm, validateLeadAnswers } = lib();
  const form = parseLeadForm(PHD);
  assert.deepEqual(validateLeadAnswers(form, GOOD, true), {});

  const errors = validateLeadAnswers(form, { ...GOOD, name: " ", mobile: "12345", email: "asha@", pgPercentage: "101", category: "XYZ" }, false);
  assert.deepEqual(Object.keys(errors).sort(), ["__consent", "category", "email", "mobile", "name", "pgPercentage"].sort());
  for (const mobile of ["9876543210", "+919876543210", "09876543210", "98765 43210"]) {
    assert.equal(validateLeadAnswers(form, { ...GOOD, mobile }, true).mobile, undefined, mobile);
  }
  assert.ok(validateLeadAnswers(form, { ...GOOD, mobile: "5876543210" }, true).mobile); // must start 6-9
});

test("a list that follows an earlier answer offers only that answer's choices", () => {
  const { parseLeadForm, optionsFor, validateLeadAnswers, dropStaleAnswers } = lib();
  const form = parseLeadForm({
    key: "k",
    version: 1,
    status: "open",
    title: "T",
    submitLabel: "Send",
    ...{
      fields: [
        { id: "mobile", label: "Mobile", type: "tel", required: true },
        { id: "school", label: "School", type: "select", required: true, options: ["School of Law", "School of Psychology"] },
        {
          id: "programme",
          label: "Programme",
          type: "select",
          required: true,
          dependsOn: "school",
          options: [
            { value: "Law", label: "Law", when: "School of Law" },
            { value: "Psychology", label: "Psychology", when: "School of Psychology" },
            { value: "Clinical Psychology", label: "Clinical Psychology", when: "School of Psychology" },
            { value: "Other", label: "Other" },
          ],
        },
      ],
    },
  });
  const prog = form.fields[2];
  assert.equal(prog.dependsOn, "school");
  assert.deepEqual(optionsFor(prog, { school: "School of Psychology" }).map((o) => o.value), ["Psychology", "Clinical Psychology", "Other"]);
  assert.deepEqual(optionsFor(prog, {}).map((o) => o.value), ["Other"]);
  assert.deepEqual(optionsFor(form.fields[1], {}).map((o) => o.value), ["School of Law", "School of Psychology"]);
  const base = { mobile: "9876543210", school: "School of Law" };
  assert.deepEqual(validateLeadAnswers(form, { ...base, programme: "Law" }, true), {});
  assert.deepEqual(validateLeadAnswers(form, { ...base, programme: "Psychology" }, true), { programme: "Please choose one of the options." });
  // changing the school clears a programme that is no longer in the list, and keeps one that is
  assert.deepEqual(dropStaleAnswers(form, { ...base, programme: "Law", school: "School of Psychology" }), { mobile: "9876543210", school: "School of Psychology" });
  assert.deepEqual(dropStaleAnswers(form, { ...base, programme: "Other", school: "School of Psychology" }).programme, "Other");
});

test("only the form's own fields are sent, trimmed, the mobile without spaces or dashes", () => {
  const { parseLeadForm, cleanLeadAnswers } = lib();
  const sent = cleanLeadAnswers(parseLeadForm(PHD), { ...GOOD, name: "  Asha Rao  ", extra: "not in the form" });
  assert.equal(sent.name, "Asha Rao");
  assert.equal(sent.mobile, "+919876543210");
  assert.equal("extra" in sent, false);
});

test("every answer of the Desk is read into what the pop-up shows", async () => {
  const { parseLeadForm, submitLead } = lib();
  const form = parseLeadForm(PHD);
  const extras = { consent: true, honeypot: "", page: "/phd-admissions/", referrer: "", utm: {} };
  const reply = (status, body) => async (url, init) => {
    reply.last = { url, init };
    return { status, ok: status < 300, json: async () => body };
  };
  const cases = [
    // ONE's shape: { data } when saved, { error: { code, message, details } } otherwise (desk repo, docs/LEAD-FORMS.md)
    [201, { data: { reference: "L0042", thankYou: { title: "Thank you, Asha", message: "A counsellor will call you." } } }, "saved"],
    [422, { error: { code: "VALIDATION", message: "Please check", details: { fields: { mobile: "Not a mobile number" } } } }, "invalid"],
    [422, { error: { code: "FORM_CHANGED", message: "Updated" } }, "form_changed"],
    [409, { error: { code: "CLOSED", message: "Closed" } }, "closed"],
    [429, { error: { code: "RATE_LIMIT", message: "Too many" } }, "rate_limited"],
    [503, {}, "network"],
  ];
  for (const [status, body, kind] of cases) {
    globalThis.fetch = reply(status, body);
    const result = await submitLead("https://desk.example/api/v2", form, GOOD, extras);
    assert.equal(result.kind, kind, String(status));
    if (kind === "saved") {
      assert.equal(result.reference, "L0042");
      assert.equal(result.thankYou.message, "A counsellor will call you.");
    }
    if (kind === "invalid") assert.equal(result.fieldErrors.mobile, "Not a mobile number");
  }
  const { url, init } = reply.last;
  assert.equal(url, "https://desk.example/api/v2/lead-forms/phd-winter-2026-27/submissions");
  assert.equal(init.method, "POST");
  assert.equal(init.credentials, "omit");
  const body = JSON.parse(init.body);
  assert.deepEqual(Object.keys(body).sort(), ["answers", "consent", "formVersion", "source", "website"]);

  globalThis.fetch = async () => { throw new Error("offline"); };
  assert.equal((await submitLead("https://desk.example/api/v2", form, GOOD, extras)).kind, "network");
});

test("the Ph.D. Apply buttons open the Desk's form and no longer leave the site", () => {
  const page = readFileSync(path.join(root, "src/views/PhdAdmission.tsx"), "utf8");
  assert.doesNotMatch(page, /PHD_APPLY_URL/);
  assert.equal(page.match(/onClick=\{\(\) => setApplyOpen\(true\)\}/g)?.length, 3);
  assert.match(page, /<LeadFormModal[\s\S]{0,120}formKey=\{PHD_LEAD_FORM_KEY\}/);
  const modal = readFileSync(path.join(root, "src/components/LeadFormModal.tsx"), "utf8");
  assert.doesNotMatch(modal, /dangerouslySetInnerHTML/); // the Desk's thank-you is shown as text
});

test("every Ph.D. apply lands on the one Desk form address", () => {
  const constants = readFileSync(new URL("../src/lib/shared/site-constants.ts", import.meta.url), "utf8");
  assert.match(constants, /PHD_APPLY_URL = "\/phd-admissions\/#apply"/);
  assert.doesNotMatch(constants, /apply\.smru\.edu\.in\/Smru\/phd/);
  const page = readFileSync(new URL("../src/views/PhdAdmission.tsx", import.meta.url), "utf8");
  assert.match(page, /addEventListener\("hashchange"/);
  assert.match(page, /onClose=\{closeApply\}/);
  const shell = readFileSync(new URL("../src/components/AppShell.tsx", import.meta.url), "utf8");
  assert.match(shell, /resolveApplyLink\(\{ pathname: normalizedPathname \}\)/);
  assert.equal((shell.match(/href=\{stickyApplyHref\}/g) || []).length, 2);
});

test("the Ph.D. page offers no admissions-portal form anywhere in the page chrome", () => {
  const read = (file) => readFileSync(path.join(root, file), "utf8");
  const shell = read("src/components/AppShell.tsx");
  assert.match(shell, /const showPortalForms = !isPhdFormPage\(/);
  // The sticky Enquiry and Brochure buttons, on the side and on phones.
  assert.equal(shell.match(/\{showPortalForms && \(\s*<button/g)?.length, 4);
  // The phone menu's Enquire Now and anything else that opens a portal form lands on the Desk's form instead.
  assert.match(shell, /if \(!openPhdForm\(\)\) setShowEnquiryModal\(true\)/);
  assert.match(shell, /if \(openPhdForm\(\)\) return;/);
  assert.match(read("src/components/Footer.tsx"), /href=\{applyHref\}/);
  assert.match(read("src/components/Navbar.tsx"), /href=\{onPhdPage \? PHD_APPLY_URL/);
  for (const file of ["src/components/Footer.tsx", "src/components/Navbar.tsx", "src/views/PhdAdmission.tsx"]) {
    assert.doesNotMatch(read(file), /https:\/\/apply\.smru\.edu\.in/, file);
  }
  assert.doesNotMatch(read("src/views/PhdAdmission.tsx"), /nursing/i);
});

test("on the Ph.D. page the enquiry button opens the Desk's form and the ticker leaves out UG and PG applications", () => {
  const page = readFileSync(path.join(root, "src/views/PhdAdmission.tsx"), "utf8");
  assert.match(page, /onClick=\{\(\) => setApplyOpen\(true\)\}[^>]*>\s*Ph\.D\. Enquiries/);
  const shell = readFileSync(path.join(root, "src/components/AppShell.tsx"), "utf8");
  assert.match(shell, /FLASH_UPDATES\.filter\(\(item\) => showPortalForms \|\| item\.to !== "\/admissions"\)/);
});

test("every Ph.D. page, and only a Ph.D. page, applies on the Desk's form", () => {
  const load = (file) => {
    const { outputText } = ts.transpileModule(readFileSync(path.join(root, file), "utf8"), {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
    });
    const mod = { exports: {} };
    new Function("module", "exports", "require", outputText)(mod, mod.exports, () => ({}));
    return mod.exports;
  };
  const { isPhdPath, resolveApplyLink, PHD_APPLY_URL } = load("src/lib/shared/site-constants.ts");
  const { OFFICIAL_COURSE_ROWS } = load("src/data/official-courses.ts");
  for (const row of OFFICIAL_COURSE_ROWS) {
    const pathname = `/schools/${row.schoolSlug}/${row.departmentSlug}/${row.slug}`;
    assert.equal(isPhdPath(pathname), row.level === "Ph.D. Program", pathname);
    assert.equal(resolveApplyLink({ pathname: `${pathname}/` }) === PHD_APPLY_URL, row.level === "Ph.D. Program", pathname);
  }
  for (const pathname of ["/phd-admissions", "/phd-admissions/", "/research/"]) assert.ok(isPhdPath(pathname), pathname);
  for (const pathname of ["/", "/admissions/", "/contact/", "/schools/psychology/"]) assert.ok(!isPhdPath(pathname), pathname);
});
