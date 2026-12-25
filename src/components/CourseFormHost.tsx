"use client";

import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { COURSE_FORM_EVENT, openCourses } from "@/lib/leads/course-gate";
import { COURSE_LEAD_FORM_KEY, SITE_CONTACT, callNumber, courseFormKey } from "@/lib/shared/site-constants";

// Loaded only when someone asks for the form, so it does not slow the page down.
const LeadFormModal = dynamic(() => import("./LeadFormModal"), { ssr: false });

// The one pop-up that opens the courses. It sits in AppShell, once for the whole site; every "View courses" button uses
// it. LeadFormModal loads the form from ONE Desk by its key and sends the answers to ONE Desk only.
export default function CourseFormHost() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || "/";
  const phone = callNumber(pathname);
  // On a school's pages the school's own form (its leads go to that school's counsellors); elsewhere the general one.
  const [formKey, setFormKey] = useState(COURSE_LEAD_FORM_KEY);

  // A "View courses" button was pressed: show the form of this page's school.
  useEffect(() => {
    const show = () => {
      setFormKey(courseFormKey(window.location.pathname));
      setOpen(true);
    };
    window.addEventListener(COURSE_FORM_EVENT, show);
    return () => window.removeEventListener(COURSE_FORM_EVENT, show);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  // ONE Desk saved the lead: open the courses for good. The pop-up stays to show the Desk's thank-you.
  const saved = useCallback(() => openCourses(), []);

  // ONE Desk could not show or take the school's form (not made yet, or closed): the general form is tried. If that
  // cannot be shown either, the courses open for this visit, so no student is stuck.
  const unavailable = useCallback(() => {
    if (formKey !== COURSE_LEAD_FORM_KEY) return setFormKey(COURSE_LEAD_FORM_KEY);
    openCourses({ thisVisitOnly: true });
    setOpen(false);
  }, [formKey]);

  if (!open) return null;
  return (
    <LeadFormModal
      open
      key={formKey}
      formKey={formKey}
      heading="See all courses"
      doneLabel="See the courses"
      contact={{ phone, phoneHref: `tel:+91${phone}`, email: SITE_CONTACT.email }}
      onSaved={saved}
      onUnavailable={unavailable}
      onClose={close}
    />
  );
}
