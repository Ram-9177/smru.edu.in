export const SITE_CONTACT = {
  whatsappNumberIntl: "919493321969",
  primaryPhone: "7331119432",
  lawPhone: "08065459645",
  secondaryPhone: "9010455591/90",
  corporateOfficePhone: "+91 87124 79133",
  email: "Reach@smru.edu.in",
  viceChancellorEmail: "Vice_chancellor@smru.edu.in",
  registrarEmail: "Registrar@smru.edu.in",
  address:
    "Near Ramoji Film City, Deshmukhi Village, Pochampally Mandal, Yadadri Bhuvanagiri District, Hyderabad, Telangana - 508284, India.",
  corporateOfficeAddress:
    "Corporate Office, Ground Floor, Prajay Princeton Towers, Opp. Metro Pillar No. 1650, LB Nagar, Hyderabad.",
  corporateOfficeMapsUrl: "https://share.google/0eAqF4CKwBP3xTiHk",
} as const;

// The admission year the site markets. For the next cycle change this one line; a test fails on a year typed by hand.
// Records keep the year they carry: notices, events, Acts and official documents.
const ADMISSIONS_INTAKE = 2027;
const SESSION_END = String(ADMISSIONS_INTAKE + 1).slice(-2);

/** "2027" */
export const ADMISSIONS_YEAR = String(ADMISSIONS_INTAKE);
/** "2027-28" */
export const ADMISSIONS_SESSION = `${ADMISSIONS_INTAKE}-${SESSION_END}`;
/** "2027–28", with an en dash, for display text set that way. */
export const ADMISSIONS_SESSION_LABEL = `${ADMISSIONS_INTAKE}–${SESSION_END}`;

/** When the admissions text on the Admissions, Schools, Academic Structure and Ph.D. pages last changed. */
export const ADMISSIONS_CONTENT_LAST_UPDATED = "25 November 2026";

/** When the About, examination and fee pages were last reviewed. */
export const PAGES_LAST_REVIEWED = "15 May 2026";

/**
 * The Ph.D. cycle the site markets runs on its own calendar, not the UG/PG admission year above. Copied from the
 * Registrar's notification of 16 December 2026 (the file at PHD_NOTIFICATION_HREF), the primary notice for the
 * January cycle. A new notification replaces all six lines together.
 */
export const PHD_SESSION_LABEL = "Winter Session 2026–27";
export const PHD_NOTIFICATION_DATE = "16 December 2026";
export const PHD_NOTIFICATION_HREF = "/assets/Notification_PhD_Admissions_Winter_Session_2026_27.pdf";
export const PHD_APPLICATIONS_START = "24 December 2026";
export const PHD_APPLICATIONS_END = "23 January 2027";
export const PHD_ENTRANCE_TEST_DATE = "13 February 2027";

/** Is the Ph.D. cycle above taking applications? One switch: status line, FAQs, dates panel and buttons. */
export const PHD_APPLICATIONS_OPEN: boolean = true;

/** For every page that says whether the university has an entrance exam: the Ph.D. has its own. */
export const PHD_ENTRANCE_NOTE = PHD_APPLICATIONS_OPEN
  ? `The Ph.D. entrance examination for the ${PHD_SESSION_LABEL} is on ${PHD_ENTRANCE_TEST_DATE}.`
  : "The Ph.D. entrance examination date is published in each Ph.D. notification.";

export const PHD_ADMISSIONS_STATUS_MESSAGE = PHD_APPLICATIONS_OPEN
  ? `Ph.D. Admissions ${PHD_SESSION_LABEL}: Applications open ${PHD_APPLICATIONS_START} and close ${PHD_APPLICATIONS_END}. Entrance test on ${PHD_ENTRANCE_TEST_DATE}.`
  : `Ph.D. Admissions ${PHD_SESSION_LABEL}: Applications closed. Next-cycle updates will be announced through official university notices.`;

/** The one Ph.D. apply address: the Ph.D. page with the Desk-built form open. Every Ph.D. Apply on the site lands here. */
export const PHD_APPLY_URL = "/phd-admissions/#apply";
export const PHD_APPLY_HASH = "#apply";

export const SITE_CTA_LINKS = {
  apply: "https://apply.smru.edu.in",
  phdApply: PHD_APPLY_URL,
  brochure: "/brochure",
  whatsapp: `https://wa.me/${SITE_CONTACT.whatsappNumberIntl}`,
  ctplApplyRedirect: "https://apply.smru.edu.in/",
} as const;

export const MERITTO_WIDGET = {
  scriptSrc: "https://widgets.in4.nopaperforms.com/emwgts.js",
  widgetKey: "1724ed5dcfaa2cb0aabd46c4d9c7d8df",
  height: "400px",
} as const;

const MERITTO_LANDING_PREFIXES = ["/landing/", "/partner/"] as const;
const MERITTO_LANDING_PATHS = [
  "/bb",
  "/blackbucks",
  "/bytexl",
  "/edinbox",
  "/edridge",
  "/emversity",
  "/mjiollnir",
  "/niat",
  "/niat-upskilling",
  "/nst",
  "/onnbikes",
  "/qtst",
  "/qtst-Stmarys",
  "/skilgen",
  "/university",
  "/veloces",
] as const;

export const isMerittoLandingPath = (pathname = "") => {
  const path = pathname.split("?")[0].split("#")[0].replace(/\/$/, "") || "/";
  return MERITTO_LANDING_PREFIXES.some((prefix) => pathname.startsWith(prefix)) || (MERITTO_LANDING_PATHS as readonly string[]).includes(path);
};

/** The Ph.D. pages: /phd-admissions/, every Ph.D. course page (/schools/…/phd-…/) and the doctoral research page. */
export const isPhdPath = (pathname: string) => /(?:^|\/)phd-[^/]+\/?$|^\/research\/?$/.test(pathname);

/** A Ph.D. page while applications are open: its only form is the Desk's pop-up, on /phd-admissions/#apply. */
export const isPhdFormPage = (pathname: string) => PHD_APPLICATIONS_OPEN && isPhdPath(pathname);

export const resolveApplyLink = ({
  pathname = "",
  target = "auto",
}: {
  pathname?: string;
  target?: string;
}) => {
  if (target === "phd") return SITE_CTA_LINKS.phdApply;
  if (target === "general") return SITE_CTA_LINKS.apply;
  return isPhdPath(pathname) ? SITE_CTA_LINKS.phdApply : SITE_CTA_LINKS.apply;
};

export const SITE_SOCIAL_LINKS = {
  facebook: "https://www.facebook.com/SMRUniversity",
  instagram: "https://www.instagram.com/smruhyderabad",
  linkedin: "https://www.linkedin.com/company/smruhyderabad/",
  youtube: "https://www.youtube.com/@SMRUniversity",
} as const;

export const PARTNER_HIDDEN_STICKY_ROUTES = [] as const;

export const STICKY_CTA_HIDDEN_ROUTES = [
  "/partner",
  "/carebridge",
  "/bb",
  "/niat",
  "/qtst",
  "/niat-upskilling",
  "/skilgen",
  "/campus-guide"
] as const;

/** The UGC proforma the navbar points to (newest submission). The page's documents live in src/data/ugc-proforma.ts. */
export const UGC_PROFORMA_YEAR_LABEL = "2026–27";
export const UGC_PROFORMA_PATH = "/mandatory-disclosure/ugc-proforma";

/**
 * ONE Desk (desk.smru.edu.in, AWS) owns every lead form shown on this site: its fields, choices, consent text, open or
 * closed state and thank-you message are built in the Desk's form builder. The site only knows where the Desk is and
 * which form to ask for (docs/integrations/desk-lead-forms.md). A build for staging can point elsewhere with
 * NEXT_PUBLIC_DESK_PUBLIC_API, which Next writes into the pages at build time.
 */
export const DESK_PUBLIC_API = (process.env.NEXT_PUBLIC_DESK_PUBLIC_API || "https://desk.smru.edu.in/api/v2").replace(/\/+$/, "");
/** The Ph.D. enquiry number, as printed in the signed notification. Used on Ph.D. pages only. */
export const PHD_PHONE = "9640554060";
/** The number a page's Call button and pop-up show: the Ph.D. number on Ph.D. pages, the general one elsewhere. */
export const callNumber = (pathname: string) => (isPhdPath(pathname) ? PHD_PHONE : SITE_CONTACT.primaryPhone);
/** The Desk form (a Leads session) that the Ph.D. page's Apply buttons open. Change it when a new session opens. */
export const PHD_LEAD_FORM_KEY = "phd-winter-2026-27";
/** Courses are shown after one short form. false shows every course to everyone, as before. */
export const COURSE_GATE_ON = true;
/**
 * The Desk form (a Leads session) that opens the courses on a page of no school (the schools list, search, the catalogue).
 * It must be open in the Desk: only a sent form opens the courses.
 */
export const COURSE_LEAD_FORM_KEY = "course-enquiry";
/**
 * Each school has its own Desk form, so its enquiries go to that school's counsellors and the Desk reports each school
 * on its own line: school-<the school's slug in the address>. Make a session with this key in the Desk for each school
 * (Leads → Sessions → New session → Start from a copy). A school whose form is not open in the Desk uses the general one.
 */
export const SCHOOL_SLUGS = [
  "engineering-emerging-technologies",
  "health-allied-health-sciences",
  "law",
  "nursing-sciences",
  "psychology",
  "rehabilitation-sciences",
] as const;
export const schoolFormKey = (schoolSlug: string) => `school-${schoolSlug}`;
/** The form a page's "View courses" opens: its school's (/schools/<school>/…, a department or a course page too), else the general one. */
export const courseFormKey = (pathname: string) => {
  const school = /^\/schools\/([a-z0-9-]+)(?:\/|$)/.exec(pathname)?.[1];
  return school && (SCHOOL_SLUGS as readonly string[]).includes(school) ? schoolFormKey(school) : COURSE_LEAD_FORM_KEY;
};
