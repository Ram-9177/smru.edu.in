import type { Metadata } from "next";
import StructuredData from "@/components/seo/StructuredData";
import Admissions from "@/views/Admissions";
import { ADMISSIONS_YEAR } from "@/lib/shared/site-constants";
import { buildMetadata } from "@/lib/metadata";
import { buildBreadcrumbSchema, buildFaqSchema, buildWebPageSchema } from "@/lib/seo/schema";
import { ADMISSIONS_FAQS } from "@/lib/seo/static-page-faqs";
import { SHOW_PUBLIC_FAQ_SCHEMA } from "@/lib/seo/visibility";

export const metadata: Metadata = buildMetadata({
  title: `Admissions Open ${ADMISSIONS_YEAR} | St. Mary's University`,
  description: `Explore ${ADMISSIONS_YEAR} admissions at St. Mary's University. Compare programmes, eligibility, scholarships, counselling support, and doctoral status before applying.`,
  pathname: "/admissions",
  keywords: [
    `Direct Admission ${ADMISSIONS_YEAR}`,
    "University Application Hyderabad",
    "St. Mary's University Admissions",
    "Eligibility",
    "Fees",
    "Scholarships",
    `university admissions open ${ADMISSIONS_YEAR}`,
    `college admissions Hyderabad ${ADMISSIONS_YEAR}`,
    `UG admission ${ADMISSIONS_YEAR} Telangana`,
    `PG admission ${ADMISSIONS_YEAR} Hyderabad`,
    "courses after 12th in Hyderabad",
    `university entrance exam ${ADMISSIONS_YEAR}`,
  ],
});

export default function Page() {
  return (
    <>
      <StructuredData
        id="admissions-breadcrumb-schema"
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Admissions", path: "/admissions" },
        ])}
      />
      <StructuredData
        id="admissions-page-schema"
        data={buildWebPageSchema({
          title: "Admissions",
          description: "Admissions for UG, PG, diploma, and doctoral pathways at St. Mary's University.",
          pathname: "/admissions",
        })}
      />
      <StructuredData
        id="admissions-faq-schema"
        data={SHOW_PUBLIC_FAQ_SCHEMA ? buildFaqSchema(ADMISSIONS_FAQS) : null}
      />
      <Admissions />
    </>
  );
}
