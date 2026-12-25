import type { Metadata } from "next";
import StructuredData from "@/components/seo/StructuredData";
import { buildMetadata } from "@/lib/metadata";
import { buildBreadcrumbSchema, buildFaqSchema, buildWebPageSchema } from "@/lib/seo/schema";
import { PHD_ENTRANCE_NOTE } from "@/lib/shared/site-constants";
import ExamNotification from "@/views/ExamNotification";

const title = "Entrance Exam Updates | St. Mary's University";
const description =
  `${PHD_ENTRANCE_NOTE} Any other university entrance exam will be announced here through an official notice.`;

const faqs = [
  {
    question: "Is a St. Mary's University entrance exam currently announced?",
    answer:
      `${PHD_ENTRANCE_NOTE} No entrance exam is currently announced for other courses.`,
  },
  {
    question: "Where will future entrance exam updates be published?",
    answer:
      "Any future examination date, eligibility, application, admit-card or result information will be published on this page through an official university notice.",
  },
];

export const metadata: Metadata = buildMetadata({
  title,
  description,
  pathname: "/exam-notification",
  keywords: [
    "St. Mary's University entrance exam updates",
    "university entrance exam announcement",
    "admissions updates Hyderabad",
  ],
});

export default function Page() {
  return (
    <>
      <StructuredData
        id="exam-notification-breadcrumb-schema"
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Entrance Exam Updates", path: "/exam-notification" },
        ])}
      />
      <StructuredData
        id="exam-notification-page-schema"
        data={buildWebPageSchema({ title, description, pathname: "/exam-notification" })}
      />
      <StructuredData id="exam-notification-faq-schema" data={buildFaqSchema(faqs)} />
      <ExamNotification />
    </>
  );
}
