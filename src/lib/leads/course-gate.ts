// Courses open after one short form (docs/integrations/desk-lead-forms.md). The lock is an attribute on <html>, set
// before the first paint by COURSE_GATE_SCRIPT and read by the .course-lock rules in globals.css. The courses stay in
// the page's HTML, so this collects enquiries; it does not protect anything secret.
//
// The browser stores one word, never what the visitor typed.
const KEY = "smru-courses";
const ATTRIBUTE = "data-courses";

/** Runs in <head>. Without JavaScript it never runs, and nothing is hidden. */
export const COURSE_GATE_SCRIPT = `(function(){var seen=null;try{seen=localStorage.getItem("${KEY}")||sessionStorage.getItem("${KEY}")}catch(e){}if(!seen)document.documentElement.setAttribute("${ATTRIBUTE}","locked")})();`;

const listeners = new Set<() => void>();

export const coursesOpen = () => document.documentElement.getAttribute(ATTRIBUTE) !== "locked";

/** thisVisitOnly: the form could not be shown, so let the visitor in now and ask again another day. */
export function openCourses({ thisVisitOnly = false }: { thisVisitOnly?: boolean } = {}) {
  try {
    (thisVisitOnly ? sessionStorage : localStorage).setItem(KEY, "open");
  } catch {
    // Storage is blocked: courses stay open until the page is reloaded.
  }
  document.documentElement.removeAttribute(ATTRIBUTE);
  listeners.forEach((listener) => listener());
}

export function onCoursesChange(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

/** Asks the one form host (CourseFormHost, in AppShell) to show the form. */
export const COURSE_FORM_EVENT = "smru-courses-form";
export const askForCourses = () => window.dispatchEvent(new Event(COURSE_FORM_EVENT));
