// The Ph.D. notification the site markets, copied from the signed notice: "Ph. D Admissions for Winter Session
// 2026-27", issued by order of the Registrar on 16-12-2026 (/assets/Notification_PhD_Admissions_Winter_Session_2026_27.pdf).
// A record: amounts, disciplines and wording are the notice's, never rounded or added to. The dates, the session and
// the open/closed switch live in src/lib/shared/site-constants.ts because every page's status line reads them.

export const PHD_NOTICE = {
  intake: "January session of the academic year 2026-27",
  modes: ["Full-time", "Part-time"],
  /** "Ph. D. Specializations Offered in (not restricted)" */
  disciplines: [
    "Rehabilitation Sciences",
    "Health and Allied Health Sciences",
    "Psychology",
    "Law",
    "Engineering & Emerging Technologies",
    "Management & Computer Applications",
  ],
  disciplinesNote:
    "The specified disciplines of doctoral specialization may be altered, added to, or withdrawn with due approval of the Academic Council.",
  eligibility: {
    qualification: "A Master's degree in a relevant discipline from a recognised university",
    marks: "55% marks or equivalent grade (50% for SC/ST/OBC candidates)",
    entrance: "Candidates must qualify in the University's Ph.D. entrance examination.",
    exemption: "Candidates qualified in UGC-NET (including JRF), GATE or SLET are exempted from writing the entrance examination.",
  },
  documents: [
    "Receipt of the Entrance Exam Application Fee, Rs. 2,000",
    "Academic degree certificates (SSC and PG marks memo)",
    "Proof of UGC-NET, GATE or SLET, if any",
    "Certificate issued by a competent authority, to claim the 5% exemption in PG marks / grade",
  ],
  selection: [
    { title: "Entrance Examination", desc: "A comprehensive examination in Research Methodology and Subject Knowledge." },
    { title: "Interview", desc: "Shortlisted candidates are called for an interview on their research proposal and academic background." },
    { title: "Final Selection", desc: "Admission on academic credentials, research proposal, entrance examination performance and personal interview." },
  ],
  researchAllowance:
    "Candidates who have qualified for the Junior Research Fellowship (JRF) through UGC-NET / CSIR-UGC and are registered as full-time Ph.D. scholars are eligible for a research allowance, strictly in accordance with the applicable UGC guidelines and the ordinances, rules and regulations of the University, as amended from time to time.",
  duration: [
    "The minimum duration of the Ph.D. programme across all disciplines is three (3) years, inclusive of coursework, from the date of registration, for full-time and part-time candidates alike.",
    "In Physiotherapy and Occupational Therapy, the minimum duration is three (3) years for full-time candidates and four (4) years for part-time candidates, inclusive of coursework, from the date of registration.",
  ],
  fees: {
    applicationFee: "Rs. 2,000",
    components: [
      { label: "Entrance Exam Application Fee", amount: "Rs. 2,000", when: "With the application" },
      { label: "Admission Fee", amount: "Rs. 10,000", when: "One time" },
      { label: "Registration Fee", amount: "Rs. 10,000", when: "One time" },
      { label: "Coursework Fee", amount: "Rs. 10,000", when: "One time" },
      { label: "Thesis Fee", amount: "Rs. 30,000", when: "At thesis submission" },
    ],
    tuitionPerAnnum: [
      { discipline: "Rehabilitation, Psychology, Health and Allied Health Sciences", amount: "Rs. 1,25,000" },
      { discipline: "Engineering & Emerging Technologies", amount: "Rs. 1,00,000" },
      { discipline: "Management & Computer Applications", amount: "Rs. 1,00,000" },
      { discipline: "Law", amount: "Rs. 1,00,000" },
    ],
    note: "The prescribed fees for doctoral specializations are subject to revision, addition, or withdrawal, subject to the prior approval of the Academic Council and in accordance with statutory regulations.",
  },
  enquiries: {
    // The owner changed the enquiry number on 25 December 2026; the signed notice (PDF) still carries the earlier one.
    phone: "9010455591",
    phoneHref: "tel:+919010455591",
    hours: "Working days, 10 AM to 4 PM",
    email: "directorresearch@smru.edu.in",
  },
} as const;

// The earlier notice of the same academic year: "Ph. D. Admissions for 2026-27", July session, by order of the Registrar
// on 31-03-2026 (/assets/Notification_PhD_Admissions_July_Session_2026_27.pdf). Its cycle has closed; the page keeps it
// as a record under "Earlier Notices", in place of the revised schedule and addendum it superseded.
export const PHD_JULY_NOTICE = {
  title: "July Session 2026–27",
  href: "/assets/Notification_PhD_Admissions_July_Session_2026_27.pdf",
  dated: "31 March 2026",
  applicationsEnd: "10 April 2026",
  entranceTest: "26 April 2026",
} as const;

// The Ph.D. programmes on offer, copied from the "Ph D Programme options" of the university's Ph.D. admission form
// (supplied by the owner, 25 December 2026). The form lists Law twice; it is one programme here. The form does not group
// them: the schools are the site's own. The admission form in ONE Desk offers the same options, so change both together.
export const PHD_PROGRAMMES = [
  {
    school: "School of Engineering & Emerging Technologies",
    programmes: [
      "Computer Science and Engineering (CSE)",
      "CSE (AIML)",
      "Computer Science",
      "Mechanical Engineering",
      "Physics",
      "English",
    ],
  },
  { school: "School of Management & Computer Applications", programmes: ["Business Administration"] },
  { school: "School of Law", programmes: ["Law"] },
  { school: "School of Health & Allied Health Sciences", programmes: ["Physiotherapy", "Occupational Therapy"] },
  {
    school: "School of Rehabilitation Sciences",
    programmes: ["Speech & Hearing Sciences", "Audiology", "Special Education", "Inclusive Education"],
  },
  {
    school: "School of Psychology",
    programmes: ["Psychology", "Applied Psychology", "Clinical Psychology", "Rehabilitation Psychology"],
  },
] as const;

export const PHD_PROGRAMME_COUNT = PHD_PROGRAMMES.reduce((total, group) => total + group.programmes.length, 0);
