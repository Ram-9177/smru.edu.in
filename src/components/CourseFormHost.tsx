"use client";

import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { COURSE_FORM_EVENT, openCourses } from "@/lib/leads/course-gate";
import { COURSE_LEAD_FORM_KEY, SITE_CONTACT } from "@/lib/shared/site-constants";

const LeadFormModal = dynamic(() => import("./LeadFormModal"), { ssr: false });

// The one form that opens the courses, for every CourseLock on the site.
export default function CourseFormHost() {
  const [open, setOpen] = useState(false);
  const [asked, setAsked] = useState(false);

  useEffect(() => {
    const show = () => {
      setAsked(true);
      setOpen(true);
    };
    window.addEventListener(COURSE_FORM_EVENT, show);
    return () => window.removeEventListener(COURSE_FORM_EVENT, show);
  }, []);

  const close = useCallback(() => setOpen(false), []);
  const saved = useCallback(() => openCourses(), []);
  // Nobody is locked out because the form is down: open the courses and drop the empty pop-up.
  const unavailable = useCallback(() => {
    openCourses({ thisVisitOnly: true });
    setOpen(false);
  }, []);

  if (!asked) return null;
  return (
    <LeadFormModal
      open={open}
      onClose={close}
      onSaved={saved}
      onUnavailable={unavailable}
      doneLabel="See the courses"
      formKey={COURSE_LEAD_FORM_KEY}
      heading="See all courses"
      contact={{ phone: SITE_CONTACT.primaryPhone, phoneHref: `tel:+91${SITE_CONTACT.primaryPhone}`, email: SITE_CONTACT.email }}
    />
  );
}
