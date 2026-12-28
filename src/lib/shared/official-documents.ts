export type DisclosureStatus =
  | "Published"
  | "Under Process"
  | "Awaiting Public Release"
  | "Available on Official Request"
  | "Not Applicable - First Academic Year";

export type OfficialDocument = {
  id: string;
  title: string;
  label: string;
  category: "Establishment" | "UGC" | "Admissions" | "Doctoral" | "Brochure" | "Policy" | "Student Support" | "Quality";
  authority: string;
  status: DisclosureStatus;
  ownerDepartment: string;
  lastReviewed: string;
  nextReviewDue: string;
  href?: string;
  description: string;
  publicNote: string;
};

export const DISCLOSURE_LAST_REVIEWED = "11 June 2026";
export const DISCLOSURE_NEXT_REVIEW_DUE = "30 June 2026";

export const STATUS_DESCRIPTIONS: Record<DisclosureStatus, string> = {
  Published: "Public document or disclosure is available for review.",
  "Under Process": "Maintained through the official university verification and publication workflow.",
  "Awaiting Public Release": "Prepared or being verified for university-approved public release.",
  "Available on Official Request": "Maintained by the university office and confirmed through the official channel where appropriate.",
  "Not Applicable - First Academic Year": "This item will emerge through the first university academic cycle and is tracked for future publication.",
};

export const FIRST_ACADEMIC_YEAR_NOTE =
  "St. Mary's University carries forward St. Mary's educational legacy while operating as St. Mary's University in its first university academic cycle. Items such as university alumni data, placement outcomes, annual reports, audited annual accounts, ranking submissions, and accreditation-cycle outputs are tracked for future publication when they become applicable or are cleared for public release.";

export const APPROVAL_SAFETY_NOTE =
  "St. Mary's University is recognised by the UGC under Section 2(f) of the UGC Act, 1956. Where a professional council approval applies to a programme, it is published on the Approvals & Recognitions page.";

const commonReview = {
  lastReviewed: DISCLOSURE_LAST_REVIEWED,
  nextReviewDue: DISCLOSURE_NEXT_REVIEW_DUE,
};

export const OFFICIAL_DOCUMENTS = {
  smruAct2026: {
    id: "smru-act-2026",
    title: "University Establishment Act",
    label: "Telangana Gazette - University Act No. 10 of 2026",
    category: "Establishment",
    authority: "Government of Telangana",
    status: "Published",
    ownerDepartment: "Registrar Office",
    href: "/assets/SMRU%20Act%2010%20of%202026.pdf",
    description: "Official Telangana Gazette document establishing St. Mary’s Rehabilitation University through Act No. 10 of 2026.",
    publicNote: "This is the primary public establishment document for the university.",
    ...commonReview,
  },
  ugcRecognition2f: {
    id: "ugc-recognition-2f",
    title: "UGC Recognition under Section 2(f)",
    label: "UGC Recognition Letter",
    category: "UGC",
    authority: "University Grants Commission",
    status: "Published",
    ownerDepartment: "Registrar Office",
    href: "/assets/St.%20Marys%20Rehabilitation%20University%20UGC%20recognition%20letter%202(f).pdf",
    description: "Official UGC recognition letter confirming St. Mary’s Rehabilitation University under Section 2(f) of the UGC Act, 1956.",
    publicNote: "This confirms university-level UGC recognition. Programme-level professional approvals are shown separately where applicable.",
    ...commonReview,
  },
  ugcProforma2026: {
    id: "ugc-proforma-2026-27",
    title: "UGC Proforma for State Private Universities 2026-27",
    label: "UGC Proforma 2026-27, with Index of Documents and Appendices I–XXIV",
    category: "UGC",
    authority: "University Grants Commission",
    status: "Published",
    ownerDepartment: "Registrar Office",
    href: "/mandatory-disclosure/ugc-proforma",
    description: "The filled-in proforma for ascertaining the norms and standards of State Private Universities, submitted to the UGC on 17 December 2026 and attested by the Registrar.",
    publicNote: "Published as directed in Para 16 of the UGC letter dated 08.04.2026. Each appendix can be opened on its own.",
    ...commonReview,
  },
  nashaMuktCommittee2026: {
    id: "nasha-mukt-campus-committee-2026",
    title: "Nasha Mukt Campus Committee",
    label: "Office Order: Constitution of the Nasha Mukt Campus Committee (NMCC)",
    category: "Student Support",
    authority: "Registrar",
    status: "Published",
    ownerDepartment: "Registrar Office",
    href: "/nasha-mukt-campus",
    description: "Office order dated 15 December 2026 constituting the drug-free campus committee under the UGC framework: members, duties, tenure and quorum.",
    publicNote: "The page lists the committee and national helplines; the signed order can be viewed or downloaded there.",
    ...commonReview,
  },
  phdWinterNotice2026: {
    id: "phd-admissions-winter-2026-27-notification",
    title: "Ph.D. Admissions for Winter Session 2026-27",
    label: "Ph.D. Admissions Notification, Winter Session 2026-27 (January intake)",
    category: "Doctoral",
    authority: "Registrar",
    status: "Published",
    ownerDepartment: "Research Office",
    href: "/assets/Notification_PhD_Admissions_Winter_Session_2026_27.pdf",
    description: "Notification dated 16 December 2026 inviting full-time and part-time Ph.D. applications for the January session of 2026-27: disciplines, eligibility, documents, selection, fees, duration and dates.",
    publicNote: "Applications 24 December 2026 to 23 January 2027; entrance test 13 February 2027.",
    ...commonReview,
  },
  phdNotice2026: {
    id: "phd-admissions-july-2026-27-notification",
    title: "Ph.D. Admissions for 2026-27 (July session)",
    label: "Ph.D. Admissions Notification, July Session 2026-27",
    category: "Doctoral",
    authority: "Registrar",
    status: "Published",
    ownerDepartment: "Research Office",
    href: "/assets/Notification_PhD_Admissions_July_Session_2026_27.pdf",
    description: "Notification dated 31 March 2026 for the July session of 2026-27. That cycle has closed; the Winter Session 2026-27 notification is current.",
    publicNote: "Kept as a record of the earlier cycle.",
    ...commonReview,
  },
  admissionsBrochure: {
    id: "admissions-brochure",
    title: "Admissions Brochure / Flyer",
    label: "St. Mary's University Admissions Brochure",
    category: "Brochure",
    authority: "Admissions Office",
    status: "Published",
    ownerDepartment: "Admissions Office",
    href: "/SMG-Flyer.pdf",
    description: "Public admissions brochure/flyer for student and parent reference.",
    publicNote: "The website pages remain the primary source for current fee, status, and disclosure updates.",
    ...commonReview,
  },
} as const satisfies Record<string, OfficialDocument>;

export const OFFICIAL_DOCUMENT_LIST = Object.values(OFFICIAL_DOCUMENTS);

export const getDocumentsByCategory = (category: OfficialDocument["category"]) =>
  OFFICIAL_DOCUMENT_LIST.filter((document) => document.category === category);
