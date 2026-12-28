// The Nasha Mukt Campus Committee (NMCC), as constituted by the Registrar's office order. A record: names, categories
// and roles are copied from the signed order; the duties are shortened from its section 3. When the committee changes,
// replace the order's file and these details together. File: public/assets/governance/.

export type CommitteeMember = { no: number; name: string; position: string; category: string; role: string };

export const NMCC_ORDER = {
  title: "Constitution of Nasha Mukt Campus Committee (NMCC)",
  reference: "SMRU/REG/OO/2026-27",
  date: "15 December 2026",
  issuedBy: "Registrar, with the approval of the Vice-Chancellor",
  href: "/assets/governance/nasha-mukt-campus-committee-office-order-2026-12-15.pdf",
  pages: 4,
  bytes: 339032,
};

export const NMCC_MEMBERS: CommitteeMember[] = [
  { no: 1, name: "Prof. Dr. B. Sudheer Premkumar", position: "Vice-Chancellor", category: "Vice-Chancellor", role: "Patron" },
  { no: 2, name: "Dr. M. Satyanarayana", position: "Registrar", category: "Chairperson, nominated by the Patron", role: "Chairperson" },
  { no: 3, name: "Dr. V.L.N. Rao", position: "Professor", category: "Senior Faculty, nominated by the Patron", role: "Nodal Officer" },
  { no: 4, name: "Dr. S. Goverdhan Rao", position: "Associate Professor", category: "Dean of Student Welfare / Student Affairs", role: "Member" },
  { no: 5, name: "Kishor", position: "Assistant Professor", category: "Faculty Representative", role: "Member" },
  { no: 6, name: "Dr. Subba Raju", position: "Associate Professor", category: "Faculty Representative", role: "Member" },
  { no: 7, name: "A. Srinu Babu", position: "", category: "Hostel Warden", role: "Member" },
  { no: 8, name: "T. Raghu Babu", position: "", category: "Non-Teaching Staff Representative (Administrative Wing)", role: "Member" },
  { no: 9, name: "S. Venugopal", position: "UG, Law", category: "Student Representative, Undergraduate", role: "Member" },
  { no: 10, name: "Srinivas", position: "PG, Law", category: "Student Representative, Postgraduate", role: "Member" },
  { no: 11, name: "Sk. Mansoor Ali", position: "Law", category: "Student Representative, Doctoral (Ph.D.)", role: "Member" },
  { no: 12, name: "J. Jagan", position: "S.I.", category: "Local Police Representative", role: "External Member" },
  { no: 13, name: "D. Jangaiah", position: "", category: "Local Self-Government Representative, Deshmukhi Gram Panchayat", role: "External Member" },
  { no: 14, name: "P.V. Viilan", position: "", category: "Clinical Psychologist, Department of Psychology", role: "Member" },
  { no: 15, name: "Dr. Dinesh", position: "", category: "University Medical Officer, Health Centre", role: "Member" },
];

/** National helplines named in the order (section 3, S5). */
export const NMCC_HELPLINES = [
  { name: "National Drug De-Addiction Helpline", number: "14446", tel: "14446" },
  { name: "Tele-MANAS, mental health support", number: "14416", tel: "14416" },
  { name: "National Narcotics Helpline", number: "1933", tel: "1933" },
  { name: "National Tobacco Quitline", number: "1800-11-2356", tel: "1800112356" },
];

export const NMCC_DUTIES = [
  { title: "Systems, Governance & Policy", clause: "8.1", text: "Bring 'No Drug Use' and zero-tolerance clauses into the Code of Conduct for students, faculty and staff, and prepare a yearly action plan and activity calendar." },
  { title: "Safety, Surveillance & Anonymous Reporting", clause: "8.2", text: "Enforce a drug-free zone of 500 metres around the campus with the Police and Excise authorities, carry out safety audits and run a confidential reporting mechanism." },
  { title: "Sensitisation & Capacity Building", clause: "8.3", text: "Train at least 15% of staff every year, train at least 10% of incoming students as peer leaders, and set up a student-led Nasha Mukt Campus Club." },
  { title: "Student Awareness & Engagement", clause: "8.4", text: "Include prevention sessions in student induction, hold at least two activities every semester and observe the International Day Against Drug Abuse on 26 June." },
  { title: "Support, Rehabilitation & Referral", clause: "8.5", text: "Take a non-blaming, confidential approach, give access to campus counselling and refer students and staff to accredited de-addiction and rehabilitation centres." },
];

export const NMCC_TENURE = [
  { label: "Tenure", value: "Two academic years; one academic year for student representatives" },
  { label: "Meetings", value: "At least once every semester, and at once after an urgent incident" },
  { label: "Quorum", value: "One-half of the total members" },
];
