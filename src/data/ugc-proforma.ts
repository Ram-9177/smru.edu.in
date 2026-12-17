// The filled-in UGC "Proforma for submission of information by State Private Universities for ascertaining their
// norms and standards", as St. Mary's Rehabilitation University submitted it. A record: titles, page numbers and dates
// are copied from the submission (Index of Documents), never edited to suit the site. One entry per academic year;
// the page shows the newest first. Files live in public/assets/ugc-proforma/<year>/ and are generated from the
// signed scan (PROJECT.md §6); `pages` is the numbering printed in the submission, `pageCount` the pages in the file.

export type ProformaGroup =
  | "Submission"
  | "Establishment"
  | "Academic programmes"
  | "Faculty & staff"
  | "Infrastructure"
  | "Governance & finance";

export type ProformaDocument = {
  /** S.No. in the Index of Documents; 0 is the covering letter, which has no number there. */
  no: number;
  title: string;
  /** Appendix as numbered in the submission (Roman), absent for the covering letter and the Proforma itself. */
  appendix?: string;
  /** Page numbers as printed in the submission. */
  pages: string;
  group: ProformaGroup;
  href: string;
  pageCount: number;
  bytes: number;
};

export type ProformaSubmission = {
  year: string;
  yearLabel: string;
  submittedOn: string;
  submittedOnIso: string;
  addressedTo: string;
  copyTo: string;
  reference: string;
  attestedBy: string;
  complete: { href: string; pageCount: number; bytes: number };
  documents: ProformaDocument[];
};

import { UGC_PROFORMA_YEAR_LABEL } from "@/lib/shared/site-constants";

const dir = "/assets/ugc-proforma/2026-27";

export const UGC_PROFORMA_SUBMISSIONS: ProformaSubmission[] = [
  {
    year: "2026-27",
    yearLabel: UGC_PROFORMA_YEAR_LABEL,
    submittedOn: "17 December 2026",
    submittedOnIso: "2026-12-17",
    addressedTo: "The Joint Secretary (CPP-I/PU), University Grants Commission, New Delhi",
    copyTo: "The Secretary, University Grants Commission, New Delhi",
    reference: "UGC Letter No. F.8-24/2025(CPP-I/PU)/168722, dated 08.04.2026, Para 16",
    attestedBy: "Registrar, St. Mary's Rehabilitation University",
    complete: { href: `${dir}/smru-ugc-proforma-2026-27-complete.pdf`, pageCount: 543, bytes: 62628182 },
    documents: [
      { no: 0, title: "Covering letter to the UGC and Index of Documents", pages: "—", group: "Submission", href: `${dir}/00-covering-letter-and-index.pdf`, pageCount: 4, bytes: 487142 },
      { no: 1, title: "Proforma for submission of information by State Private Universities for ascertaining their norms and standards", pages: "1–53", group: "Submission", href: `${dir}/01-proforma.pdf`, pageCount: 53, bytes: 7772934 },
      { no: 2, appendix: "I", title: "Copy of the registered Society document", pages: "54–88", group: "Establishment", href: `${dir}/appendix-01-registered-society-document.pdf`, pageCount: 36, bytes: 3792901 },
      { no: 3, appendix: "II", title: "Composition of the Society / Trust", pages: "89–90", group: "Establishment", href: `${dir}/appendix-02-composition-of-the-society.pdf`, pageCount: 4, bytes: 225116 },
      { no: 4, appendix: "III", title: "Information about the members of the Society as members in other Societies or in the Board of Governors in companies", pages: "91–93", group: "Establishment", href: `${dir}/appendix-03-members-in-other-societies.pdf`, pageCount: 6, bytes: 320312 },
      { no: 5, appendix: "IV", title: "Information about the promoting Society's involvement in promoting or running any other University or Educational Institution", pages: "94–95", group: "Establishment", href: `${dir}/appendix-04-promoting-society-institutions.pdf`, pageCount: 4, bytes: 167845 },
      { no: 6, appendix: "V", title: "Copy of the Ordinance vide G.O.Ms. No. 59 dated 25.07.2025, the Gazette Notification No. 10 dated 21.01.2026 and the 2(f) certificate granted by the UGC", pages: "96–104", group: "Establishment", href: `${dir}/appendix-05-ordinance-gazette-and-ugc-2f.pdf`, pageCount: 12, bytes: 1343060 },
      { no: 7, appendix: "VI", title: "Information about off-campus centre(s)", pages: "105–106", group: "Academic programmes", href: `${dir}/appendix-06-off-campus-centres.pdf`, pageCount: 4, bytes: 129192 },
      { no: 8, appendix: "VII", title: "Information about off-shore campus centre(s)", pages: "107–108", group: "Academic programmes", href: `${dir}/appendix-07-off-shore-campus-centres.pdf`, pageCount: 4, bytes: 133566 },
      { no: 9, appendix: "VIII", title: "Information about courses running under distance mode", pages: "109–110", group: "Academic programmes", href: `${dir}/appendix-08-distance-mode.pdf`, pageCount: 4, bytes: 130853 },
      { no: 10, appendix: "IX", title: "Information about courses offered in study centre(s)", pages: "111–112", group: "Academic programmes", href: `${dir}/appendix-09-study-centres.pdf`, pageCount: 4, bytes: 132140 },
      { no: 11, appendix: "X", title: "Information about the programme(s) permitted to be offered by the Gazette Notification of the State Government", pages: "113–115", group: "Academic programmes", href: `${dir}/appendix-10-programmes-permitted-by-gazette.pdf`, pageCount: 6, bytes: 296125 },
      { no: 12, appendix: "XI", title: "Approval of the Bar Council of India and NCAHP circular dated 08.04.2026", pages: "116–134", group: "Academic programmes", href: `${dir}/appendix-11-bci-approval-and-ncahp-circular.pdf`, pageCount: 22, bytes: 3269735 },
      { no: 13, appendix: "XII", title: "Information on courses offered by the University not specified under Section 22 of the UGC Act, 1956 and the UGC (Specification of Degrees) Notification, 2014, with amendments", pages: "135–136", group: "Academic programmes", href: `${dir}/appendix-12-courses-not-specified-under-section-22.pdf`, pageCount: 4, bytes: 160511 },
      { no: 14, appendix: "XIII", title: "Minutes of meetings of the statutory bodies of the University: Governing Body, Board of Management, Finance Committee, Academic Council, Boards of Studies and others", pages: "137–208", group: "Governance & finance", href: `${dir}/appendix-13-minutes-of-statutory-bodies.pdf`, pageCount: 76, bytes: 9630149 },
      { no: 15, appendix: "XIV", title: "Course-wise fee structure for the last two academic years of the University, with G.O.Ms. No. 15 dated 28.03.2026", pages: "209–274", group: "Governance & finance", href: `${dir}/appendix-14-course-wise-fee-structure.pdf`, pageCount: 70, bytes: 8644324 },
      { no: 16, appendix: "XV", title: "Information about teaching faculty with qualifications, designations, experience and research / publications", pages: "275–283", group: "Faculty & staff", href: `${dir}/appendix-15-teaching-faculty.pdf`, pageCount: 10, bytes: 1306040 },
      { no: 17, appendix: "XVI", title: "Copies of the faculty recruitment advertisements", pages: "284–286", group: "Faculty & staff", href: `${dir}/appendix-16-faculty-recruitment-advertisements.pdf`, pageCount: 6, bytes: 413363 },
      { no: 18, appendix: "XVII", title: "Complete details of laboratories and equipment", pages: "287–330", group: "Infrastructure", href: `${dir}/appendix-17-laboratories-and-equipment.pdf`, pageCount: 46, bytes: 7420899 },
      { no: 19, appendix: "XVIII", title: "Subscription documents of DELNET and World E-Books", pages: "331–334", group: "Infrastructure", href: `${dir}/appendix-18-delnet-and-world-e-books.pdf`, pageCount: 8, bytes: 401964 },
      { no: 20, appendix: "XIX", title: "Sports infrastructure", pages: "335–336", group: "Infrastructure", href: `${dir}/appendix-19-sports-infrastructure.pdf`, pageCount: 4, bytes: 180647 },
      { no: 21, appendix: "XX", title: "Sections 27 and 55 of the RPWD Act, 2016", pages: "337–341", group: "Infrastructure", href: `${dir}/appendix-20-rpwd-act-sections-27-and-55.pdf`, pageCount: 10, bytes: 659845 },
      { no: 22, appendix: "XXI", title: "ITRs of the Society for the last three years and of the University for the last year", pages: "342–454", group: "Governance & finance", href: `${dir}/appendix-21-income-tax-returns.pdf`, pageCount: 118, bytes: 13016734 },
      { no: 23, appendix: "XXII", title: "Information about the composition of the statutory bodies of the University", pages: "455–461", group: "Governance & finance", href: `${dir}/appendix-22-composition-of-statutory-bodies.pdf`, pageCount: 14, bytes: 957729 },
      { no: 24, appendix: "XXIII", title: "Information about non-teaching staff of the University", pages: "462–470", group: "Faculty & staff", href: `${dir}/appendix-23-non-teaching-staff.pdf`, pageCount: 10, bytes: 1378842 },
      { no: 25, appendix: "XXIV", title: "Information about the programme(s) permitted to be offered by the Gazette Notification of the State Government", pages: "471–473", group: "Academic programmes", href: `${dir}/appendix-24-programmes-permitted-by-gazette.pdf`, pageCount: 4, bytes: 303950 },
    ],
  },
];

export const LATEST_UGC_PROFORMA = UGC_PROFORMA_SUBMISSIONS[0];

export const UGC_PROFORMA_GROUPS: ProformaGroup[] = [
  "Submission",
  "Establishment",
  "Academic programmes",
  "Faculty & staff",
  "Infrastructure",
  "Governance & finance",
];

export const formatFileSize = (bytes: number) =>
  bytes >= 1024 * 1024 ? `${(bytes / (1024 * 1024)).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;

export const appendixAnchor = (doc: ProformaDocument) =>
  doc.appendix ? `appendix-${doc.appendix.toLowerCase()}` : doc.no === 0 ? "covering-letter" : "proforma";

export const UGC_PROFORMA_FAQS = [
  {
    question: "What is the UGC proforma for State Private Universities?",
    answer:
      "It is the format the University Grants Commission prescribes for State Private Universities to report their legal status, programmes, faculty, infrastructure, governance and finances, so the Commission can ascertain their norms and standards.",
  },
  {
    question: "When did St. Mary's University submit it?",
    answer: `St. Mary's Rehabilitation University submitted the filled-in proforma, its Index of Documents and the appendices, attested by the Registrar, on ${LATEST_UGC_PROFORMA.submittedOn}, in reply to ${LATEST_UGC_PROFORMA.reference}.`,
  },
  {
    question: "Why is it published on the university website?",
    answer:
      "Para 16 of the UGC letter directs that the filled-in proforma and its appendices be placed on the university's website, so students, parents and the public can read what the university reported to the Commission.",
  },
  {
    question: "Which copy is authoritative?",
    answer:
      "The scanned, signed pages are the record. The files carry a text layer produced by character recognition so they can be searched; where that text and the scan differ, the scan is correct. For a certified copy, write to the Registrar.",
  },
];
