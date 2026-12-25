"use client";

import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { COURSE_FORM_EVENT, openCourses } from "@/lib/leads/course-gate";
import { COURSE_LEAD_FORM_KEY, SITE_CONTACT, callNumber } from "@/lib/shared/site-constants";

// Loaded only when someone asks for the form, so it does not slow the page down.
const LeadFormModal = dynamic(() => import("./LeadFormModal"), { ssr: false });

// The one pop-up that opens the courses. It sits in AppShell, once for the whole site; every "View courses" button uses
// it. LeadFormModal loads the form from ONE Desk by its key and sends the answers to ONE Desk only.
export default function CourseFormHost() {
  const [open, setOpen] = useState(false);
  const phone = callNumber(usePathname() || "/");

  // A "View courses" button was pressed: show the form.
  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener(COURSE_FORM_EVENT, show);
    return () => window.removeEventListener(COURSE_FORM_EVENT, show);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  // ONE Desk saved the lead: open the courses for good. The pop-up stays to show the Desk's thank-you.
  const saved = useCallback(() => openCourses(), []);

  // ONE Desk could not show or take the form: open the courses for this visit, so no student is stuck.
  const unavailable = useCallback(() => {
    openCourses({ thisVisitOnly: true });
    setOpen(false);
  }, []);

  if (!open) return null;
  return (
    <LeadFormModal
      open
      formKey={COURSE_LEAD_FORM_KEY}
      heading="See all courses"
      doneLabel="See the courses"
      contact={{ phone, phoneHref: `tel:+91${phone}`, email: SITE_CONTACT.email }}
      onSaved={saved}
      onUnavailable={unavailable}
      onClose={close}
    />
  );
}
