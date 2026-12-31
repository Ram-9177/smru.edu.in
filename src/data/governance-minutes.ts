// Minutes of the Governing Body of St. Mary's Rehabilitation University, as signed by the Chairperson (Chancellor) and
// the Member Secretary (Registrar). A record: item numbers, titles and resolutions are copied from the signed minutes,
// never summarised or reworded. Files: public/assets/governance/ (scan + machine-read text layer; the scan is authoritative).
// Add the next meeting at the end; the About page shows the newest first.

export type MinutesItem = { no: string; title: string; resolution: string };

export type GoverningBodyMeeting = {
  number: number;
  title: string;
  date: string;
  dateIso: string;
  day: string;
  time: string;
  /** Left out when the signed minutes do not state one. */
  venue?: string;
  href: string;
  pages: number;
  bytes: number;
  items: MinutesItem[];
};

const dir = "/assets/governance";
const opening = "Resolved to record the Chairperson's opening remarks and proceed with the agenda.";
const closing = (number: string, time: string) =>
  `There being no other business, the ${number} Governing Body Meeting concluded at ${time} with a Vote of Thanks by the Member Secretary to the Chairperson and all members.`;
const standingOrders =
  "Resolved to note and approve the ongoing enforcement of Student Standing Orders across hostels, academic blocks, anti-ragging/POSH cells, and the library.";
const feeValidation = "Validation of Fee Fixation, NEP 2020 Freeships/Scholarships, Assistantships, Gold Medals & Convocation/Academic Document Rules (Ordinances 6, 7, 8 & 9)";
const disciplineReview = "Review of Student Discipline, Anti-Ragging, POSH, Hostel & Library Compliance (Ordinances 4(h) & 12.1–12.8)";
const postGo15 = "Post-G.O.Ms.No.15 Statutory Compliance, UGC Nomenclature Intimation, Service Rules & Collaborative MoUs (Ordinances 4 Note, 13, 15 & 16)";
const postGo15Resolution =
  "Resolved to note the post-G.O.Ms.No.15 compliance status and authorized the Vice-Chancellor and Registrar to pursue UGC nomenclature intimation and finalize pending service rules and MoUs.";

export const GOVERNING_BODY_MEETINGS: GoverningBodyMeeting[] = [
  {
    number: 1,
    title: "1st Governing Body Meeting",
    date: "17 August 2025",
    dateIso: "2025-08-17",
    day: "Sunday",
    time: "10:30 AM to 12:30 PM",
    venue: "Board Room",
    href: `${dir}/governing-body-meeting-01-minutes-2025-08-17.pdf`,
    pages: 3,
    bytes: 243080,
    items: [
      { no: "GB-1.1", title: "Welcome Address & Opening Remarks", resolution: "Resolved to record the Chairperson's opening remarks and proceed with the agenda of the 1st Governing Body Meeting." },
      { no: "GB-1.2", title: "Statutory Governance Framework, Governing Body & Board of Management Roles and Academic Council Alignment", resolution: "Resolved to adopt the statutory governance alignment among the Governing Body, Board of Management, and Academic Council under Telangana Act No. 11 of 2018, Telangana Ordinance No. 2 of 2025, and the First Ordinances." },
      { no: "GB-1.3", title: "Endorsement of University Schools, Departments & Academic Council / Board of Studies Architecture (Ordinance 14)", resolution: "Resolved to endorse the nine Schools under Ordinance 14(b) and the accompanying Department, Dean/HOD, BoS, and Academic Council governance structure." },
      { no: "GB-1.4", title: "Approval of 2025–26 Biannual Admission Framework, Programme Structure & Medium/Credit/Examination Governance (Ordinances 3, 4, 5, 10 & 11)", resolution: "Resolved to approve the 2025–26 biannual admission and programme framework under Ordinances 3 and 4, English medium under Ordinance 5, NCrF/MEES/ABC norms under Ordinance 11, and examination governance under Ordinance 10." },
      { no: "GB-1.5", title: "Approval of Fee/Scholarship Policy, Student Standing Orders & Service/Collaboration Framework (Ordinances 6–9, 12–16)", resolution: "Resolved to approve the policy framework across Ordinances 6–9, 12–16, subject to statutory committee and Board of Management/Academic Council processes." },
      { no: "GB-1.6", title: "Authorisation for Statutory Submissions, Ordinance Filings & Referral to Board of Management / Academic Council", resolution: "Resolved to authorize the Vice-Chancellor and Registrar on statutory filings and referral of matters to the Board of Management and Academic Council." },
      { no: "GB-1.7", title: "Any Other Item", resolution: closing("1st", "12:30 PM") },
    ],
  },
  {
    number: 2,
    title: "2nd Governing Body Meeting",
    date: "1 December 2025",
    dateIso: "2025-12-01",
    day: "Monday",
    time: "10:30 AM to 12:40 PM",
    venue: "Board Room",
    href: `${dir}/governing-body-meeting-02-minutes-2025-12-01.pdf`,
    pages: 2,
    bytes: 185852,
    items: [
      { no: "GB-2.1", title: "Welcome Address & Opening Remarks", resolution: opening },
      { no: "GB-2.2", title: "Confirmation of Minutes of the 1st Governing Body Meeting (Held on 17-08-2025) & Action Taken Report (ATR)", resolution: "Resolved that the minutes of the 1st Governing Body Meeting (17-08-2025) be confirmed and the Action Taken Report be noted and approved." },
      { no: "GB-2.3", title: "Review of Academic Council & Board of Studies (BoS) Curriculum/Course Recommendations and Biannual Admission Readiness (Ordinances 3, 4, 5, 10, 11 & 14)", resolution: "Resolved to approve the academic, BoS/Academic Council, biannual admission, and examination operational reviews under Ordinances 3, 4, 5, 10, 11, and 14." },
      { no: "GB-2.4", title: "Validation of Fee Structure Recommendations, NEP 2020 Freeships/Scholarships & Financial/Assistantship Governance (Ordinances 6, 7, 8 & 9)", resolution: "Resolved to validate the fee and financial aid/scholarship framework under Ordinances 6, 7, 8, and 9, subject to transparent notification and statutory norms." },
      { no: "GB-2.5", title: "Review of Student Discipline, Hostel/Campus Standing Orders, Anti-Ragging, POSH & Library Compliance (Ordinances 4(h) & 12.1–12.8)", resolution: "Resolved to note and approve the ongoing enforcement of Student Standing Orders across hostels, campus blocks, anti-ragging/POSH mechanisms, and the library." },
      { no: "GB-2.6", title: "Update on Statutory Submissions, Ordinance Filings, Service Rules & Collaborative MoUs (Ordinances 13, 15 & 16)", resolution: "Resolved to note the statutory and collaborative progress report and authorized the Vice-Chancellor and Registrar to pursue pending filings and MoUs." },
      { no: "GB-2.7", title: "Any Other Item", resolution: closing("2nd", "12:40 PM") },
    ],
  },
  {
    number: 3,
    title: "3rd Governing Body Meeting",
    date: "16 March 2026",
    dateIso: "2026-03-16",
    day: "Monday",
    time: "10:30 AM to 12:45 PM",
    venue: "Board Room",
    href: `${dir}/governing-body-meeting-03-minutes-2026-03-16.pdf`,
    pages: 2,
    bytes: 185115,
    items: [
      { no: "GB-3.1", title: "Welcome Address & Opening Remarks", resolution: "Resolved to record the Chairperson's opening remarks and take up the agenda items." },
      { no: "GB-3.2", title: "Confirmation of Minutes of the 2nd Governing Body Meeting (Held on 01-12-2025) & Action Taken Report (ATR)", resolution: "Resolved that the minutes of the 2nd Governing Body Meeting (01-12-2025) be confirmed and the Action Taken Report be noted and approved." },
      { no: "GB-3.3", title: "Review of Academic Council & BoS Proposals, Biannual Admissions & Examination/Result Cycles (Ordinances 3, 4, 5, 10, 11 & 14)", resolution: "Resolved to approve the academic, Academic Council/BoS, biannual admission, and examination operational reviews under Ordinances 3, 4, 5, 10, 11, and 14." },
      { no: "GB-3.4", title: feeValidation, resolution: "Resolved to validate the fee and scholarship/financial aid framework under Ordinances 6, 7, 8, and 9." },
      { no: "GB-3.5", title: disciplineReview, resolution: "Resolved to note and approve the ongoing implementation of Student Standing Orders across hostels, academic blocks, anti-ragging/POSH cells, and the library." },
      { no: "GB-3.6", title: "Statutory Alignment with Amendment Act, 2026 (Act No. 10 of 2026), First Ordinances Notification, Service Rules & MoUs (Ordinances 13, 15 & 16)", resolution: "Resolved to note the statutory alignment and authorized the Vice-Chancellor and Registrar to complete pending filings, service rules, and MoUs." },
      { no: "GB-3.7", title: "Any Other Item", resolution: closing("3rd", "12:45 PM") },
    ],
  },
  {
    number: 4,
    title: "4th Governing Body Meeting",
    date: "30 June 2026",
    dateIso: "2026-06-30",
    day: "Tuesday",
    time: "10:30 AM to 12:50 PM",
    venue: "Board Room",
    href: `${dir}/governing-body-meeting-04-minutes-2026-06-30.pdf`,
    pages: 2,
    bytes: 188791,
    items: [
      { no: "GB-4.1", title: "Welcome Address & Opening Remarks", resolution: opening },
      { no: "GB-4.2", title: "Confirmation of Minutes of the 3rd Governing Body Meeting (Held on 16-03-2026) & Action Taken Report (ATR)", resolution: "Resolved that the minutes of the 3rd Governing Body Meeting (16-03-2026) be confirmed and the Action Taken Report be noted and approved." },
      { no: "GB-4.3", title: "Review of Academic Council & BoS Curriculum/Programme Approvals, July/August 2026 Admission Readiness & Examination Cycles (Ordinances 3, 4, 5, 10, 11 & 14)", resolution: "Resolved to approve the academic, Academic Council/BoS, July/August 2026 admission readiness, and examination operational reviews under Ordinances 3, 4, 5, 10, 11, and 14." },
      { no: "GB-4.4", title: feeValidation, resolution: "Resolved to validate the fee and financial aid/scholarship/award framework under Ordinances 6, 7, 8, and 9." },
      { no: "GB-4.5", title: disciplineReview, resolution: standingOrders },
      { no: "GB-4.6", title: postGo15, resolution: postGo15Resolution },
      { no: "GB-4.7", title: "Any Other Item", resolution: closing("4th", "12:50 PM") },
    ],
  },
  {
    number: 5,
    title: "5th Governing Body Meeting",
    date: "30 September 2026",
    dateIso: "2026-09-30",
    day: "Wednesday",
    time: "10:30 AM to 12:55 PM",
    venue: "Board Room",
    href: `${dir}/governing-body-meeting-05-minutes-2026-09-30.pdf`,
    pages: 2,
    bytes: 190924,
    items: [
      { no: "GB-5.1", title: "Welcome Address & Opening Remarks", resolution: opening },
      { no: "GB-5.2", title: "Confirmation of Minutes of the 4th Governing Body Meeting (Held on 30-06-2026) & Cumulative Action Taken Report (ATR)", resolution: "Resolved that the minutes of the 4th Governing Body Meeting (30-06-2026) be confirmed and the cumulative Action Taken Report be noted and approved." },
      { no: "GB-5.3", title: "Review of Academic Council & BoS Curriculum/Programme Approvals, July/August 2026 Admissions, January/February 2027 Cycle Planning & Examination/Result Cycles (Ordinances 3, 4, 5, 10, 11 & 14)", resolution: "Resolved to approve the academic, Academic Council/BoS, admission cycle, and examination operational reviews under Ordinances 3, 4, 5, 10, 11, and 14." },
      { no: "GB-5.4", title: feeValidation, resolution: "Resolved to validate the fee and financial aid/scholarship/award framework under Ordinances 6, 7, 8, and 9." },
      { no: "GB-5.5", title: disciplineReview, resolution: standingOrders },
      { no: "GB-5.6", title: postGo15, resolution: postGo15Resolution },
      { no: "GB-5.7", title: "Any Other Item", resolution: closing("5th", "12:55 PM") },
    ],
  },
  {
    number: 6,
    title: "6th Governing Body Meeting",
    date: "24 December 2026",
    dateIso: "2026-12-24",
    day: "Thursday",
    time: "11:00 AM",
    href: `${dir}/governing-body-meeting-06-minutes-2026-12-24.pdf`,
    pages: 5,
    bytes: 590364,
    items: [
      { no: "GB-6.1", title: "Welcome Address, Quorum & Confirmation of 5th Governing Body Minutes", resolution: "Resolved that the Minutes of the 5th Governing Body Meeting held on 30-09-2026 be and are hereby confirmed." },
      { no: "GB-6.2", title: "Action Taken Report (ATR) on the 5th Governing Body Meeting", resolution: "Resolved that the point-wise Action Taken Report on the 5th Governing Body Meeting (30-09-2026) be reviewed, approved, and taken on record." },
      { no: "GB-6.3", title: "Review & Ratification of Minutes of the 10th Board of Management (BoM) Meeting (14-12-2026)", resolution: "Resolved that the minutes, Action Taken Report, and resolutions of the 10th Board of Management Meeting (14-12-2026) be and are hereby ratified." },
      { no: "GB-6.4", title: "3rd Finance Committee Resolutions (10-09-2026) — Closure, Budget & Fee Validation", resolution: "Resolved that the recommendations of the 3rd Finance Committee Meeting (10-09-2026) regarding AY 2025–26 closure, AY 2026–27 Annual Budget, and fee structure/freeship norms be and are hereby approved." },
      { no: "GB-6.5", title: "Budgetary Outlays for Computing / AI / ML Labs & Academic Programmes", resolution: "Resolved that the capital and operational budget outlays for computing/AI/ML laboratories and academic programmes across the specified Schools be and are hereby approved." },
      { no: "GB-6.6", title: "Ratification of Appointment of Vice-Chancellor", resolution: "Resolved that the appointment of Prof. Dr. B. Sudheer Premkumar as Vice-Chancellor w.e.f. 01-12-2026 be and is hereby ratified, and appreciation for outgoing Vice-Chancellor Lt. Gen. (Dr.) Pradeep C. Nair, PVSM, AVSM, YSM (Retd.) be placed on record." },
      { no: "GB-6.7", title: "Staffing, Employee Service Rules & Supernumerary Norms", resolution: "Resolved that the teaching and non-teaching staffing status be noted, and the Employee Service Rules and supernumerary post norms (up to 5% cap) be and are hereby approved/affirmed." },
      { no: "GB-6.8", title: "Statutory Audit, Tax Compliance, Internal Controls & UGC Section 22(3) Intimation", resolution: "Resolved that the status report on statutory/internal audit, tax compliances, internal controls, and UGC Section 22(3) degree nomenclature intimations be noted and taken on record." },
      { no: "GB-6.9", title: "Institutional MoUs, Academic/Clinical Collaborations & Statutory Council Alignment", resolution: "Resolved that the institutional MoUs endorsed by the 10th BoM (14-12-2026) and alignment measures with UGC Regulation 3.7 and statutory councils be and are hereby ratified." },
      { no: "GB-6.10", title: "Ratification of Commencement of AY 2026–27 Programmes, Admission Status & Emergency Statutory Meetings", resolution: "1. Approval & Ratification of Courses and Intake: Approved all academic programmes (approved by the Hon'ble Chairperson) and ratified their commencement during AY 2026–27 with the approved intake.\n2. Noting of Admission Statistics: Noted and took on record the AY 2026–27 admission statistics (subject to reconciliation of UG/PG subtotal figures and 105 Ph.D. admissions).\n3. Appreciation of the Chairperson: Placed on record sincere appreciation for the Hon'ble Chairperson's dedicated efforts in commencing a substantial number of programmes within a short timeframe during AY 2026–27.\n4. Emergency Statutory Authority Meetings & ATR: Directed the Vice-Chancellor and Registrar to convene emergency meetings within 10 working days of (a) respective Boards of Studies (BoS) for pending curricula/syllabi/regulations (including B.S. & M.S. Psychology), (b) Academic Council for scrutiny/endorsement, and (c) Board of Management (BoM) for ratification, with a complete ATR to the 7th Governing Body.\n5. Commencement of G.O.-Approved Courses: Resolved to make concerted efforts to obtain requisite regulatory approvals (UGC, RCI, NCAHP, INC, AICTE, BCI, NCTE, etc.) for remaining G.O.-approved courses and place launch progress as a standing Governing Body agenda item." },
      { no: "GB-6.11", title: "Ratification of University Committees & Cells", resolution: "Resolved that University Office Order No. SMRU/REG/OO/2026-27/02 (dated 08-12-2026) constituting 15 Committees/Cells (COM-01 to COM-15) for AY 2026–27 be and is hereby ratified." },
      { no: "GB-6.12", title: "Quality Assurance (IQAC), Research (IIC/NISP) & Collaborative MoUs (Ordinance 15)", resolution: "Resolved that the IQAC/research status be noted and the collaborative MoUs approved by the 10th BoM under Ordinance 15 (BoM 10.4) be and are hereby ratified." },
      { no: "GB-6.13", title: "Admissions, ABC/NCrF Credit Transfer, Examinations & Student Standing Orders", resolution: "Resolved that the updates on enrolment reconciliation, Jan/Feb 2027 admission readiness, ABC/NCrF credit transfer, 15-day CoE result cycles, scholarships/welfare, and Student Standing Orders be approved and taken on record." },
      { no: "GB-6.14", title: "Ratification of Student Clubs & Chapters", resolution: "Resolved that University Office Order No. SMRU/REG/OO/2026-27/03 (dated 08-12-2026) constituting 10 Student Clubs & Chapters (CLB-01 to CLB-10) for AY 2026–27 be and is hereby ratified." },
      { no: "GB-6.15", title: "Any Other Item with the Permission of the Chair & Date of Next Meeting", resolution: "Resolved that the date for the 7th Meeting of the Governing Body be fixed with the approval of the Hon'ble Chancellor & Chairperson." },
    ],
  },
];
