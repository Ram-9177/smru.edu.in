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

  // The school's form is not open in ONE Desk: use the general form. If that is not open either, the pop-up says so and
  // gives the phone number, and the courses stay locked: only a sent form opens them.
  const useGeneralForm = useCallback(() => setFormKey(COURSE_LEAD_FORM_KEY), []);

  // The visitor did send the form, but ONE Desk's hourly limit refused it: open the courses for this visit.
  const openForVisit = useCallback(() => {
    openCourses({ thisVisitOnly: true });
    setOpen(false);
  }, []);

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
      onUnavailable={useGeneralForm}
      onLimit={openForVisit}
      onClose={close}
    />
  );
}
