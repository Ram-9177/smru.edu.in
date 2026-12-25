"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { FaArrowRight, FaBookOpen } from "@/components/icons";
import { askForCourses, coursesOpen, onCoursesChange } from "@/lib/leads/course-gate";
import { COURSE_GATE_ON } from "@/lib/shared/site-constants";

/** For lists that are built in the browser (search). Page content uses CourseLock, which needs no JavaScript. */
export const useCoursesOpen = () => useSyncExternalStore(onCoursesChange, coursesOpen, () => !COURSE_GATE_ON);

export function CourseLockCard({ title = "See all courses", className = "" }: { title?: string; className?: string }) {
  return (
    <div className={`course-lock-card cut-corner-panel border border-[#cfe4ff] bg-white p-6 text-center text-[#0d315c] shadow-[0_18px_40px_rgba(13,49,92,0.08)] sm:p-10 ${className}`}>
      <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center cut-corner-badge bg-[#019e6e]/10 text-[#017a55]">
        <FaBookOpen aria-hidden="true" size={20} />
      </span>
      <p className="text-xl font-black leading-tight sm:text-2xl">{title}</p>
      <p className="mx-auto mt-3 max-w-md text-sm font-medium leading-relaxed text-slate-600">
        Share a few basic details once. Every UG, PG, diploma and Ph.D. course then opens for you across the website.
      </p>
      <button
        type="button"
        onClick={askForCourses}
        className="mt-6 inline-flex items-center justify-center gap-3 cut-corner-badge bg-[#017a55] px-7 py-3.5 text-sm font-black uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#0d315c]"
      >
        View courses <FaArrowRight aria-hidden="true" />
      </button>
    </div>
  );
}

/** Shows the courses inside it once the visitor has filled the short form, and a card asking for it until then. */
export default function CourseLock({ children, title, className }: { children: ReactNode; title?: string; className?: string }) {
  if (!COURSE_GATE_ON) return <>{children}</>;
  return (
    <>
      <CourseLockCard title={title} className={className} />
      <div className="course-lock-content">{children}</div>
    </>
  );
}
