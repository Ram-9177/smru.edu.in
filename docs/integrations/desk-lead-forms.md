# Lead forms: smru.edu.in ↔ ONE Desk (desk.smru.edu.in)

The website shows lead forms; ONE Desk owns them. A form, its fields, its choices, its consent line, whether it is open,
and the thank-you message are all built in the Desk's **Leads → Sessions → Form builder**. The website only knows the
Desk's address (`DESK_PUBLIC_API`, `https://desk.smru.edu.in/api/v2`) and a form's key (`PHD_LEAD_FORM_KEY`), both in `src/lib/shared/site-constants.ts`.
Website code: `src/lib/leads/lead-form.ts` (contract, checks) and `src/components/LeadFormModal.tsx` (the pop-up).

Contract version **1**. A change on either side changes this file in the same pull request.

## Flow

```
smru.edu.in (static, cPanel)                          desk.smru.edu.in (ONE, AWS)
Apply → pop-up opens
  GET  /api/v2/lead-forms/:key               ───►   the session's published form (Leads → Sessions)
  renders the fields, checks answers
  POST /api/v2/lead-forms/:key/submissions   ───►   checks again, saves the lead in the session, gives it to a
                                                     counsellor of the session, returns the reference + thank-you
  shows the Desk's thank-you                 ◄───
```

The exact contract lives in the Desk repository, **`docs/LEAD-FORMS.md`**; this is the website's summary of it.
ONE answers in its own shape: `{ "data": … }`, or `{ "error": { "code", "message", "details" } }`.

## 1. GET `/api/v2/lead-forms/:key`

`200 { data: form }`: `key`, `version`, `status` (`open` | `closed`), `title`, `intro`, `submitLabel`, `closedMessage`,
`fields` and `consent` (`{ required, text }`). Field types: `text`, `textarea`, `tel` (Indian mobile), `email`,
`number`, `date`, `select`, `radio`, `checkbox`; optional `placeholder`, `help`, `options` (`[{value,label}]`), `min`,
`max`, `step`, `minLength`, `maxLength`, `width` (`full` | `half`). `404` when the key is unknown or never published.
The website drops a field it cannot render rather than break.

## 2. POST `/api/v2/lead-forms/:key/submissions`

Body: `{ formVersion, answers: { <field id>: text | true/false }, consent, website (hidden box, empty), source: { page,
referrer, utm } }`. Answers carry only the form's fields, trimmed; `tel` without spaces or dashes.

| ONE answers | When | Website does |
|---|---|---|
| `201 { data: { reference: "L0042", thankYou: { title, message } } }` | saved (the same mobile again in the session: same lead, same reference) | shows the reference and the message as plain text |
| `422 error.code FORM_CHANGED` | the form was published again since it loaded | reloads the form, keeps the answers, asks to send again |
| `422 error.code VALIDATION`, `details.fields: { id: message, __consent }` | an answer fails ONE's check | marks those fields |
| `409 error.code CLOSED` (message = the session's closed message) | closed since it loaded | shows the closed message and the phone/email |
| `429 RATE_LIMIT` | five sends an hour from one address | asks to try later or call |
| `403` / `5xx` / nothing in 15 s | | keeps the answers, offers retry and the phone/email |

## 3. What ONE enforces (the website's checks are only for the applicant's comfort)

CORS for the origins in ONE's `LEAD_FORM_ORIGINS` only (default `https://smru.edu.in`, `https://www.smru.edu.in`; add
the staging site there to test it), no cookies; every answer checked again against the published form; the hidden box
filled → thanked, nothing kept; five sends an hour per address per form; consent kept in the lead's history with the
text, page and address; the page and UTM kept with the lead; nothing erased.

## 4. Desk side: Leads → Sessions

Campus admins make a session (name, key), build its form (questions, choices, required, width, preview), **Publish to
the website**, tick its counsellors (campus tele-callers), write the words on the website and the thank-you (`{name}`,
`{reference}`, `{phone}`, `{session}`), and open it (optionally until a day). A lead goes to the session's counsellor
with the fewest open leads; counsellors see only their sessions' leads. Statuses are Leads' own: New → Not reached yet
→ Call back → Interested → Converted (joined / paid), or Not interested / Wrong number.

## 5. The Ph.D. form (Winter Session 2026–27), as given in "PHD ADMISSION FORM" (22 Dec 2026)

All fields required. Load this into the session's form builder as version 1.

| id | Label | Type | Options / rules |
|---|---|---|---|
| `name` | Name (as per 10th/SSC) | text | max 100 |
| `mobile` | Mobile number | tel | Indian mobile |
| `email` | Email ID | email | |
| `category` | Social category | select | SC, ST, OBC, PwD (PH), General |
| `pgDiscipline` | PG discipline | text | max 120 |
| `pgPercentage` | PG marks percentage | number | 0–100, step 0.01 |
| `programme` | Ph.D. programme | select | Computer Science and Engineering (CSE); CSE (AIML); Computer Science; Mechanical Engineering; English; Business Administration; Physics; Law; Physiotherapy; Occupational Therapy; Speech & Hearing Sciences; Audiology; Special Education; Inclusive Education; Psychology; Applied Psychology; Clinical Psychology; Rehabilitation Psychology |

"Law" appears twice in the supplied list; it is listed once. "PH" is shown as "PwD (PH)"; the stored value stays `PH`.

## 6. The one Ph.D. apply address

`https://smru.edu.in/phd-admissions/#apply` (`PHD_APPLY_URL`) opens this pop-up. Use it in notices, WhatsApp, email,
ads and QR codes. On the website the hero and bottom Apply, the green ribbon's Apply, the navbar and phone-menu Apply
on Ph.D. pages, and the sticky Apply all open the same form. No Ph.D. link goes to apply.smru.edu.in any more.

## 7. Connecting the two (go-live order)

1. Desk: review and merge the Desk pull request "Leads sessions"; deploy to staging, check, then live (CONTRIBUTING.md).
   Its migration `0040_leads_sessions` runs at start.
2. Desk (staging, then live): Leads → Sessions → **New session** "Ph.D. Winter Session 2026–27", key
   `phd-winter-2026-27`; build section 5's form; write the words and the thank-you; tick the counsellors; **Publish to
   the website**; switch it **Open**, closing after 23 January 2027.
3. Check from any computer: `curl https://desk.smru.edu.in/api/v2/lead-forms/phd-winter-2026-27` returns the form.
4. Website: merge `feat/desk-lead-forms` to `main`, build, upload. Open `https://smru.edu.in/phd-admissions/#apply` on a
   phone, send one test lead, find it in the Desk (All leads, session filter) and close it as Wrong number.
5. From then on change fields, choices, words, thank-you and open/closed only in the Desk; the website needs no change.
   To test the website against Desk staging, build it with `NEXT_PUBLIC_DESK_PUBLIC_API=https://<desk-staging>/api/v2`
   and add the staging site's address to the Desk's `LEAD_FORM_ORIGINS`.

## 8. The course enquiry form (opens the courses)

Schools list, school, department and course pages show a "View courses" card until the visitor sends one short form.
Create a second session in Leads → Sessions with the public key `course-enquiry` (`COURSE_LEAD_FORM_KEY`) and open it.
Suggested fields, all required:

| id | Label | Type |
|---|---|---|
| `name` | Name | text |
| `mobile` | Mobile number | tel |
| `email` | Email ID | email |
| `level` | Interested in | select: UG, PG, Diploma, Ph.D. |

Consent on, thank-you title for example "Courses are open".

- The site stores one word (`open`) in the browser and none of the answers (`src/lib/leads/course-gate.ts`).
- Past the Desk's hourly limit (5 for one mobile number, 200 for one internet address) the site opens the courses for that
  visit, but the Desk does not keep the enquiry.
- **Only a sent form opens the departments and courses** (the owner, 25 December 2026). If no form is open or the Desk is
  unreachable, the pop-up says so and gives the phone number, and they stay locked for everyone who has not sent one.
  So keep `course-enquiry` open, and check it after any Desk change.
- The courses are in the page's HTML. This collects enquiries; it does not protect secret information.

## School forms (25 December 2026)

Each school has its own form in the Desk, so a school's enquiries go to that school's counsellors and the Desk's report
shows each school on its own line (and all of them together for a Lead head or a campus admin).

| Page | Form key asked for |
|---|---|
| `/schools/<school>/…` (the school, its departments and its course pages) | `school-<school>`, for example `school-law`, `school-psychology` |
| Any other page with courses (the schools list, search, the catalogue) | `course-enquiry` |
| Ph.D. pages | `phd-winter-2026-27` (unchanged) |

The six keys: `school-engineering-emerging-technologies`, `school-health-allied-health-sciences`, `school-law`,
`school-nursing-sciences`, `school-psychology`, `school-rehabilitation-sciences` (`SCHOOL_SLUGS` and `courseFormKey()`
in `src/lib/shared/site-constants.ts`).

In the Desk: Leads → Sessions → New session, with exactly that key; build the first school's form, then make the others
with "Start from: a copy of …"; tick each school's counsellors; publish and open it. A school whose form is not made or
not open yet falls back to `course-enquiry`; if that is not open either, the courses stay locked.
`apply.smru.edu.in` links are not touched by any of this.
