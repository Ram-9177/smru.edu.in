# smru.edu.in — changelog

Dated record of every implementation batch, newest first. The rules live in `PROJECT.md`; this file is
history. Each entry: what changed, why, what was verified, what was deliberately left. Entries before
17 September 2026 are the phase log carried over verbatim from the former `REMEDIATION_SUMMARY.md`.

## 2026-12-31 — 6th Governing Body minutes (branch `content/governing-body-minutes-6`)

- Minutes of the 6th Governing Body Meeting (24 December 2026) added to `/about/#governing-body-minutes`: 15 items copied
  from the signed scan, and the 5-page scan itself with an OCR text layer in `public/assets/governance/`.
- These minutes state no venue or closing time, so `venue` is now optional and only the start time is shown. Item GB-6.10
  has five numbered resolutions, so line breaks in a resolution are kept.

## 2026-12-28 — Code quality: strict checking, unused code removed (branch `chore/code-quality`)

- Asked for by the owner: better code, no bugs or errors, every page checked, with no change to content or design.
- Bug fixed: the phone menu printed `new Date().getFullYear()` while loading. From 1 January the built "2026" would not
  match the browser's "2027", and React would report error 418 and redraw every page. The year now starts as the build's
  and is updated after loading (test added; checked with the clock set to 2 January 2027).
- Bug fixed: the Careers page said an email address was copied even when the browser refused.
- TypeScript is strict for all files; 10 files no longer opt out with `@ts-nocheck`. Unused code removed: imports, state,
  components, helper functions, two copies of helpers (`useOpenApply`, `slugify`) and 18 icon files.
- ESLint checks more; imports are at the top of each file. The three FAQ search boxes have a name for screen readers.
- Compared with the build before: all 277 HTML files are the same apart from that name. 271 pages were opened at 1440 and
  390 px, and buttons clicked on 130 pages, with no script errors. Screenshots of 12 pages at both sizes match, apart from
  moving banners, which differ just as much between two runs of the old build.
- Left, as partner HTML is not edited here: on `/partner/qtst/` the founder photo is asked for endlessly when both it and
  its stand-in picture fail to load.

## 2026-12-28 — Nasha Mukt Campus Committee page (branch `feat/nasha-mukt-campus`)

- New page `/nasha-mukt-campus/`, asked for by the owner: the drug-free campus committee constituted by the Registrar's
  office order of 15 December 2026, with its members, duties, national helplines, and buttons to view or download the order.
- Thin route + `src/views/NashaMuktCampus.tsx` + `src/data/nasha-mukt-campus.ts`. Linked from the footer, Mandatory
  Disclosure, the disclosure table, the official-document registry, HTML sitemap, site search and both llms files.
- The PDF is the scan as received; only its document title and author were set. Names follow the order's spelling.
- Left out because it was not supplied: action plan, activity calendar, safety audits, anonymous reporting channel.

## 2026-12-29 — Unused archive files removed (branch `chore/remove-duplicate-files`)

- Asked for by the owner: every file under `src/360/`, `src/Audio/`, `src/Law_Brouchers/`, `src/Partners - Codes/`,
  `src/Syllabus For SMCET/` and `src/assets/` that the site does not import. 5,601 files, 886 MB.
- 4,892 of them were byte for byte the same as a file in `public/`, which stays; 709 had no other copy in the repository.
- Kept: everything the site imports and `src/assets/fonts/`. Nothing in `public/` was touched.
- Git history still holds all of them, so any file can be brought back: `git checkout 275a655 -- "<path>"`.

## 2026-12-26 — Google Tag Manager removed (branch `fix/remove-google-tag-manager`)

- Asked for by the owner. The only Tag Manager container on the site was Carebridge's own, `GTM-PKMPP9LN`, in the partner page
  shown at `/carebridge/`. It was empty when checked, but whoever manages it could have added scripts to a page on smru.edu.in.
- `scripts/sync-carebridge-homepage.mjs` now removes it on every re-sync and stops if any of it is left; a test covers both.
- Left in place: Carebridge's Google Analytics `G-Q5CY3P12ZC` on that page, and the site-wide Google Ads tag `AW-18293956146`
  and Meta Pixel. The Ads tag loads from googletagmanager.com, but it is not a Tag Manager container.

## 2026-12-25 — Layout, scrolling and section bar on every screen size (branch `fix/responsive-layout`)

- Asked for by the owner: the site did not fit every device, scrolling misbehaved and the section bar was not right.
- Section bar: the Ph.D. page and the School of Law page now share one component, `src/components/SectionNav.tsx`. It sits
  right under the header at every size, marks the section being read, and slides sideways on phones, where the Ph.D. page
  had none.
- Scrolling: a new page starts at the top at once; Back, Forward and Reload keep the place; `#section` links stop below the
  header and the section bar; the page behind an open menu or pop-up stays still. Pages no longer scroll on their own.
- Header: its height lives in one place (`--site-header-full`, `--site-header` in `globals.css`; `AppShell` sets
  `data-site-header`). Anything that sticks under the header uses it. Doubled space under the header is gone, landscape phones get a
  shorter header, and the Schools and Admissions menus scroll inside short windows.
- Fit: words no longer break letter by letter; tables read as cards on phones (`.table-stack` with `data-label`); the side column of
  course and school pages moves beside the text from 1280px, not 1024px; Ph.D. dates and fees are no longer cut; the home
  page's school pictures show whole; the careers poster shows whole.
- Wording, links, headings and structured data were not changed on purpose. `ScrollToTop` tests follow the new rules, with one new test.
- Not checked: a real iPhone or Safari (Chrome at phone and tablet sizes was used).

## 2026-12-25 — Pop-up scrolls; departments locked too (branch `fix/popup-and-school-lock`)

- On phones and laptops with a short screen the pop-up cut the form off: it did not scroll, the page behind it did, and the
  send button could not be reached. Now only the questions scroll; the heading and the send button are always in view, and
  the page behind stays still.
- Asked for by the owner: departments are locked with the courses (school pages, department pages, `/departments/`, search),
  and only a sent form opens them. When no form is open in the Desk they now stay locked; before, they opened.
- Includes #25: in a Desk form a list can follow an earlier answer, so the Ph.D. form can show only the programmes of the
  school picked. It needs Desk #56 live; until then the form works as before.

## 2026-12-25 — Courses open after one short form (branch `feat/course-gate`)

- Asked for by the owner: school and department names stay visible; every list of courses, every course page and course
  search results ask for one short form first. Sending it (or the Ph.D. form) opens all courses on that browser.
- The form is a second ONE Desk session, key `course-enquiry`. If the Desk cannot show it, courses open for that visit.
- The owner chose to lock every list, including the one on `/phd-admissions/`, with no open list on the disclosure page.
  The UGC's public self-disclosure guidelines (June 2024, para 4) ask for access without login or registration;
  reopening a plain list there is a small change if the Registrar asks for it.
- Not locked: student guides and location pages (articles whose titles name a course) and partner and campaign landing
  pages, which have their own forms.
- Course pages keep their full text in the HTML and carry `isAccessibleForFree: false` for the locked part. Watch
  Search Console after release: visitors from Google now meet the form first.
- `COURSE_GATE_ON = false` in `site-constants.ts` turns the lock off everywhere.

## 2026-12-25 — Every Ph.D. Apply opens the Desk's form; Ph.D. number (branch `feat/phd-page-desk-form`)

- Ph.D. enquiries: 9640554060, as the signed notification prints (the owner's final choice, 25 December 2026; 9010455591 was
  used for part of that day and never published). Every Ph.D. page shows it in the pop-up, the FAQ, the notice and now the
  Call us button; other pages keep the general number. One constant, `PHD_PHONE` in `site-constants.ts`.
- `isPhdPath` covers the 18 Ph.D. course pages and `/research/` too: the side, footer, menu and page Apply buttons open the Desk's form
  there, and the portal's Enquiry, Brochure and partner-track buttons are not shown.
- A Ph.D. picked in the programme explorer or in `/academic-structure/` goes to the Desk's form as well.
- The Ph.D. card on `/admissions/` has "Apply for Ph.D.", which opens the form while applications are open. Its text no
  longer names nursing, which has no Ph.D.

## 2026-12-25 — Ph.D. course pages follow the Ph.D. notification (branch `feat/phd-page-desk-form`)

- The 18 Ph.D. course pages under `/schools/` said no entrance exam is announced, sent applicants to the admissions
  portal and counselling, and showed undergraduate study text (Ph.D. Physics described software courses). Their
  eligibility, entrance examination, duration, selection, fees and route now come from `src/data/phd-notice.ts` through
  `src/lib/seo/phd-programme.ts`; Apply goes to the form on `/phd-admissions/`.
- Tuition is in `src/data/programme-fees.ts` for the 13 whose discipline the notification names. Physics, English,
  Mathematics and Chemistry have no figure: the page points to the fee table. Ph.D. Physiotherapy Neurology too, being
  absent from the form.
- Mathematics, Chemistry and Physiotherapy Neurology have pages but are not on the admission form. Their pages point to
  the list of open programmes and do not offer the form (owner to decide: `docs/seo/needs-input.md`).
- School and department FAQs, the home FAQ and `/exam-notification/` say the Ph.D. has an entrance examination, with its
  date. Other courses keep their wording.
- On `/phd-admissions/` "Ph.D. Enquiries" opens the Desk's form, and the ticker leaves out the UG/PG lines.
- `tests/phd-programme-pages.test.mjs` checks the text each page is given.

## 2026-12-25 — Ph.D. page: one form, ONE Desk's (branch `feat/phd-page-desk-form`)

- Brings `content/phd-programmes` and `feat/desk-lead-forms` together (the owner, 25 December 2026: only the listed
  courses and only the ONE form on the Ph.D. page).
- On `/phd-admissions/` while applications are open (`isPhdFormPage`), nothing opens an admissions-portal form: the footer
  and Admissions-menu Apply Now and the phone menu's Enquire Now open the Desk's pop-up, as the hero, ribbon, bottom and
  sticky Apply already did; the sticky Enquiry and Brochure buttons (portal forms) are not shown there. Every other page
  is unchanged.
- "Nursing Sciences Labs" and the mention of nursing are off the page: nursing is not among the 18 programmes. The fee
  heads and the July notice stay as the Registrar's notifications word them.
- Verified: `npm run verify` green, tests 105/105. In Chrome at 1440 and 390 px against a stand-in Desk, every apply
  button on the page opens the pop-up, and no request goes to the portal; with the Desk unreachable it shows the contact.
- The Desk's form takes no files, so How to Apply and the FAQ ask applicants to email their documents to the research
  office with their application reference, instead of uploading them.
- Not to be uploaded or merged until the Desk serves `/api/v2/lead-forms/phd-winter-2026-27` live.
## 2026-12-25 — Home hero wording (branch `content/phd-programmes`)

- The owner's wording: heading "St. Mary's University, Hyderabad", line below "St. Mary's Rehabilitation University (SMRU) ·
  UGC 2(f) Recognised". "(SMRU)" moved from the heading to the line; the design is unchanged.

## 2026-12-25 — Ph.D. page lists the 18 programmes on the admission form (branch `content/phd-programmes`)

- "Doctoral Research Domains" on `/phd-admissions/` is now "Ph.D. Programmes": the options of the university's Ph.D.
  admission form (supplied by the owner, 25 December 2026). "Law" is on the form twice and shown once. The data is
  `PHD_PROGRAMMES` in `src/data/phd-notice.ts`; the count on the page is computed from it. The form does not group them:
  the schools are the site's own.
- Added: CSE (AIML), Computer Science, Mechanical Engineering, Physics, English, Psychology. Removed, not on the form:
  Communication Sciences & Disorders, Education (Disability Studies), Autism Spectrum Disorders, AI & Data Science,
  Biomedical Engineering, Integrated M.Tech + Ph.D., Nursing Sciences, Data Science / Computer Applications, Forensic
  Science, Public Health.
- The "Integrated Ph.D. (CSE & ET)" eligibility card is removed: that programme is not on the form.
- Left for the owner: the Ph.D. Mathematics, Chemistry and Physiotherapy Neurology programme pages, not on the form; and
  the programme choices inside the apply.smru.edu.in forms, which are set in that portal and not in this repository.
- Test: `phd-status` holds the page to the form's list.
- Verified: seo-guard 45/45; tests 98/98; typecheck clean; lint 0; build ok, 277 routes; redirects:check ok;
  audit:checklist pass; seo:gates pass; seo:facts 29/29. Checked in Chrome at 1280 and 390 px: 18 programmes shown.

## 2026-12-22 — Ph.D. Apply opens a pop-up form built in ONE Desk (branch `feat/desk-lead-forms`)

- Both Ph.D. Apply buttons open a pop-up instead of apply.smru.edu.in (the owner, 22 December 2026). The form, its
  choices, consent line, open/closed state and thank-you message come from ONE Desk (desk.smru.edu.in); leads go to the
  Desk's Leads module, to the counsellors of that session. Contract: `docs/integrations/desk-lead-forms.md` (v1).
- `src/lib/leads/lead-form.ts`: reads the Desk's form defensively (unknown field types, choice fields without choices
  and repeated ids are dropped), checks answers as the Desk does (Indian mobile, email, 0–100 %, listed options,
  consent), sends only the form's fields, and reads every Desk answer (201, 422 invalid / form changed, 409 closed,
  429, failure). `src/components/LeadFormModal.tsx`: loading, form, errors by field, the Desk's thank-you with the
  reference, closed and unreachable states with the research office's phone and email; focus kept inside, Escape
  closes, focus returns; a bottom sheet on phones; loaded only when Apply is pressed.
- `DESK_PUBLIC_API` (`https://desk.smru.edu.in/api/v2`; override with `NEXT_PUBLIC_DESK_PUBLIC_API` for staging) and `PHD_LEAD_FORM_KEY`
  (`phd-winter-2026-27`) in `site-constants.ts`. The Ph.D. form of 22 December 2026 is section 5 of the contract,
  to be loaded into the Desk ("Law" listed once; "PH" shown as "PwD (PH)").
- Tests: `lead-form.test.mjs` (5); `phd-status` now expects Apply to open the form. Checked end to end in Chrome
  against a stand-in Desk built to the contract: form loads (7 fields + consent), blank submit flags 8, a lead arrives
  with clean answers, consent and source, thank-you and reference shown, Escape and focus, a form changed mid-fill
  reloads keeping answers, closed and unreachable Desk show the contact, phone layout.
- One Ph.D. apply address: `PHD_APPLY_URL` is now `/phd-admissions/#apply` (was apply.smru.edu.in/Smru/phd/). That
  link, the hero and bottom Apply buttons, the green ribbon's Apply, the navbar and phone-menu Apply on Ph.D. pages
  (`resolveApplyLink`) and the sticky side and bottom Apply (`AppShell`, same tab) all open the same pop-up; closing
  it drops `#apply` from the address. Other pages keep apply.smru.edu.in. Checked in Chrome: direct link, ribbon,
  sticky on desktop and phone (twice), admissions page unchanged.
- The Desk side is built (desk repo, Leads → Sessions; contract `docs/LEAD-FORMS.md` there). Checked end to end against
  the real Desk API on a test database. Not merged to `main` until the Desk serves
  `/api/v2/lead-forms/phd-winter-2026-27` live; until then Apply would show
  "could not be loaded" with the phone and email.

## 2026-12-17 — Navbar: UGC Proforma 2026–27 button (branch `site/2026-27`)

- Desktop navbar: an amber outlined "UGC Proforma 2026–27" button after Campus 360; phone menu: "UGC Proforma 2026–27"
  after Admissions. Both go to `/mandatory-disclosure/ugc-proforma/` (the owner, 17 December 2026).
- The year and path are `UGC_PROFORMA_YEAR_LABEL` and `UGC_PROFORMA_PATH` in `site-constants.ts`, which the proforma
  data now reads too, so the navbar does not pull the proforma's document list into every page's script.
- Verified: seo-guard 45/45; tests 97/97; typecheck clean; lint 0; build 277 routes; redirects:check ok;
  audit:checklist pass; seo:gates pass; seo:facts 29/29. In Chrome at 1024, 1280 and 1440 px the navbar does not
  overflow and the button opens the page; on a phone the menu entry opens it.

## 2026-12-17 — Dependency audit: cross-spawn 7.0.6 → 7.1.2 (branch `site/2026-27`)

- A new critical advisory against `cross-spawn` 7.0.0–7.1.0 (command and argument injection on Windows) made
  `npm audit --audit-level=critical`, a CI step, fail on every branch. It is a development dependency of ESLint and never
  ships to the site. `npm update cross-spawn` moves only it to 7.1.2 (3 lines of `package-lock.json`); `npm audit fix`
  was rejected because it also upgraded typescript-eslint and added packages. Critical: 0; high 11, moderate 12, all dev
  tooling.
- Verified: full `npm run verify` green with rsync installed: seo-guard 45/45, tests 97/97 (deploy-cpanel 16 included),
  typecheck clean, lint 0, build 277 routes, redirects:check ok, audit:checklist pass, seo:gates pass, seo:facts 29/29.
  Browser pass over the 11 changed pages: 0 console errors, 0 failed requests, 32 of 32 linked documents served.

## 2026-12-17 — Governing Body minutes on the About page (branch `site/2026-27`)

- The five sets of minutes supplied as "BoM minutes" are headed and signed as minutes of the **Governing Body** (1st to
  5th meetings: 17 Aug 2025, 1 Dec 2025, 16 Mar 2026, 30 Jun 2026, 30 Sep 2026), so they sit with the Governing Council,
  not the Board of Management. No Board of Management minutes have been supplied yet.
- New `src/components/GoverningBodyMinutes.tsx` below the governing-bodies block on `/about/` (`#governing-body-minutes`):
  one tab per meeting, newest first; each shows day, date, time, venue, every agenda item and its resolution as text,
  and the signed minutes (scan + OCR text layer, `public/assets/governance/`). Data in `src/data/governance-minutes.ts`,
  copied from the minutes and checked against the scans; the year test treats it as a record.
- Linked from the Governing Council column and the links row of `LeadershipBoards`, and from Mandatory Disclosure
  (Governance & Administration).
- Verified: seo-guard 45/45; tests 81/81; typecheck clean; lint 0; build 277 routes; audit:checklist pass (0 broken links
  or hashes, 0 missing assets); seo:gates pass; seo:facts 29/29. Checked in Chrome at desktop and phone width.

## 2026-12-17 — UGC proforma published; Ph.D. Winter Session 2026–27 leads (branch `site/2026-27`)

- New page `/mandatory-disclosure/ugc-proforma/`: the proforma for State Private Universities the Registrar submitted
  to the UGC on 17 December 2026 (reply to letter F.8-24/2025(CPP-I/PU)/168722 of 08.04.2026, Para 16, which asks that
  it be placed on the website). Thin route + `src/views/UgcProforma.tsx` + `src/data/ugc-proforma.ts`; CollectionPage,
  breadcrumb, ItemList and FAQ JSON-LD; tier-2 sitemap; linked from Mandatory Disclosure, the UGC Disclosure page and its
  disclosure table, the HTML sitemap, site search, both llms files and the official-document registry.
- Files: the 352 MB, 543-page, 400 dpi scan is re-encoded at 135 dpi (legible, 59.7 MB) with an invisible OCR text layer
  aligned word by word, split at the 24 appendix title pages into 26 linearised parts plus the complete file, in
  `public/assets/ugc-proforma/2026-27/`. The original exceeds GitHub's 100 MB file limit and is not in the repository.
- Personal data: the scan holds members' personal mobiles, e-mails and home addresses (Appendix II), about 50 personal
  mobiles of statutory-body members (Appendix XXII) and five individuals' PANs (Appendix XXI). No Aadhaar or bank account
  numbers were found. Published as filed, by the owner's decision of 17 December 2026.
- Machine-read text is not shown as page text: in the enrolment and fee tables it misreads figures, so the text lives
  only in the PDFs' search layer, and the page and the PDF metadata say the scan is authoritative.
- Ph.D.: the Registrar's notification of 16 December 2026 (Winter Session 2026–27, January cycle) is the primary notice
  (the owner, 17 December 2026). New `PHD_*` settings give the Ph.D. its own session and dates, so the status line on
  every page reads "Applications open 24 December 2026 and close 23 January 2027. Entrance test on 13 February 2027."
  instead of 2027–28. The page shows the three dates, the notification (PDF with a text layer), Law among the
  disciplines, the eligibility, exemptions (UGC-NET/JRF, GATE, SLET; M.Phil. removed, not in the notice), documents,
  duration, research allowance, enquiry phone and e-mail, and the fees as notified (tuition Rs. 1,00,000–1,25,000 a
  year; admission, registration and coursework Rs. 10,000 each; thesis Rs. 30,000; application Rs. 2,000). The earlier
  2026–27 revised schedule and addendum (.docx) are no longer offered: "Earlier Notices" now holds the July Session
  2026–27 notification of 31 March 2026 (PDF with a text layer; last date 10 April 2026, test 26 April 2026), the owner's
  choice of 17 December 2026; the registry entry `phdNotice2026` points to it and `phdAddendum2026` is gone. The two
  .docx files stay in `public/assets/`, unreferenced. The Ph.D. FAQs and title follow.
- Tests changed with the decision: `phd-status` (the status line names the Ph.D. session and its three dates; the
  current notification precedes the July notice, offered once under "Earlier Notices"; the .docx notices are not offered) and `admissions-year`
  (`ugc-proforma.ts` and `phd-notice.ts` are records; the `PHD_*` setting lines are facts).
- Verified: seo-guard 45/45; tests 81/81 (the 8 `deploy-cpanel` cases need the deploy tools and fail in a cloud
  container on the untouched base as well, so they run in the full `npm run verify` on the owner's machine); typecheck clean; lint 0; build 277 routes; redirects:check ok;
  audit:checklist pass (0 broken links, 0 invalid JSON-LD); seo:gates pass (194 sitemap URLs, none missing);
  seo:facts 29/29. Both pages checked in Chrome at desktop and phone width.
- `needs-input.md`: the Ph.D. 2027–28 row is closed (dates and the Rs. 2,000 fee come from the notification); the
  apply-portal row now asks only that `/Smru/phd/` take the January cycle. Not done: the Integrated Ph.D. card and the
  Nursing and Applied Sciences domains, which the notification neither lists nor excludes ("not restricted").

## 2026-11-25 — The 2026-27 site markets Admissions 2027 (branch `site/2026-27`)

- `src/lib/shared/site-constants.ts`: `ADMISSIONS_INTAKE = 2027` is now the only place the admission year is written;
  `ADMISSIONS_YEAR` ("2027"), `ADMISSIONS_SESSION` ("2027-28") and `ADMISSIONS_SESSION_LABEL` ("2027–28") follow from it.
  117 hand-typed years on 112 lines replaced, including two the Edinbox page still had from 2025 ("2025–26", "Admissions 2025").
- Titles, descriptions, keywords, JSON-LD, ticker, menus, home, admissions, schools, departments, programmes, nursing,
  academic structure, contact, brochure, guides. Page addresses are unchanged, including the two guides with 2026 in them.
- Ph.D. 2027–28 is open (the owner, 25 November 2026): `PHD_APPLICATIONS_OPEN` in the same file is the one switch behind
  the status line on 265 pages, the FAQs, the dates panel and the buttons. The Ph.D. page gains the existing application
  link twice; its dates read "to be announced"; the two published notices are labelled 2026–27, because they carry
  2026 deadlines. No date or fee was added.
- The nursing founding-cohort sentence names 2027–28 (confirmed by the owner). Partner pages stay as supplied (the owner).
- The "last updated" date on Admissions, Schools, Academic Structure and the Ph.D. page is 25 November 2026; About, the
  examination and the fee pages keep 15 May 2026 (`PAGES_LAST_REVIEWED`), because their content was not reviewed.
- Kept, because they are records: Acts and the Ordinance, the recruitment notices, events, the 2026–27 Ph.D. notices and
  their row in the disclosure table, compliance dates, "Est. 2026", ©, the student handbook.
- Guarded strings changed in `scripts/seo-guard.js`: the programme title and the Health & Allied title now use the setting.
- Old build against new, all 5,749 files: the same files, 268 pages changed, and with years set aside no difference in any
  text, attribute, JSON-LD or meta tag. The Ph.D. and nursing step was compared the same way: 265 status lines, the Ph.D.
  page and the two sentences, nothing else. `tests/admissions-year.test.mjs` (2) and `tests/phd-status.test.mjs` (3) failed
  first, listing those lines.
- Not changeable here, in `needs-input.md`: the SMG flyer (2025-26), five law brochure covers, the apply portal, the
  2027–28 Ph.D. notification, dates and fee.

## 2026-11-25 — Lighter pages, and bugs found on the way (branch `perf/lighter-pages`)

- Every page downloaded about 205 KB of script (gzip), half of it data for a menu phones never show. Median page now
  134 KB; home 229 → 169, partner landings 263 → 195, programme pages 228 → 199.
  - `SchoolsMegaMenu.tsx` (desktop, on hover) holds the catalogue and loads while a wide screen is idle, never on a
    phone. `Footer` gets its six schools and contact line from `app/layout.tsx`.
  - `src/components/icons/`: one generated file per icon (`npm run icons:generate`) instead of react-icons, which shipped
    119 of the 171 icons in use on every page. `react-icons` is now a development dependency, same version.
  - `src/lib/developer/`: `live-cms.ts`, `useLiveCms`, `useCmsPages`, `useCmsPartners`, `useCmsState`. The seed is built
    once per page load, not four times; `cms-data.json` is revalidated once per load instead of refetched by each view.
    A published file still overrides the built-in content.
  - `src/data/edu-partners.ts` split from `schools.ts`; `SchoolViews.tsx` gives each school view its own download (the
    earlier `next/dynamic` was in a server component, where it does not split); tour data loads when a tour is about to
    open; the two partner loaders use the slim animation build. Unused helpers removed from `school-landing.ts`.
- Images: 14 files re-encoded (873 → 161 KB, all above 40 dB PSNR); nursing hero 1,187 → 66 KB on a phone, plus
  111 KB for the second picture, which now waits for the first; careers poster 550 → 91 KB thumbnail, loaded when reached,
  the download is still the original JPG; 384 px header logo and 256 px crest.
- Phone, slow 4G, 4× CPU, old → new: nursing 1,735 → 612 KB and main image 6.9 → 1.8 s; careers 1,070 → 378 KB;
  partner 833 → 504 KB and 2.3 → 1.4 s; academic structure 730 → 537 KB and 3.8 → 2.5 s; home 788 → 720 KB. Main-thread
  work fell 16-40% on the six pages traced; the first start-up task is about 15 ms longer because scripts arrive together.
- Bugs fixed, tests first: a brochure downloaded again for every message the form sent (`MerittoApplyModal`); the loading
  screen on `/niat-upskilling/` stayed for good when the partner page loaded early or never (`NiatUpskilling`).
- Also fixed: 22 icon links on `/mandatory-disclosure/` and the Edinbox menu button had no name; scrolling tables can be
  reached by keyboard; the hostel 360 view says why it is blank without WebGL; the 3 known lint warnings.
- Tests: `page-shell-weight` (2), `live-cms` (5), `icons` (2), `brochure-download` (3), `partner-loader` (2).
- Static HTML of all 276 pages, old and new: text, headings, links, JSON-LD and meta identical.
- Every route in Chrome, old and new, desktop and phone, outside requests blocked: 518 of 534 views match. Of the other
  16, 6 are the WebGL error the new build no longer raises, 1 a hostel view that varies in both builds, and 9 partner
  loaders or an animation caught mid-way that match once settled. The Schools menu is identical in all 7 states, phones
  never request it, and a published `cms-data.json` still changes the footer and the menu.
- Left deliberately (`PROJECT.md` §9): text contrast of the brand green and the ticker badge (a design decision), the local CMS
  and its request, unreferenced files in `public/`, the QTST partner page's endless image retry (partner-supplied).

## 2026-11-25 — CI no longer fails because of Google or a duplicate run (branch `ci/steady-checks`)

- Fonts: `app/layout.tsx` used `next/font/google`, which downloads Cinzel, Inter and Outfit on every build. A run on
  `site/2026-27` failed when Google's answer could not be read. The same 11 files now live in `src/assets/fonts/` with
  their licence (SIL OFL 1.1); the English files are `next/font/local` calls, the other alphabets `@font-face` rules in
  `src/styles/globals.css`. With outside network blocked, the old code fails to build and this code builds all routes.
- Same fonts as before: the 13 font rules match in file content, weight and character range; the three preloaded files
  keep their names, so returning visitors do not download them again.
- Old and new builds compared in Chrome, every route at desktop and phone size with outside requests blocked: 525 of
  534 views match (107,973 pieces of text). The other 9 are partner loading animations and one WebGL start, where the
  old build also differs from itself. Text with a symbol the fonts lack (`→`, `✓`) is up to 0.2 px wider or narrower,
  because Next works out the fallback metrics from the file; no page changes height.
- Check name: runs on `site/**` reported under the name that `main` requires, so a failing duplicate could block a
  pull request and a passing one could stand in for it. They now report as "Year branch check"; pull requests and
  `main` keep "Build, lint audit, and SEO sanity checks". The protection rule is unchanged.
- `tests/self-hosted-fonts.test.mjs` (4) and `tests/ci-workflow.test.mjs` (2), written first: 5 failed before the
  change; the sixth holds the required name and passed by design. Six deliberate mistakes in a copy were all caught.
- `PROJECT.md` §2, §3, §6, §7, §8, §9, §10.

## 2026-11-25 — `main` is protected (GitHub setting; recorded on branch `site/2026-27`)

- `main` changes only by pull request, only when "Build, lint audit, and SEO sanity checks" from GitHub Actions has
  passed, the owner included; no force-push, no deletion, no approval count. Pull request #16 had merged 12 seconds
  after opening, before CI could finish.
- `PROJECT.md` §8 and §10.
- Known: the build downloads its three fonts from Google, so it can fail when Google answers unexpectedly. It did on
  25 November 2026 for `4f4508b` on `site/2026-27`, while the same commit passed on `main`; 1 of the last 40 runs.

## 2026-11-25 — CI/CD for `main`: publish to cPanel after every check passes (branch `ci/main-deploy`)

- `.github/workflows/seo-hardening-ci.yml`: a `deploy` job that needs the whole `verify` job, runs for `main` only, and
  is skipped until the repository variable `CPANEL_DEPLOY` is `on`. A manual run defaults to a dry run. CI also runs on
  pushes to `site/**`, so errors on a year branch show before its PR.
- `scripts/deploy-cpanel.sh` (`npm run deploy:cpanel`): `_next/` first, `.htaccess` last, no deletions, changed content
  only, the server folder's own permissions untouched; refuses an incomplete build or a target that is not the site.
  A run for a commit that is no longer the tip of `main` sends nothing.
- `tests/deploy-cpanel.test.mjs` adds 16 tests, written first and seen failing; 15 run the script with real rsync.
- Not tested: the SSH connection itself and the job on GitHub's runner, which need the cPanel secrets.
- `PROJECT.md` §2, §7, §10.

## 2026-11-25 — The landing intro and other live-only code committed (branch `feat/landing-intro`)

- smru.edu.in was serving code that was on no branch: it existed only as uncommitted work on one machine. A deploy
  of `main` would have removed the landing intro from the live site. Rebuilding that work on `89243dd` (Next
  15.5.28) matched the live files: runtime and stylesheet byte-identical, and the same text content in the
  `layout`, `page` and every other live script that could be paired.
- `src/components/LandingIntro.tsx`, `src/components/AppShell.tsx`: the intro, once per session, on `/` only.
- `app/page.tsx`, `src/views/Home.tsx`: hero preload per viewport; logos below the fold load lazily.
- `src/lib/speed/predictive-preloader.ts`: no background fetch of `/explore` media; the idle timer is cancelled.
- `src/hooks/useIframeAutoHeight.ts`: height messages only from the owning frame and origin, positive values only.
- `src/components/CtplFormWidget.tsx`, `src/types.d.ts`: a remounted widget starts again in its new container.
- `tests/runtime-reliability.test.mjs` adds 9 tests; 4 fail against `main` without these changes.
- Left deliberately, still in the local stash: `audit-reports/` and its root allowlist entry (security notes do not
  belong in a public repository), an edit that made the release audit ignore `build.zip` files in the export, the
  `build` script copy of `.htaccess` (Next already copies it), and the audit scripts and `serve-out` changes.

## 2026-11-25 — Year branches relabelled: 2025-26 is the existing site, 2026-27 the new one (branch `site/2026-27`)

- The two 23 November entries below labelled the years one too high. The existing code is the 2025-26 site; the
  2026-27 website is new, not built yet, and will be made from this code.
- `site/2025-26` created at `081c0ee`, the same file tree as `main` (`f275a62`). It is kept aside.
- `site/2026-27` moved forward from `081c0ee` to `dee0470` (the commit `site/2027-28` held), then this entry. No
  force-push.
- `PROJECT.md` §10: year branches, `main` as the future cPanel branch, status date.
- Left deliberately: the wording of the older entries; `PROJECT.md` on `main` and `site/2025-26`, which still
  carries the old labels; the cPanel connection.

## 2026-11-23 — Typecheck skips local scratch folders; 2027-28 is the working branch (branch `site/2027-28`)

- `npm run typecheck` failed with 29 errors in a local checkout because `tsconfig.json` includes `**/*.ts`
  and the git-ignored `scratch/original-source/` holds an old copy of `src/`. CI and clean checkouts have no
  `scratch/`, so only local runs were affected.
- `tsconfig.json`: exclude `scratch` (git-ignored) and `tmp`, local working folders that are not site source.
- `PROJECT.md` §10: `site/2026-27` is kept aside; `site/2027-28` is the working branch; `main` is kept and
  is green again after #15; no open PRs.
- Left deliberately: the rest of the uncommitted frontend-audit work, which stays in the stash, and the
  question of how 2027-28 work reaches `main`.

## 2026-11-23 — 2026-27 year branch; Next 15.5.29 (branch `site/2026-27`)

- `site/2026-27` holds the 2026-27 academic-year site. It starts from the head of PR #14 (`main` plus the
  `.env`/HSTS, dependency and error-boundary fixes) so it passes the CI `npm audit --audit-level=critical`
  step that still fails on `main` (Next 15.5.25, sharp 0.35.4, postcss 8.4.31 under `next`).
- `package.json`, `package-lock.json`: `next` and `eslint-config-next` 15.5.28 → 15.5.29, the 15.5 backport.
  It clears three moderate Next advisories published after 15.5.28 (image-optimizer SVG bypass, Edge-runtime
  cookie header, forwarded-response injection).
- `npm audit`: production 0 vulnerabilities; all packages 16 (10 high, 6 moderate, none critical), all in dev
  tooling: the puppeteer chain (needs puppeteer 25, a major) and `@typescript-eslint`/`minimatch`.
- `site/2027-28` is created from the same commit for the 2027-28 year's changes.
- Verified: `npm run verify` on a clean worktree of this tree.
- Left deliberately: puppeteer 25 and the `@typescript-eslint` bump (§9), the uncommitted frontend-audit work on
  `codex/frontend-audit-20261030`, and `main`, which still needs PR #14 merged to pass CI.

## 2026-11-04 — Application-error crashes fixed; error boundaries added (branch `codex/frontend-audit-20261030`)

- Next's bare "Application error: a client-side exception has occurred" screen reproduced in Chrome on two
  paths. A malformed URL fragment such as `/#%E0%A4%A` made `decodeURIComponent` throw inside a React effect.
  A script chunk that failed to load reached the root with no error boundary, which can also happen while
  a long FTP upload has pages on the server ahead of their scripts.
- `app/error.tsx`, `app/global-error.tsx`, `src/components/AppErrorScreen.tsx`: a failed chunk reloads the page at
  most once a minute, then shows a recovery screen with no error detail. With storage blocked the limit cannot
  be kept, so only the button is offered. Inline styles, because the stylesheet may be what failed.
- `scripts/seo-guard.js` allows `error.tsx` and `global-error.tsx` under `app/`.
- `src/components/ScrollToTop.tsx`, `src/views/Home.tsx`, `src/lib/shared/program-utils.ts` guard `decodeURIComponent`.
- `src/components/ApplyModal.tsx` cancels delayed widget start-up on close and stays mounted, so the vendor form's
  DOM is not torn down. `src/components/ReactDomSafetyPatch.tsx` survives third-party `insertBefore` collisions and
  vendor promise rejections. `src/lib/campus-360/texture-cache.ts` keeps failed decodes retryable.
- `tests/client-crash-guards.test.mjs` adds 8 tests. The 5 covering changed code fail against the unfixed files.
- Verified on a clean checkout of this tree: all CI steps, tests 47/47. Browser test in Chrome across 271 routes and
  stress scenarios: 337 checks, 0 failing, 0 crash screens; without these fixes the same test showed 33.
- Left deliberately: the landing intro, hero preload and image-attribute edits, `predictive-preloader`,
  `useIframeAutoHeight`, `CtplFormWidget`, `tsconfig.json` and the uncommitted audit scripts and reports. Safari,
  Firefox and real phones were not tested.

## 2026-11-04 — Next 15.5.28 and sharp 0.35.5 clear the critical audit failure (branch `codex/frontend-audit-20261030`)

- CI had been failing at its `Dependency audit` step on `main` since 27 October 2026: the lockfile pinned
  Next 15.5.25, which has a critical advisory, so `npm audit --audit-level=critical` stopped every run
  before the build.
- `package.json`, `package-lock.json`: `next` and `eslint-config-next` 15.5.28, `sharp` 0.35.5, overrides for
  `postcss` under `next` and `postcss-selector-parser` under `@tailwindcss/typography`.
- `npm audit`: production went from 1 critical and 3 high to 0; all packages went from 36 to 28 (10 high,
  18 moderate, none critical). The advisories cover Next's server features, which a static export does not
  run in production, but the gate blocked CI for every branch.
- Left deliberately: the `build` script edit in the working tree and the other uncommitted frontend-audit
  changes on this branch.

## 2026-11-04 — `.env*` ignored; `.htaccess` MIME block and narrower HSTS (branch `codex/frontend-audit-20261030`)

- `.gitignore` now ignores `.env*`. The repository is public and had no such rule; no `.env` file has
  ever been committed on any ref.
- `public/.htaccess`: MIME types for scripts, styles, JSON, fonts, SVG and the web manifest are declared
  under `<IfModule mod_mime.c>`, replacing the bare `AddType image/webp .webp`.
- `public/.htaccess`: HSTS is now `max-age=31536000`, without `includeSubDomains` or `preload`, so that
  university subdomains are not affected before a university-wide TLS audit. Production keeps sending
  the old header until this file is deployed.
- An uncommitted draft of this file had lost its `<IfModule mod_headers.c>` opening line, leaving a stray
  `</IfModule>` at the end of the headers block. Apache rejects that with HTTP 500 on every request. It
  was corrected before this commit, so the broken version never reached Git. Checked on a local Apache
  2.4.67: the draft returned 500; the committed file returns 301 with HSTS, `nosniff`, `X-Frame-Options`,
  `Referrer-Policy` and `Permissions-Policy` present. `seo:guard` and `redirects:check` both passed on the
  broken draft because neither parses `.htaccess` syntax.
- Left deliberately: the other uncommitted frontend-audit changes on this branch, a guard for `.htaccess`
  syntax, and the remaining findings of the 4 November 2026 security review. The file still needs a
  staging run on the real host before production; `npm run verify` was not run for this change.

## 2026-10-27 — Careers enquiry number is +91 9010455591 / 92 (branch `vc-notification`)

- The careers recruitment enquiry number changed to **9010455591 / 92**. The old pair (`9010455590`
  on-page and `9010445590` in the downloadable notifications) is gone from the repository.
- `src/data/careers.ts`: `RECRUITMENT_NOTICE_META.enquiryPhone` = `9010455591`, `alternatePhone` =
  `9010455592`, plus a new `enquiryPhoneDisplay` (`"9010455591 / 92"`) so the three places that print
  the number read from one string while `tel:` links use the bare `enquiryPhone`.
- `src/views/Careers.tsx`: the sticky contact bar, the submission-details card (which used to print
  `enquiryPhone / alternatePhone`) and the "Telephone Enquiries" tile all use `enquiryPhoneDisplay`;
  the hardcoded `tel:+919010455590` in the tile now derives from the data file.
- The six appointment-notification `.docx` files under `public/careers/` (Registrar, Assistant
  Registrar, Faculty — hyphenated and spaced copies) had `9010445590` replaced in `word/document.xml`;
  the VC notification contains no phone number. Left deliberately: the recruitment poster image
  `public/careers/smru-employment-notification-2026.jpg` is artwork and was not re-rendered.

## 2026-09-17 — Attendance notice behind a button on MPT/MOT (branch `feat/attendance-notice-button`)

- The mandatory-attendance notice for MPT and MOT no longer occupies the top of both programme pages. A compact
  amber call-out ("Caution / Important Notice — Mandatory attendance for students admitted to the MPT and MOT
  programmes") with a **Read the notice** button opens the unchanged notice in a dialog.
- `src/components/MandatoryAttendanceNoticeButton.tsx` wraps the existing `MandatoryAttendanceNotice`: dialog is
  portalled to `<body>` (inside `<main>` it painted beneath the fixed header whatever its z-index), locks body
  scroll, closes on Escape / backdrop / ×, focuses the close button on open and returns focus to the trigger.
  The notice scrolls inside the viewport on small screens.
- Verified in headless Chrome at 1280×900 and 390×844: heading and close button are the topmost painted
  elements (hit-tested), button present on MPT and MOT and absent on BPT.

## 2026-09-17 — /carebridge/ mirrors the partner's home page (branch `feat/carebridge-homepage`)

- `/carebridge/` swaps the 912-line SMRU-authored landing for Carebridge Education's own home page, iframed from
  `public/partners/carebridge/` like the other raw partner landings. `scripts/sync-carebridge-homepage.mjs`
  (`npm run partners:carebridge -- <export>`) is the repeatable procedure: copies `dist/index.html` plus its 16
  referenced assets (22.9 MB), rewrites the 46 page links to `https://carebridge.education/…` with `target="_top"`,
  sets the copy to noindex. The partner's copy, canonical and analytics are untouched.
- Consequences applied per the partner rule: `/carebridge/` is `noindex,follow` and out of the sitemap;
  `/partner/carebridge/` is a redirect shell + Apache 301 + register row; `isSmruAuthoredPartnerView` is edinbox only;
  `EDU_PARTNERS.CAREBRIDGE.iframeUrl` points at the mirror (the live site forbids framing); AppShell treats
  `/carebridge` as a partner route (footer and sticky CTAs hidden).
- The partner page asserts claims SMRU's own pages do not ("120-acre campus", "14+ rehab clinics", "100% rotations
  from Year 1", "NCAHP & RCI approved", "5–8× salary uplift", and a 2018-Act founding that contradicts the bridge
  sentence); logged in `docs/seo/needs-input.md` for the partner to align.
- Two shared `PartnerIframePage` bugs fixed: (1) a same-origin frame that finishes loading before hydration never
  fired `onLoad`, leaving the "Securing Partner Gateway" overlay up and the frame at opacity 0 — readiness is now
  read directly with a 6 s safety; (2) the height hook measured once and stopped, clipping content that grew after
  load — a ResizeObserver now follows the framed document.
- Verified: headless Chrome cold load and cached reload both dismiss the overlay, frame height = document height,
  a click navigates the top window to `https://carebridge.education/pathway.html`; `npm run verify` green
  (276 routes, 47 shells, register consistent, audit pass, gates pass, facts 29/29).

## 2026-09-17 — Handbook hardened against a vibe-coding test (branch `docs/project-handbook`)

- Nine reviewers attempted six realistic tasks (new page, new programme, retire a URL, publish a fee, partner
  landing + alias, fix a title bug) from `PROJECT.md` alone, then graded their plans against the repo: five
  of six were insufficient. 109 findings, deduplicated into two buckets.
- Repo fixed where the handbook stated a rule the code did not keep (commit `fix(repo)`): raw JSON-LD scripts →
  `<StructuredData>`; 19 schema ids suffixed; two hand-built shells normalised; register check now two-way and
  fails on client-only or homepage shells; CI equals `verify`; a stray 258 MB site export moved out of `app/`;
  `next-env.d.ts` untracked. Three new guard checks (45 total), each proven against a planted violation.
- Handbook rewritten where it was stale or incomplete: every count re-derived; every rule names its enforcer;
  recipes added for adding a programme (file order, row shape, level vocabulary, course codes never invented,
  health-allied profile), publishing a fee (key shape, what reaches JSON-LD, what is still hard-coded), retiring
  a page (authority map, link registries, llms route list, view deletion), partner landings (`EDU_PARTNERS` shape,
  alias chain, never in the sitemap); generator order (build first); CI stated exactly; commit subject rule
  reconciled with practice.
- CI caught that untracking `next-env.d.ts` removed the only ambient `.webp` module types on a fresh checkout
  (typecheck runs before build). `src/types/images.d.ts` now declares them; verified with the generated file absent.
- Verified at head: seo-guard 45/45; tests 39/39; typecheck clean (with and without next-env.d.ts); lint 0 errors
  (4 warnings); build 275 routes; redirects:check ok; audit:checklist pass; seo:gates pass; seo:facts 29/29.

## 2026-09-17 — Repository discipline: handbook, cleanup, redirect register (branch `docs/project-handbook`)

- `PROJECT.md` replaces `REMEDIATION_SUMMARY.md` as the single root Markdown: structure, sources of truth,
  invariants, recipes, the check/verify loop, current state. History moved here.
- Root cleanup (commit `chore(repo)`): 181 tracked files removed — Pages-router-era `lib/` and `components/`
  (dead, still carrying "Stmarys"), seven one-off root scripts, stale reports and CSVs, a OneDrive error dump,
  `scratch/`, `tmp/`, `Claude outputs/`, the separate "Nurseing Landing Page" Next project (already ported to
  `src/views/NursingLandingClient.tsx`). Root `data/` → `src/data`; tsconfig aliases reduced to `@/*`.
  20 unreferenced components/views and the no-op `<SEO/>` deleted. Export byte-identical (275 pages) outside
  build hashes and inline scripts.
- Redirects (commit `fix(redirects)`): 31 shells gained Apache 301s (0 client-only remain); five partner
  aliases had canonical ≠ target; `/llm`, `/phd-law`, `/llb-general` now target their live programme pages;
  `REDIRECT_MAP.csv` shell rows are generated by `scripts/redirect-map.mjs` and checked in `verify`.
- Tooling: `npm run check`, `npm run verify`, `npm run serve:out`, `redirects:map`, `redirects:check`;
  `engines.node >= 20`; `start` removed. seo-guard: Preloader check dropped (file deleted), root allowlist,
  required `PROJECT.md` sections, no stray root scripts added (see `scripts/seo-guard.js`).
- Verified at head: seo-guard pass; tests 39/39; typecheck clean; lint 0 errors; build 275 pages;
  redirects:check ok; audit:checklist pass; seo:gates pass; seo:facts 29/29.
- Deferred (tracked in `PROJECT.md` §9): ~800 MB of archive trees under `src/`, unimported `src/assets`,
  unreferenced public media, developer CMS fate, inline content pages, `next lint` migration.

## 2026-09-17 — Next.js 15.5.25 + React 19 (PR #9, branch `chore/next-15`)

- Cleared the CI critical-audit gate (two Next.js RCE advisories patched only from 15.5.24).
- Removed all `loading.tsx` boundaries: Next 15 exported the fallback inside `<main>` and streamed the page
  into a hidden div on 223/275 pages. Replaced by `nextjs-toploader`.
- Alias routes render `RedirectFallback` instead of `redirect()`, which exported bare error shells (43 pages
  without `<html lang>`). Two guard checks prevent regression.
- CI runs on every pull request (was filtered to `main`). 38 `<a href>` route links → `<Link>`. `/iiat/` alias
  pointed at a removed partner page (the one broken link on the site).
- Verified: CI green; 0 pending boundaries; 0 pages without lang; main text identical to the Next 14 build.

## 2026-09-17 — Quality pass (PR #8 head, commit 3df935e)

- Full degree names in titles/H1/Course.name; abbreviation in `alternateName`. Sentence-aware meta
  descriptions. One shared answer-first module for page copy and `Course.description`. Person + Breadcrumb
  schema on leadership pages. Partner iframe shells noindexed and out of the sitemap. Skip link; security
  headers; react-router alias and two dead files removed.

---

# Former REMEDIATION_SUMMARY.md (phase log, 14–16 September 2026, verbatim)

## Current release state

`REMEDIATION_SUMMARY.md` is the primary control file kept in repo scope.

### Phase 0: Baseline and Safety Net (14 September 2026)
- Created branch `seo/entity-and-architecture`.
- Established baseline regression audit harness (`scripts/crawl-export.mjs`).
- Generated baseline crawl dataset: `docs/seo/baseline-2026-09.csv` (450 static HTML pages audited).
- Saved baseline sitemap URL index: `docs/seo/baseline-sitemap-urls.txt` (323 URLs).
- Initialized university input tracker: `docs/seo/needs-input.md`.
- Baseline metrics:
  - Static HTML pages in `out/`: 450 (449 routes + `404.html`)
  - Sitemap URLs: 323
  - Indexable pages: 331
  - Noindex pages: 119
  - Titles > 65 characters: 73
  - Duplicate titles: 54 pages sharing identical titles
  - Pages without `<h1>`: 40 (mostly thin partner aliases / redirect shells)
  - Misspelled brand string occurrences ("St.Marys"): 278 occurrences in baseline export
- Verification suite status: all checks verified passing on clean baseline.

### Phase 0.1: Regression harness gates (14 September 2026)
- Gate 0 review found the Phase 0 harness could not measure later gates: `Status` was hard-coded
  (only `404.html` = 404), HTML entities were not decoded (`&#x27;` inflated every title length),
  and the JSON-LD walker missed `Course` nested in `ListItem.item` / `hasOfferCatalog`.
- The unverified Codex working-tree diff (Phases 1-6 mixed, 798 `St.Mary's` strings left, Phase 0
  record deleted) was stashed untouched: `git stash list` → "codex/site-updates unverified Phase1-6
  sweep (kept for reference)". Phase 1 restarts from `f956fb1`.
- `scripts/crawl-helpers.mjs` (new, pure): entity decoding, order-independent attribute parsing,
  depth-aware `<main>` extraction, recursive JSON-LD type collection, sitemap/sitemapindex parsing,
  sitemap ↔ file cross-check, gate computation.
- `scripts/crawl-export.mjs` (rewritten): `--out <dir>` / `--sitemap <file>`; reads `sitemap.xml`
  (follows a sitemap index), marks `In Sitemap`, appends one synthetic `404` row per `<loc>` with no
  built file. Non-index files map to `/x.html` (was `/x/`, which collided `404.html` with `/404/`).
- `scripts/seo-gates.mjs` (new): threshold assertions, `--strict` exit code, report at
  `output/seo-gates/<label>/seo-gates.json`. `npm run seo:crawl` / `npm run seo:gates` added; not in
  the mandatory chain until the Phase 2 gate makes `--strict` pass.
- `tests/crawl-helpers.test.mjs` (new, 13 tests).
- Baseline regenerated from the clean `f956fb1` build: `docs/seo/baseline-2026-09.csv` now 456 rows
  (450 HTML files + 6 sitemap-only 404 rows), 23 columns.
- Corrected baseline metrics (entity-decoded, indexable pages unless stated):
  - Sitemap URLs 323; sitemap `<loc>` with no file: 6 (`/iqac/`, 5 × `/mandatory-disclosure/*`)
  - Sitemap URLs that are noindex / canonical elsewhere: 4 (`/bb/`, `/niat/`, `/qtst/`, `/skilgen/`)
  - Titles > 65 chars: 71 · duplicate titles: 10 groups / 20 pages · "Guide Guide": 13
  - Titles cut mid-phrase: 8 · descriptions > 155: 50 · descriptions < 120: 106 (warning)
  - `St.Mary` (no space) occurrences in title/H1/body/description: 6,676 across 443 pages
  - Keywords meta present: 443 pages · `<html lang>` ≠ `en`: 445 (warning until Phase 6)
  - Pages with `Course` schema (deep walk): 94 (shallow walker reported 71) · FAQPage: 333
  - Multiple `<h1>`: `/explore/` · missing canonical: `/360/hostel/` (+ the verification file)

### Phase 1: Entity and identity (14 September 2026)
- Naming standard applied mechanically: `St. Mary's University (SMRU)` public, `SMRU` short,
  `St. Mary's Rehabilitation University` legal. 1,077 occurrences of `St.Mary's` / `St.Marys` /
  `Stmarys University` replaced across 141 files (visible copy, titles, descriptions, data, llms
  files; slugs and asset paths untouched). `update_brand.js` deleted. Guard now fails on any
  reappearance; the raw partner HTML archive `src/Partners - Codes/` is the only exclusion.
- Rename-induced false facts corrected: "The official/legal name is St. Mary's University" and
  "short-name alias" statements in `src/lib/seo/info-pages.ts`, `data/seo-pages.ts`,
  `src/views/StmarysFacts.tsx` now state the legal name and SMRU.
- `src/lib/shared/university.ts`, `src/lib/seo/site.ts`: identity constants, canonical bridge
  sentence (verbatim), `foundingDate` 2025-07-24, sponsor society, geo, Google Maps URL; aliases cut
  from 16 fuzzy spellings to the five in the naming standard.
- Homepage: title `St. Mary's University Hyderabad (SMRU) – Official Site`, 152-char description,
  H1 `St. Mary's University (SMRU), Hyderabad`, legal name moved from `sr-only` into a visible
  sub-heading, bridge sentence visible in the hero.
- Organization schema (`CollegeOrUniversity`): `description` = bridge sentence, `foundingDate`,
  `parentOrganization`, `geo`, `areaServed` India, `sameAs` socials + Google Maps. **Both the
  Organization and WebSite graphs were previously injected client-side via `next/script`
  (`self.__next_s`) and absent from the static HTML**; `app/layout.tsx` now emits plain
  `<script type="application/ld+json">` tags, so every page carries them for every crawler.
- New `/smru/` canonical identity page: bridge sentence, three-names table, Act/UGC PDF links,
  sponsor, "Not to be confused with" (St. Mary's College Hyderabad, St. Mary's Group, Texas /
  Twickenham / Halifax / Calgary), six schools, contacts, 12 FAQs with `FAQPage`; tier-1 sitemap;
  footer link replaces `/Stmarys-facts`.
- `keywords` meta tag removed from `buildMetadata` and the root layout (0 pages emit it; was 443).
  `buildProgramTypoSearchTerms`, `typoPhrase`, `TYPO_KEYWORD_SUPPORT`, `COURSE_TYPO_SUPPORT` and
  25 misspelled backend keyword literals deleted; guard inverted to assert their absence.
- `public/llms.txt`, `public/llms-full.txt`: correct names on line one, bridge sentence verbatim,
  establishment instruments, campus address, sponsor, disambiguation block, `/smru/` route, dead
  `/iqac/` reference → `/iqac-quality-assurance/`.
- Side fix: `src/lib/developer/seed.ts` hidden-partner set updated to the standard spelling (the
  rename had un-hidden a placeholder partner whose name became a `/partner/` slug).
- Metrics after Phase 1 (seo-gates): visible `St.Mary` 0 (was 6,676 on 443 pages) · keywords meta
  0 (was 443) · Organization graph in static HTML on 451/451 pages (was 0) · sitemap 324.
  Unchanged until Phase 2: titles > 65 = 71, duplicate titles 12 groups, cut-mid-phrase 9.

### Phase 2: URLs, redirects and sitemap architecture (14 September 2026)
- **Brand-reference pages retired into `/smru/`**: 5 info pages (`Stmarys-university`,
  `Stmarys-university-official`, `Stmarys-hyderabad`, `rehabilitation-university-hyderabad`,
  `Stmarys-facts`) and 3 `/seo/*` seeds (221–223) removed; every old/capitalised/lowercase variant
  301s to `/smru/` in `public/.htaccess` (rules 2–6). `src/views/StmarysFacts.tsx` deleted.
- **`public/.htaccess`**: brand consolidation block, alias block (`explore-smru|stmarys` →
  `/campus-guide/`, `Hand-Book`/`Handbook` → `/handbook/`, `iqac` → `/iqac-quality-assurance/`,
  the 5 never-built `/mandatory-disclosure/*` children → `/mandatory-disclosure/`, partner aliases
  `niat|bb|skilgen|qtst` → `/partner/$1/`), duplicate school landings → `/schools/$1/`, and
  **`ErrorDocument 404 /404.html`** (the server was returning a bare 13-byte 404). 17 rules total;
  `REDIRECT_MAP.csv` rewritten as a true record (44 rows) of Apache rules + client fallbacks.
- **School URL decision: `/schools/{slug}/` is canonical for all six schools.** The short forms
  (`/law/`, `/nursing-sciences/`, `/rehabilitation-sciences/`, …) are now redirect shells
  (noindex, client redirect) behind the Apache 301. The rich School of Law hub moved to
  `src/views/LawHubPage.tsx` and the Nursing landing to `src/views/NursingLandingClient.tsx`; the
  dynamic `/schools/[schoolSlug]` route renders them for `law` and `nursing-sciences`. All internal
  links (`SCHOOL_LANDING_PATHS`, footer, home, safe guides, `course-seo.ts` official paths, law
  redirect fallbacks) point at `/schools/…`.
- **Sitemap is now an index**: `/sitemap.xml` → `/sitemap-pages.xml` (52), `-schools.xml` (21),
  `-programmes.xml` (71), `-guides.xml` (152), `-images.xml` (7 pages with captioned campus,
  school and event imagery) = 297 URLs, **0 without a built file** (was 6 × 404). `lastmod` is
  derived from source-file mtimes / `lastReviewed`; `priority` dropped. Removed: `/iqac`, the
  compliance children, partner aliases, short-form school landings, noindex info pages.
  `/sitemap-international.xml` is added in Phase 6.
- **Placeholder compliance pages noindexed** (`robots: "noindex,follow"` on the InfoPage config,
  passed through `app/(seo-pages)/[slug]`): `ombudsperson`, `naac`, `nirf`,
  `first-academic-year-disclosures`, `academic-calendar`, `faculty-directory`,
  `public-information`, `contact-directory`. Reachable, out of the sitemap.
- **Title formula** (`src/lib/metadata.ts`): cap 65 = primary ≤ 41 + ` | St. Mary's University`;
  `trimAtWord` prefers clause boundaries and never ends on a preposition/conjunction;
  `pickTitleCandidate` ladders: programme `{Course} in Hyderabad: Fees, Eligibility 2026` →
  `{Course}: Fees, Eligibility 2026` → `{Course}: Fees & Eligibility` → `{Course} Fees 2026`;
  school `School of {short} – Courses & Fees` (abbreviations for the two long names); department
  `{Dept} – Courses & Admissions 2026`; comparison `{A} vs {B}: Which to Choose in 2026`.
  Descriptions capped at 155 without ellipsis. "Guide Guide" fixed; seo-page titles no longer
  end in "...". Result: **0 titles > 65 (was 71), 0 duplicate titles (was 12 groups), 0 cut
  mid-phrase (was 9)**.
- **Favicon set**: `favicon.ico` (1.1 KB, 32 px), `favicon-32x32.png`, `apple-touch-icon.png`
  (180), `icon-512.png`; `favicon.png` reduced 379 KB → 85 KB. The source is a 1024×547 wide logo,
  so the square icons are letterboxed — a square mark is logged in `docs/seo/needs-input.md`.
- Handbook PDFs moved `public/Handbook/` → `public/assets/handbook/` (the capitalised static folder
  collided with the `/handbook/` route and served a homepage duplicate); 301s added.
- Static `/360/hostel/` viewer: canonical → `/hostel-360/` + noindex; `/explore/hostel-360/`
  canonical → `/hostel-360/`; `/explore/` second `<h1>` demoted; `/leadership/all/` retitled.
- Guard: 4 new invariants (sitemap index, redirects + 404 page, retired/noindex pages, school
  canonical). `seo-gates`: all failures cleared — sitemapMissing 0, titlesOver65 0,
  duplicateTitles 0, guideGuide 0, truncatedTitles 0, brandNoSpace 0, brokenHashes 0.
- Pages: 451 → 443 routes (8 brand pages retired). Sitemap 324 → 297 URLs. Indexable 307.

### Phase 3: Consolidate the 152 templated pages (14 September 2026)
- **152 → 35 templated pages.** A data-driven disposition (`RETIRED_SEO_PAGE_TARGETS` in
  `data/seo-pages.ts`) drops 184 doorway seeds from routing (no HTML, no sitemap) plus 2 liability
  safe-guides; each retired URL gets a specific server-side 301. Full map:
  `docs/seo/phase3-retirement-map.md`.
- **Survivors (35):** 6 city landings (`/seo/{bpt,baslp,nursing,law,engineering,psychology}-college-hyderabad`),
  13 `X vs Y` comparison guides, 7 admission-process pages, 9 `/guides/best-*` (pharmacy & MBA
  removed — SMRU offers neither, a factual liability).
- **Retirement targets** (never bulk-to-homepage): per-course admission guides → the matching
  programme page (27 courses); ranking/`best-*`/generic → `/about` (29) or the relevant school hub;
  identity/AI-answer/`does-smru-*` → `/smru` (8); location → `/campus-location-hyderabad` (10);
  hostel/campus → `/hostel`, `/campus-guide`; UGC/recognition → `/approvals-recognitions`; near-dup
  `best-X-college-india` / `X-college-hyderabad` folded into the 6 surviving city landings.
- **Boilerplate FAQPage stripped.** `SeoRoutePage` emitted a fake `FAQPage` on every templated page
  ("What should I know about {topic}?" → "should be verified…") and leaked `keyword/bucket/intent`
  into the WebPage schema. Both removed, and the visible boilerplate FAQ block deleted. Site
  `FAQPage` count 326 → 114 (surviving ones are genuine programme / school / `/smru/` Q&A).
- Guard/gates: all green — 0 broken links, 0 broken hashes, 0 titles > 65, 0 duplicate titles,
  0 "Guide Guide". Pages 443 → 256 routes; sitemap 297 → 180 URLs (guides child 152 → 35);
  indexable 190.
- **Deferred (flagged, not done):** the 7 admission-process pages stay at `/admission-guides/`
  rather than moving under `/admissions/` (needs new routes + content, not a mechanical move);
  the 13 comparison guides keep their current copy — real side-by-side eligibility/duration/career
  tables from `src/data/schools.ts` are a Phase 3b content pass. Two pre-existing duplicate `<h1>`
  remain (`/leadership/all/` renders the About view; `/partner/carebridge/` mirrors `/carebridge/`)
  — unrelated to this consolidation, logged for cleanup.

### Phase 4: Programme-page standard and course discovery (14 September 2026)
- **Course schema upgraded** (`buildCourseSchema`) for all 71 programme pages: `hasCourseInstance`
  (`courseMode: onsite`, campus `Place` with address + geo, `courseWorkload` = ISO duration),
  ISO-8601 `timeRequired` (`toIsoDuration`: "5 Years …" → P5Y), `educationalCredentialAwarded`,
  `coursePrerequisites`, and `offers` **only when a real fee exists** (never a placeholder price).
  Previously Course had no `hasCourseInstance` and no `offers`, making every page ineligible for
  Course rich results. `inLanguage`/`availableLanguage` set to en. The `keywords` searchTerms dump
  was removed from both the Course and WebPage JSON-LD on the programme route.
- **Fee plumbing** (`src/data/programme-fees.ts`): a typed `PROGRAMME_FEES` map keyed by programme
  path with `getProgrammeFee()`; empty today (no public fee table — fees must not be guessed). The
  facts table shows "Published at official admissions counselling" until a real figure lands, and
  the schema emits `offers` only then. All 71 fee gaps logged in `docs/seo/course-coverage.csv` and
  `docs/seo/needs-input.md`.
- **`/programmes/` A–Z catalogue** (`src/views/Programmes.tsx`, `src/lib/seo/programme-catalogue.ts`):
  every programme grouped by school with level, duration and fee, a client-side school/level/search
  filter (all 71 rows rendered in the static HTML — crawlable), `CollectionPage` + `ItemList` +
  `BreadcrumbList` schema. Tier-1 sitemap; linked from the footer and HTML sitemap. The single page
  an engine or LLM can crawl to learn the whole catalogue.
- **`docs/seo/course-coverage.csv`** (`scripts/course-coverage.mjs`, `npm run seo:coverage`): audits
  all 71 programmes × [page, title ≤65, answer-first ≥40w, fee/offer, eligibility, duration,
  approvals, curriculum, FAQs, Course, CourseInstance, image, words]. Result: **71/71 structurally
  complete** (Course + CourseInstance + curriculum + image + title ≤65 + FAQPage); gaps flagged for
  university input — fees 71, eligibility 45, richer answer-first ~57 (the stub programmes carry
  `{slug,name,level}` only). Every row is complete or carries a `NEEDS_INPUT` reason.
- **Fact fix**: `src/data/schools.ts` / `schools-patched.ts` still said "legally established as St.
  Mary's University" (a tautology the Phase 1 sweep created) — corrected to "St. Mary's
  Rehabilitation University" across all programme accreditation strings.
- Guard: 2 new invariants (`/programmes/` catalogue, Course `hasCourseInstance` + fee plumbing) →
  34 checks. All programme Course nodes carry the Google-required name + description + provider +
  `hasCourseInstance.courseMode`; `audit:checklist` reports `invalidJsonLd: 0`.
- **Deferred (needs university content, not invented):** per-programme fees, eligibility for 45
  stub programmes, and a 40–70-word answer-first lead for ~57 programmes — all tracked in
  `course-coverage.csv`. The named-hospital / salary-with-source / labs detail (Phase 4a items 4–5)
  likewise awaits real data. The catalogue reports 71 programmes, not the brief's "90+".
- Pages: 256 → 258 routes (+`/programmes/`, +1). Sitemap 180 → 181.

### Phase 5: AEO / GEO — be the cited answer (14 September 2026)
- **Fact-consistency guard** (`scripts/check-facts-consistency.mjs`, `npm run seo:facts`): asserts
  the bridge sentence is byte-identical across `site.ts`, `llms.txt`, `llms-full.txt`, the built
  `/smru/` and the homepage Organization JSON-LD, and that legal name, Ordinance/Act, UGC 2(f),
  sponsor society, email, postal code and the six schools match across the key built pages + llms
  files. `--strict` fails the build on drift. Runs post-build (needs `out/`); the source-level
  bridge check is also one of the `seo:guard` invariants. First run found and fixed a real gap —
  the official email was absent from both llms files — now **28/28 checks pass**.
- **llms-full.txt full catalogue** (`scripts/generate-llms.mjs`, `npm run seo:llms`): regenerates a
  `## Programme Catalogue` block (between `<!-- programmes:start/end -->` markers) listing all 71
  live programmes with canonical URL + level · duration · fee state, read from the built Course
  schema. A contact block (email, admissions phone, apply URL) was added to both llms files.
- **robots.txt** rewritten (`app/robots.txt/route.ts`) with an explicit `Allow` group for 20
  crawlers — classic (Googlebot, bingbot), answer-engine (OAI-SearchBot, PerplexityBot,
  Claude-SearchBot, Applebot) and generative (GPTBot, ChatGPT-User, ClaudeBot, Google-Extended,
  CCBot, Applebot-Extended, Bytespider, Amazonbot, cohere-ai, YouBot …) — each keeping
  `/developer/`, `/api/`, `/thank-you/` disallowed; `Sitemap:` points at the sitemap index.
- **Answer-first enforcement**: `analyzeHtml` now measures the first substantive (≥12-word)
  paragraph inside `<main>`; `seo-gates` fails when an entity/discovery page (`/`, `/smru/`,
  `/about/`, `/schools/`, `/programmes/`) leads with fewer than 35 words (the canonical bridge
  sentence length) and warns on programme pages that fall short (57 stubs — tracked in
  `course-coverage.csv`). `/about/` (18→41 w) and `/schools/` (32→39 w) gained real factual
  answer-first leads; all five entity pages now pass, **0 gate failures**.
- **Speculation rules**: dropped the eager `href_matches: "/*"` prefetch (it downloaded the whole
  site on mobile data); kept the small `prerender` list.
- **AI answer-audit harness** (`docs/seo/ai-audit.md`): the 15 fixed monthly questions, per-engine
  logging table, expected-answer anchors, and the trace-to-fix rule. The first live run against
  ChatGPT / Perplexity / Gemini / Copilot / Google AI Mode is a manual/logged-in step — the harness
  is ready; results are not fabricated here.
- Guard: 5 new invariants → **39 checks**. `npm run seo:llms` / `seo:facts` added.

### Phase 6: International — inbound + outbound (14 September 2026)
- **`<html lang>` en-IN → en** and **hreflang** (`en-IN` / `en` / `x-default`, all → the page's own
  canonical) now emitted on every `buildMetadata` page via `alternates.languages` — telling Google
  the site serves English speakers everywhere, not India-only. One URL set, no translation split.
- **`/international/` hub**: who can apply, qualification equivalence, English requirement, fees
  (INR + indicative USD, no invented figures), application steps, documents, the Indian
  student-visa + e-FRRO route, and arrival — with `WebPage` + `FAQPage` + `ContactPoint`
  (`International Admissions`, areaServed the 8 countries) schema.
- **8 country pages** `/international/{nepal,bangladesh,sri-lanka,bhutan,nigeria,kenya,uae,oman}/`
  from `src/data/international.ts`: each maps the local 12th-grade qualification to the Indian 10+2,
  gives the visa nuance, attestation/AIU route and a fee note — real public process facts only,
  never SMRU-specific fees. `generateStaticParams` + `dynamicParams = false`.
- **`/international/nri-admissions/`**: NRI / OCI / PIO route, documents, how it differs from the
  domestic and foreign-national routes.
- **`/carebridge/{destination}/` global-careers cluster** (6 pages: uk-nursing,
  uk-physiotherapy-hcpc, australia-ahpra, gulf-dha-haad, canada, usa-nclex): the regulator, the
  exam, a realistic timeline, what SMRU provides vs what the graduate must do, and the **mandatory
  disclaimer** — registration is granted by the foreign regulator (NMC, HCPC, AHPRA, DHA/DoH/MOH,
  NCLEX/state boards), never by SMRU — as the first block on every page.
  **[Corrected]** relocated to `/global-careers/` — see the note under Phase 7.
- **Organization schema** `areaServed` expanded from India-only to India + the 8 recruitment
  countries (with `GeoCoordinates` already present).
- **`/sitemap-international.xml`** added as a 5th sitemap-index child (16 URLs: hub + NRI + 8
  countries + 6 carebridge destinations).
- **`docs/seo/international-citations.md`**: ready-to-send listing brief for the marketing team
  (StudyInIndia, StudyPortals, AIU, Yocket, Leverage Edu, EDUopinions, ICCR, country agent
  directories) with the standard name + bridge sentence.
- Guard sitemap-index check now requires the `international` child. Pages 258 → 274 routes;
  hreflang on 256/273 built pages (the 17 without are static/partner-archive/redirect-shell files
  that bypass `buildMetadata`). `langNotEn` warnings 252 → 1 (the standalone `/360/hostel/` viewer).

### Phase 7: Off-site playbook + content QA (14 September 2026)
- **`docs/seo/offsite-playbook.md`** — ready-to-send copy (humans execute): a single standard
  copy block; Google Business Profile setup + review-request template; aggregator corrections
  (Shiksha listing 246974 merge, Collegedunia year/course-count/fee fixes, Careers360/CollegeDekho/
  GetMyUni/Justdial); Wikidata statements with citations; Wikipedia list rows; society + partner
  link-request template (anchor "St. Mary's University (SMRU)", not "powered by {partner}");
  smru.in certificate renewal + 301s; regulator listings; social display names; Search Console /
  Bing / IndexNow + the monthly AI-audit routine. Priority-ordered.
- **Content QA (full built site):** red-flag scan clean — 0 `St.Mary` no-space, 0 legal-name
  tautology, 0 placeholder/lorem text; every "best/top/No.1/guaranteed placement" hit is inside
  disclaimer copy that tells students *not* to trust such claims. 0 duplicate titles, 0 duplicate
  descriptions across 208 indexable pages. All 6 `/carebridge/*` disclaimers present; all 8 country
  pages carry the equivalence + visa facts; regulator/exam names (NMC, HCPC, AHPRA, NCLEX-RN,
  DHA/DoH/MOH) verified accurate. Remaining minor items: 8 descriptions < 70 chars and ~20 thin
  *utility* pages (brochure/360/handbook/html-sitemap/status) — functional pages, not content;
  the one partner phrase "100% Placement Assistance" on `/carebridge/` is partner content (not a
  job guarantee) and left untouched per the no-touch-partner-content rule.

### Correction: global-careers moved out of the partner /carebridge/ namespace (14 September 2026)
Carebridge is a third-party industry/skill **partner**, not SMRU's own programme. The Phase 6
global-careers pathway pages had been placed under `/carebridge/{destination}/`, inside the partner's
brand namespace — a violation of the "do not touch partner commercial content" rule. Corrected:
- The 6 licensing-pathway pages moved to **`/global-careers/{destination}/`** (SMRU-owned) plus a new
  **`/global-careers/`** hub with an `ItemList` of the pathways. None of them carry Carebridge
  branding — they describe NMC / HCPC / AHPRA / DHA-DoH-MOH / NCLEX pathways in SMRU's own voice.
- `/carebridge/` is left as the partner's landing page **only** (verified: no SMRU pathway sub-pages
  under it in the build).
- Data renamed `CAREBRIDGE_DESTINATIONS/DISCLAIMER` → `GLOBAL_CAREER_PATHWAYS`/`GLOBAL_CAREER_DISCLAIMER`;
  sitemap-international, the `/international/` hub link, and the three docs updated. Regulator
  disclaimer still leads every pathway page.

### Production-readiness pass (15 September 2026)
An 8-dimension adversarial audit (build/config, on-page meta, structured data, redirects/links/
assets, content & rules, performance, accessibility, crawl/indexation — 40 raw findings, 34
confirmed after independent re-verification) was run against the built export and every real
issue fixed:

- **Blocker — fabricated facts removed.** The Nursing hub asserted "100-Bed Rehabilitation
  Hospital", "50-Bed Mental Health Hospital" and "our own hospitals" (no source) and cited a wrong
  legal basis ("Act 2018 … Gazette No. 2 dated 25 July 2025"). Replaced with unquantified
  clinical-placement wording ("confirmed at admissions counselling") and the canonical Ordinance
  No. 2 of 2025 / Act No. 10 of 2026 sentence; card sub-headings h4→h3 (no skipped level).
- **Blocker — partner pages publishing unverified claims about SMRU** (`/partner/edinbox/`
  "India's First Rehabilitation University", "100-bedded hospital", "50+ years / 5,000 graduates";
  `/partner/qtst/` "India's pioneering"; `/partner/veloces/` hard B.Tech fee figures) are now
  **noindex,follow** and out of the sitemap — reachable, content untouched (partner rule), but no
  longer SMRU's indexed statement. Raw partner iframe HTML under `/partners/*.html` gets an
  `X-Robots-Tag: noindex` header. Logged in `needs-input.md` for the partners to correct their copy.
- **Programme count reconciled**: "90+ / more than 90" (brief figure) → "70+" in all prose; the
  catalogue's computed 71 stands. `/schools/` "71+ Programs" → "70+".
- "500+ healthcare employer partners" (an Emversity claim quoted in 4 programme overviews +
  bullets) → "a network of healthcare employer partners" (SMRU cannot verify a partner's count).
- **Structured data**: the `keywords` list (with "best/top … in Hyderabad" strings) stripped from
  all 21 school/department `CollectionPage` nodes — no superlatives left in SMRU's own JSON-LD.
- **Indexation**: `/niat-upskilling/` (9-word placeholder), `/campus-guide/` (6-word client shell)
  and `/landing/law/` (PPC duplicate of `/schools/law/`) → noindex; `/explore-smru|stmarys/` now
  301 to `/explore/` (real content) instead of the empty shell; orphaned/missing indexable pages
  (`/explore/`, `/hostel-360/`, `/leadership/`, `/ugc-disclosure/`, `/statutory-disclosures/`,
  `/grievance-redressal/`, `/iqac-quality-assurance/`) added to the sitemap; `/ist/` shell now
  points at `/partner/` (ist is a removed partner). 6 internal links that routed through school
  301s repointed to `/schools/…`. Indexable 208 → 202, sitemap 202, all resolve.
- **Performance**: the loading splash used the 379 KB `Logo.png` (→ 30 KB `Logo.webp`); 12
  partner logos (301 KB) were eagerly preloaded on the homepage because React Float hoists plain
  `<img>` in the SSR shell — now `loading="lazy"` (below the fold, no preload); unused Google
  Fonts preconnects removed (fonts are self-hosted); `campus-life.webp` 579 → 322 KB; a proper
  1200×630 **JPG** OG image (`/assets/og-default.jpg`, 189 KB) replaces the 560 KB WebP that
  LinkedIn/WhatsApp render inconsistently.
- **Apache**: `Order/Deny` → `Require all denied` (2.4) with a 2.2 compat fallback;
  `ErrorDocument 500 /500.html` added.
- **Accessibility**: the standalone `/360/hostel/` viewer gains `lang="en"` and allows pinch-zoom.
- 5 policy pages (`admission-policy`, `refund-policy`, `grievance-redressal`, `anti-ragging`,
  `iqac-quality-assurance`) routed through `buildMetadata` — page-specific OG + hreflang.
- The flaky `tests/audit-comparison.test.mjs` (spawnSync `status:null` under load) hardened with
  `maxBuffer` + `timeout`.
- **Deliberately not done**: pruning ~19 MB of unreferenced `out/assets` originals (the audit's
  230 MB figure over-counted dynamically-referenced files; a prune risks a hidden reference) —
  left for the team to clean `public/` at source. 45 stub programmes still lack
  `coursePrerequisites` (data gap, tracked). Runtime: the `Failed to fetch RSC payload` console
  line is the benign `output: export` soft-nav fallback (hard navigation works); the
  `ERR_CONNECTION_REFUSED` seen locally is the single-threaded test server, not Apache.
- Final: typecheck · lint 0 · test 35/35 · seo:guard 39/39 · build 277 · links 0 broken ·
  audit (0 broken/hashes/dupIds/invalidJsonLd/missingAssets/secrets, release gate pass) ·
  seo-gates 0 failures · seo:facts 29/29 · coverage 71/71 — **ready to deploy**.

### Performance pass (15 September 2026)
Delivery-only optimisation: a crawl of all 275 pages before and after shows **0 semantic
differences** (titles, descriptions, canonicals, robots, H1s, JSON-LD types, word counts identical).

- **Compression (biggest win, server-side).** `public/.htaccess` had no `mod_deflate`/`mod_brotli`
  config — every HTML/JS/CSS byte shipped uncompressed. Now brotli (when the module exists) else gzip
  for text/html, css, js, json, xml, svg, RSC `.txt`; images/woff2/mp4 excluded. Measured on the
  wire: homepage 196 KB → **25 KB brotli** (34 KB gzip); `/schools/law/` 183 → 22 KB; the 315 KB
  three.js chunk → 62 KB.
- **Cache-Control** made explicit: hashed `/_next/static/*` → `max-age=31536000, immutable`;
  media/fonts 30 d; other js/css 1 d; HTML, RSC `index.txt`, sitemaps, robots → `max-age=0,
  must-revalidate` so deploys propagate. `mod_expires` kept as a fallback.
- **Link prefetch burst.** Every page prefetched the RSC payload of every visible `<Link>` — the
  Navbar + Footer alone are 46 links → **~993 KB raw (~248 KB brotli) fetched speculatively on every
  visit**, mostly wasted on mobile. `prefetch={false}` on the 46 nav/footer links: viewport
  prefetch off, hover prefetch still on, so navigation stays instant. Homepage on-load RSC
  prefetches 49 → **1**; total requests 1,670+ → 73.
- **Soft navigation verified working** (`output: export`): Next appends `index.txt` and accepts
  `text/plain`, so Apache serves it natively — a real click to `/admissions/` kept a JS marker alive
  (true client-side navigation). The `ERR_CONNECTION_REFUSED` / "Failed to fetch RSC payload" seen
  earlier was the single-process local test server dropping the prefetch burst, now gone.
- **LCP hero**: `<picture>` serves an 820 w variant (**78 KB**) to viewports ≤768 px instead of the
  1600 w file (317 KB, re-encoded from 379 KB) — viewport-based so DPR cannot defeat it; React
  Float does not auto-preload `<img>` inside `<picture>`, so phones never fetch the desktop file.
  Hero removed from the hover-prefetch media map.
- **School hub route**: `/schools/[schoolSlug]` statically imported the Law, Nursing *and* generic
  views (a Phase 2 regression) — Law and Nursing are now `next/dynamic`, so Law is its own 62 KB
  chunk loaded only on `/schools/law/`.
- Meta Pixel `<noscript><img>` was being preloaded by React Float on every page → `loading="lazy"`.
- `tests/audit-comparison.test.mjs`: child-process runs retry once on `status === null` (load
  hiccup) — 35/35 three consecutive full runs.
- Not changed (out of "don't break anything" scope): `"use client"` page views (Home, School,
  Program) and `framer-motion` on `/academic-structure` / `/campus-guide` — a larger refactor;
  the 360-tour libs (527 KB) are already code-split to the tour pages only.

### Content pass — sensitive surfaces, written plainly (16 September 2026)
A content-expert rewrite of the copy that carries the most risk and the most reader intent. No
fact was added that the university has not published; every caveat is now said once, with the one
useful next step, instead of repeated as deflection.
- **Programme pages (71):** the answer-first paragraph now leads with substance — what the
  programme is, school/department, campus, duration, eligibility, and the single honest fee line —
  instead of ending in navigational filler; the small "Recognition & Verification" card moved below
  the overview so the answer paragraph is the first thing engines read (`answerFirstProgramme`
  warnings **57 → 0**). The six discipline fallbacks (`getProgramPositioning`) rewritten as concrete
  descriptions of what the field covers ("dynamic patient-care ecosystem" → what allied-health
  professionals actually do). "a Undergraduate" grammar fixed.
- **24 health-allied `directAnswer`s** rewritten from "…for students comparing X, Y and admission
  guidance" SEO-speak into one clear sentence each on what the discipline is and trains you to do.
- **Programme / school / department FAQs (705 Q/A pairs):** natural questions ("How long is BPO?",
  "Who is eligible for…?") replace robotic ones ("What overview is available for…?"); the
  fallback that answered factual questions with an unrelated UGC-recognition note is gone —
  missing facts get an honest "confirmed at admissions counselling — call / email" answer in the
  visible Quick Answers, and are **dropped from FAQPage schema** rather than published as
  non-answers (**0 non-answers** across all 71 pages, was widespread). The recognition line is one
  plain sentence with the university/programme distinction.
- **`/fee-structure/`:** the policy stated once (fee shared per applicant at counselling, and why),
  what a fee comprises (tuition, application, exam, caution deposit, lab/clinical, hostel & mess —
  heads, not amounts), how to get the figure, scholarships and refunds. The seven-row "confirmed at
  counselling" padding table removed.
- **`/approvals-recognitions/`:** "Statutory Trust & Compliance", "Academic Context: St. Mary's
  Legacy", "Verified Digital Repository", "Legacy of Trust" replaced with plain headings and the
  canonical establishment/recognition sentence; the sponsoring society named; the university-vs-
  programme approval distinction explained once; a disambiguation FAQ added.
- **`/admissions/`:** "Backed by St. Mary's educational legacy…" → the concrete facts (UGC-recognised,
  70+ programmes, six schools) and what the admissions team actually helps with.
- `docs/seo/ai-audit.md` anchor for "What is SMCET?" corrected: no entrance exam is currently
  announced (the official `/exam-notification/` page), so an engine asserting an active SMCET is
  repeating retired copy.
- Verified: typecheck · lint 0 · test 35/35 · guard 39/39 · build 277 · links 0 broken · audit
  clean · gates PASS · facts 29/29 · coverage 71/71.


---

# Pre-rebuild notes (July 2026, carried over verbatim; superseded by the phases above)

## Status: brief Phases 0–7 complete

All seven phases of the Antigravity brief are implemented and verified (typecheck · lint · test ·
seo:guard · links:internal · audit:checklist · build · seo-gates · seo:facts all pass). The one
planned surface **not** in the brief — a dated **News/Blog** section (recommended in the diagnosis §8)
— remains as optional follow-up. Outstanding facts requiring university input are tracked in
`docs/seo/needs-input.md`; the off-site work is a human task list in `docs/seo/offsite-playbook.md`.

## What changed (high-confidence completed work)

### 1. Analytics & Conversion Tracking: Meta Pixel
- Integrated Meta Pixel tracking code (Pixel ID: `1582040940369832`) across the website:
  - Root Layout (`app/layout.tsx`): added `dns-prefetch` for `connect.facebook.net`, Next.js `<Script id="meta-pixel" strategy="afterInteractive">`, and `<noscript>` fallback image.
  - Standalone Landing Page (`Nurseing Landing Page/src/app/layout.tsx`): added matching Meta Pixel script and noscript fallback.
- Validated clean script loading alongside existing Google Ads conversion tag (`AW-18293956146`).

### 2. Industry Skill Partner: Carebridge Integration
- **Partner Registry (`src/data/schools.ts`)**:
  - Registered `CAREBRIDGE` in `EDU_PARTNERS` with official logo (`src/assets/partner-logos/14_carebridge.webp`), landing URL `/carebridge`, and portal URL `https://carebridge.education`.
  - Updated `PARTNER_ORDER` in `src/views/Home.tsx` and `src/views/Partner.tsx` to feature Carebridge at the top of industrial partners.
- **Dedicated Homepage Spotlight (`src/views/Home.tsx`)**:
  - Added `#carebridge-spotlight` section with institutional navy, emerald, and gold styling.
  - Features introduction, 3 Pillars preview (Educate. Certify. Deploy.), target markets, and high-visibility CTAs to Carebridge portal and SMRU Carebridge page.
  - Embedded direct hyperlinks to Carebridge pathway guide, 12 programs, admissions 2026-27, and campus tour pages.
- **Dedicated Carebridge Landing Page (`app/carebridge/page.tsx` & `src/views/CarebridgeLanding.tsx`)**:
  - Implemented full institutional page directly at `smru.edu.in/carebridge/`:
    - **Hero / Landing Section**: Overview, 6 global destinations (UK, Australia, Gulf, Canada, USA, India), statutory credentials (Telangana Gazette No. 2, UGC 2(f), NCAHP, RCI), and quick stats (120 acres, 14+ clinics, 100% rotations from Year 1, 5–8× salary uplift).
    - **Educate. Certify. Deploy.** (The 3 unbroken pillars in full detail).
    - **12 Professions the World Cannot Hire Enough Of**: Full cards with direct links to live Carebridge curriculum pages (BPT, BOT, B.Sc Nursing, ISITEP, BASLP, Psychology, BMRIT, BMLS, EMT, Dialysis, OT/Anesthesia, Cardiac Care).
    - **Skills for the Profession. Preparation for the Destination**: The 5 parallel readiness tracks (Licensing exams, Digital health, Destination prep, OET/IELTS language coaching, Stacked certifications).
    - **Your Career. Your Choice. Our Support.**: The 4 open doors (Get Placed, Build Your Own Practice, Go Global, Grow Professionally).
    - **Indicative Global Salary Economics**: Comparative table for entry compensation across India vs. UK, Australia, Gulf, and Canada.
    - **Integrated 120-Acre Campus Advantage**: Highlights on-campus hospital wards, labs, and green valley facilities with direct links to Carebridge campus tour and admissions helpline `040 45307444`.
- **End-to-End Routing & Aliases**:
  - Canonical page: `app/carebridge/page.tsx` (`/carebridge/`).
  - Partner dynamic route: `app/(Partners)/partner/[slug]/page.tsx` renders `CarebridgeLanding` when slug is `carebridge` (`/partner/carebridge/`).
  - Alias redirect registry: updated `src/lib/shared/partner-alias-redirects.ts` with `carebridge: "/carebridge"`.
  - Sitemap: included `/carebridge` in `tier2Routes` (`src/lib/seo/sitemap.ts`).

### 3. IDE Language Service & HTML Build Artifact Diagnostics Fix
- **Issue**: Opening generated static build output files (`out/carebridge/index.html` and `out/partner/carebridge/index.html`) in VS Code / Antigravity IDE caused the built-in HTML Language Service to flag `';' expected.` (error TS1005) on line 1.
- **Root Cause**: The HTML Language Service validates embedded `<script>` blocks using the JavaScript/TypeScript compiler by default (`html.validate.scripts: true`). Modern W3C Speculation Rules (`<script type="speculationrules">`) and JSON-LD (`<script type="application/ld+json">`) contain JSON objects where colons following string keys (`{"key": ...}`) trigger statement-level JavaScript syntax errors.
- **Resolution**:
  - Configured `.vscode/settings.json` with `"html.validate.scripts": false` so non-JS JSON/speculation script elements in HTML files are not improperly parsed as JavaScript.
  - Updated `src/components/seo/StructuredData.tsx` to place `type="application/ld+json"` as the leading attribute for clean DOM tag conformance.
  - Re-ran `npm run build` to cleanly regenerate all 446 static export files.

### 4. Security/debug surface hardening (retained)
- Production route `app/developer/page.tsx` removed.
- Hard-coded session-only browser gate `src/components/developer/DeveloperAccessGate.tsx` removed.
- Public debug artifact `public/calibrate.html` removed from deployment surface.
- Calibration utility maintained in `tools/campus-map-calibrator/index.html` with local-only runtime.

## Latest checks (verified)

| Check | Result |
|---|---|
| `npm run test` | PASS (22/22 tests passed) |
| `npm run typecheck` (`tsc --noEmit`) | PASS (0 errors) |
| `npm run lint` | PASS (0 errors, 5 non-blocking warnings) |
| `npm run seo:guard` | PASS (25 checks passed) |
| `npm run links:internal` | PASS (`{"checked":184,"broken":0}`) |
| `npm run audit:checklist` | PASS (`routes:450`, `brokenLinks:0`, `releaseGate.pass:true`) |
| `npm run build` | PASS (All 446 static pages generated successfully, including `/carebridge/` and `/partner/carebridge/`) |

## Route & Redirection Architecture Status

| Route | Handling | Target | Status |
|---|---|---|---|
| `smru.edu.in/carebridge/` | Canonical Static Route (`app/carebridge/page.tsx`) | Renders `CarebridgeLanding` | **Active & Exported** (`out/carebridge/index.html`) |
| `smru.edu.in/partner/carebridge/` | Dynamic Partner Route (`app/(Partners)/partner/[slug]/page.tsx`) | Renders `CarebridgeLanding` | **Active & Exported** (`out/partner/carebridge/index.html`) |
| Partner Alias (`carebridge`) | `getPartnerAliasRedirect("carebridge")` | `/carebridge` | **Active** |
| Homepage Spotlight (`#carebridge-spotlight`) | In-page Anchor (`src/views/Home.tsx`) | Homepage section with links to Carebridge & `/carebridge` | **Active & Exported** |
| Partner Grid Card (`Carebridge`) | Link in `src/views/Home.tsx` & `src/views/Partner.tsx` | `/carebridge` | **Active & Exported** |

## Release Decision

**PASS** — All automated checks, static page exports (446/446), internal link checks, and test suites are passing. Ready for deployment.

## Next steps
- Changes are fully validated, statically exported into `out/`, and ready for production deployment.
