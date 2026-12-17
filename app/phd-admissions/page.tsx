import type { Metadata } from "next";
import StructuredData from "@/components/seo/StructuredData";
import PhdAdmission from "@/views/PhdAdmission";
import { buildMetadata } from "@/lib/metadata";
import { PHD_APPLICATIONS_END, PHD_APPLICATIONS_OPEN, PHD_SESSION_LABEL } from "@/lib/shared/site-constants";
import { buildBreadcrumbSchema, buildFaqSchema, buildWebPageSchema } from "@/lib/seo/schema";
import { PHD_FAQS } from "@/lib/seo/static-page-faqs";
import { SHOW_PUBLIC_FAQ_SCHEMA } from "@/lib/seo/visibility";

export const metadata: Metadata = buildMetadata({
  title: `Ph.D. Admissions ${PHD_SESSION_LABEL} | St. Mary's University`,
  description: PHD_APPLICATIONS_OPEN
    ? `Ph.D. ${PHD_SESSION_LABEL} at St. Mary's University: full-time and part-time, apply by ${PHD_APPLICATIONS_END}. Eligibility, fees, dates and the notification.`
    : "View Ph.D. admissions status, notices, fees, and doctoral research pathways at St. Mary's University, including current cycle updates.",
  pathname: "/phd-admissions",
  keywords: ["St. Mary's University PhD admissions", "doctoral programs Hyderabad"],
});

export default function Page() {
  return (
    <>
      <StructuredData
        id="phd-breadcrumb-schema"
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Ph.D. Admissions", path: "/phd-admissions" },
        ])}
      />
      <StructuredData
        id="phd-page-schema"
        data={buildWebPageSchema({
          title: "Ph.D. Admissions",
          description: "Ph.D. admissions status, notices, fees, and doctoral research routes for St. Mary's University, including current cycle updates.",
          pathname: "/phd-admissions",
        })}
      />
      <StructuredData id="phd-faq-schema" data={SHOW_PUBLIC_FAQ_SCHEMA ? buildFaqSchema(PHD_FAQS) : null} />
      <PhdAdmission />
    </>
  );
}
