// What a Ph.D. course page says about admission. The Ph.D. has its own notification, entrance examination, fees and
// form, so its pages must not carry the UG/PG wording (counselling, the admissions portal, "no entrance exam").
// Every fact is from src/data/phd-notice.ts and the dates in site-constants.ts; nothing here is written by hand twice.
import { PHD_NOTICE } from "@/data/phd-notice";
import {
  PHD_ADMISSIONS_STATUS_MESSAGE,
  PHD_APPLICATIONS_OPEN,
  PHD_APPLY_URL,
  PHD_ENTRANCE_NOTE,
  PHD_SESSION_LABEL,
} from "@/lib/shared/site-constants";

type Programme = { slug?: string; name?: string; level?: string } | null | undefined;

/** Course page → its name on the admission form (PHD_PROGRAMMES). A Ph.D. page that is not here is not on the form. */
const FORM_NAMES: Record<string, string> = {
  "phd-cse": "Computer Science and Engineering (CSE)",
  "phd-physics": "Physics",
  "phd-english": "English",
  "phd-business-administration": "Business Administration",
  "phd-law": "Law",
  "phd-physiotherapy": "Physiotherapy",
  "phd-occupational-therapy": "Occupational Therapy",
  "phd-speech-hearing": "Speech & Hearing Sciences",
  "phd-audiology": "Audiology",
  "phd-special-education": "Special Education",
  "phd-inclusive-education": "Inclusive Education",
  "phd-psychology": "Psychology",
  "phd-applied-psychology": "Applied Psychology",
  "phd-clinical-psychology": "Clinical Psychology",
  "phd-rehabilitation-psychology": "Rehabilitation Psychology",
};

export const isPhdProgramme = (program: Programme) => /ph\.?\s*d/i.test(`${program?.name || ""} ${program?.level || ""}`);

export const hasPhdProgramme = (programs: Programme[] = []) => programs.some(isPhdProgramme);

export const phdListedProgramme = (program: Programme): string | undefined => FORM_NAMES[program?.slug || ""];

/** The form for a programme on it; the list of programmes for one that is not. */
export const phdApplyHref = (program: Programme) => (phdListedProgramme(program) ? PHD_APPLY_URL : "/phd-admissions/#programmes");

export const PHD_ELIGIBILITY = `${PHD_NOTICE.eligibility.qualification}, with ${PHD_NOTICE.eligibility.marks}`;

export const PHD_ENTRANCE_ANSWER = `${PHD_NOTICE.eligibility.entrance} ${PHD_NOTICE.eligibility.exemption} ${PHD_ENTRANCE_NOTE}`;

// Physiotherapy and Occupational Therapy have their own minimum in the notification.
const isTherapy = (program: Programme) => /physiotherapy|occupational therapy/i.test(program?.name || "");

export const phdDuration = (program: Programme) =>
  isTherapy(program)
    ? "Minimum 3 years full-time, 4 years part-time (coursework included)"
    : "Minimum 3 years, full-time or part-time (coursework included)";

export const phdAdmissionRoute = (program: Programme) => {
  if (!phdListedProgramme(program)) return `The programmes open in the ${PHD_SESSION_LABEL} are listed on the Ph.D. Admissions page.`;
  const how = PHD_APPLICATIONS_OPEN ? "Apply with the form on the Ph.D. Admissions page. " : "";
  return `${how}Selection is by entrance examination, interview and final selection. ${PHD_ADMISSIONS_STATUS_MESSAGE}`;
};

export const PHD_STUDY = "Coursework comes first, followed by doctoral research and a thesis. The minimum duration includes the coursework.";

export const PHD_EXPERIENCE =
  "Your research proposal shapes your work from the start: shortlisted candidates are interviewed on it and on their academic background.";

const enquiries = `Ph.D. enquiries: ${PHD_NOTICE.enquiries.phone} or ${PHD_NOTICE.enquiries.email}.`;

export const phdFeeAnswer = (tuition?: string) => {
  const { components } = PHD_NOTICE.fees;
  const other = components.map((fee) => `${fee.label} ${fee.amount} (${fee.when.toLowerCase()})`).join("; ");
  const annual = tuition ? `Tuition is ${tuition} a year.` : "Tuition is notified by discipline in the fee table on the Ph.D. Admissions page.";
  return `${annual} The other fees are: ${other}. Fees may be revised with the approval of the Academic Council. ${enquiries}`;
};

export const phdDirectAnswer = (name: string, schoolName: string | undefined, program: Programme) =>
  [
    `${name} is a doctoral programme in the ${schoolName || "University"} at St. Mary's University (SMRU), Hyderabad, a UGC-recognised private university.`,
    `Duration: ${phdDuration(program).replace(/^M/, "m")}.`,
    `Eligibility: ${PHD_ELIGIBILITY}.`,
    PHD_NOTICE.eligibility.entrance,
    PHD_NOTICE.eligibility.exemption,
  ].join(" ");

const RECOGNITION =
  "St. Mary's University is recognised by the UGC under Section 2(f) of the UGC Act, 1956. Where a professional council approval applies to this programme, it is published on the Approvals & Recognitions page.";

export const phdQuickAnswers = (name: string, schoolName: string | undefined, program: Programme, tuition?: string) => [
  { question: `What is ${name}?`, answer: phdDirectAnswer(name, schoolName, program) },
  { question: "How do I apply for this program?", answer: phdAdmissionRoute(program) },
  { question: "How are candidates selected?", answer: PHD_NOTICE.selection.map((step) => `${step.title}: ${step.desc}`).join(" ") },
  { question: "What are the fees for this program?", answer: phdFeeAnswer(tuition) },
  { question: "Is there a research allowance?", answer: PHD_NOTICE.researchAllowance },
  { question: "What does the programme involve?", answer: PHD_STUDY },
];

export const phdFaqs = (name: string, program: Programme, tuition?: string) => [
  { question: `Who is eligible for ${name}?`, answer: `${PHD_ELIGIBILITY}.` },
  { question: `Is there an entrance exam for ${name}?`, answer: PHD_ENTRANCE_ANSWER },
  { question: `How long is ${name}?`, answer: `${phdDuration(program)}, from the date of registration.` },
  { question: `Can I do ${name} part-time?`, answer: "Yes. The University notifies its Ph.D. programmes in full-time and part-time modes." },
  { question: `What does ${name} cost?`, answer: phdFeeAnswer(tuition) },
  { question: `Is ${name} at St. Mary's University recognised?`, answer: RECOGNITION },
];
