// Per-programme fee plumbing.
//
// SMRU has not published a public per-programme fee table, and fees must never be
// guessed (a wrong fee on a university site is a regulatory problem). This module is
// the single place real figures land once the Registrar supplies them: fill an entry
// keyed by the canonical programme path and the facts table + Course `offers` schema
// pick it up automatically. Until then every lookup returns `undefined`, the page shows
// the "published at counselling" line, and the gap is logged in docs/seo/needs-input.md.

import { PHD_NOTIFICATION_DATE, PHD_SESSION_LABEL } from "@/lib/shared/site-constants";

export type ProgrammeFee = {
  /** Annual tuition in INR (numeric rupees, no separators), when officially published. */
  annualINR?: number;
  /** Total programme tuition in INR, when officially published. */
  totalINR?: number;
  /** Indicative annual tuition in USD for international applicants, when published. */
  annualUSD?: number;
  /** Source note (document / counselling reference) for auditability. */
  source?: string;
  /** Where this programme is applied for, when it is not the admissions portal. */
  applyUrl?: string;
};

// Key: canonical programme path "/schools/{school}/{dept}/{programme}".
// Example (commented — do NOT uncomment without an official figure):
// "/schools/health-allied-health-sciences/physiotherapy/bpt": { annualINR: 0, source: "@@NEEDS_UNIVERSITY_INPUT@@" },
//
// Ph.D.: "Tuition fee per annum" by discipline in the Registrar's Ph.D. notification (PHD_NOTICE.fees).
// It names no discipline for Physics, English, Mathematics or Chemistry, so those have no entry.
const phdTuition = (annualINR: number): ProgrammeFee => ({
  annualINR,
  source: `Ph.D. notification of ${PHD_NOTIFICATION_DATE}, ${PHD_SESSION_LABEL}`,
  applyUrl: "https://smru.edu.in/phd-admissions/",
});

export const PROGRAMME_FEES: Record<string, ProgrammeFee> = {
  "/schools/rehabilitation-sciences/audiology-speech-sciences/phd-audiology": phdTuition(125000),
  "/schools/rehabilitation-sciences/audiology-speech-sciences/phd-speech-hearing": phdTuition(125000),
  "/schools/rehabilitation-sciences/inclusive-education/phd-special-education": phdTuition(125000),
  "/schools/rehabilitation-sciences/inclusive-education/phd-inclusive-education": phdTuition(125000),
  "/schools/health-allied-health-sciences/physiotherapy/phd-physiotherapy": phdTuition(125000),
  "/schools/health-allied-health-sciences/occupational-therapy/phd-occupational-therapy": phdTuition(125000),
  "/schools/psychology/applied-psychology-behavioural-health/phd-psychology": phdTuition(125000),
  "/schools/psychology/applied-psychology-behavioural-health/phd-applied-psychology": phdTuition(125000),
  "/schools/psychology/clinical-psychology/phd-clinical-psychology": phdTuition(125000),
  "/schools/psychology/rehabilitation-psychology/phd-rehabilitation-psychology": phdTuition(125000),
  "/schools/engineering-emerging-technologies/computer-science-engineering/phd-cse": phdTuition(100000),
  "/schools/engineering-emerging-technologies/business-administration-computer-applications/phd-business-administration": phdTuition(100000),
  "/schools/law/legal-studies/phd-law": phdTuition(100000),
};

export const getProgrammeFee = (pathname: string): ProgrammeFee | undefined => {
  const fee = PROGRAMME_FEES[pathname.replace(/\/$/, "")];
  if (!fee) return undefined;
  // A placeholder marker never counts as a real fee.
  if (fee.source === "@@NEEDS_UNIVERSITY_INPUT@@" || (!fee.annualINR && !fee.totalINR)) return undefined;
  return fee;
};

export const formatINR = (value: number) => `₹${value.toLocaleString("en-IN")}`;
