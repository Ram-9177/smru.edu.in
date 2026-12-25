// COURSE LOCK: departments and courses are hidden until the visitor sends one short form to ONE Desk.
//
// How it works, in order:
//   1. The page loads. COURSE_GATE_SCRIPT looks in the browser: has this visitor sent the form before?
//      No  -> it writes <html data-courses="locked">. Yes -> it does nothing.
//   2. globals.css reads that mark. Locked: the course list is hidden and the "View courses" card shows.
//   3. "View courses" (CourseLock.tsx) calls askForCourses(), and CourseFormHost.tsx opens the form.
//   4. The form's fields come from ONE Desk and the answers go back to ONE Desk (lead-form.ts). Nowhere else.
//   5. ONE Desk says "saved" -> openCourses() removes the mark. Every course on the site is open from then on.
//
// The browser remembers only the word "open", never the visitor's details. The courses are still in the page's code,
// so this collects enquiries; it is not a security lock.
// To turn it off: COURSE_GATE_ON = false in src/lib/shared/site-constants.ts.

const STORAGE_KEY = "smru-courses";
const MARK = "data-courses";

/** Step 1. Runs in <head> (app/layout.tsx), before anything is drawn, so courses never flash on the screen. */
export const COURSE_GATE_SCRIPT = `
(function () {
  var opened = null;
  try {
    opened = localStorage.getItem("${STORAGE_KEY}") || sessionStorage.getItem("${STORAGE_KEY}");
  } catch (e) { /* this browser blocks storage: treat it as a first visit */ }
  if (!opened) document.documentElement.setAttribute("${MARK}", "locked");
})();`;

/** Are the courses open on this page right now? */
export const coursesOpen = () => document.documentElement.getAttribute(MARK) !== "locked";

/**
 * Step 5. Opens every course.
 * Normally remembered for good (localStorage). With thisVisitOnly, remembered until the tab is closed (sessionStorage):
 * used when the visitor sent the form but ONE Desk's hourly limit refused it, so they are asked again next time.
 */
export function openCourses({ thisVisitOnly = false }: { thisVisitOnly?: boolean } = {}) {
  try {
    const storage = thisVisitOnly ? sessionStorage : localStorage;
    storage.setItem(STORAGE_KEY, "open");
  } catch {
    // This browser blocks storage: the courses stay open until the page is reloaded.
  }
  document.documentElement.removeAttribute(MARK);
  listeners.forEach((listener) => listener());
}

// The search page builds its list in the browser, so CSS alone cannot unlock it. It listens here instead.
const listeners = new Set<() => void>();
export function onCoursesChange(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

/** Step 3. Any "View courses" button calls this; CourseFormHost hears it and shows the form. */
export const COURSE_FORM_EVENT = "smru-courses-form";
export const askForCourses = () => window.dispatchEvent(new Event(COURSE_FORM_EVENT));
