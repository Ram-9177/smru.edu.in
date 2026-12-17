import type { Metadata } from "next";
import BrochureDownload from "@/views/BrochureDownload";
import { ADMISSIONS_YEAR } from "@/lib/shared/site-constants";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: `Download Prospectus & Brochure | Admissions ${ADMISSIONS_YEAR} | St. Mary's University`,
  description: `Get the official St. Mary's University brochure. Detailed information on courses, campus facilities, and ${ADMISSIONS_YEAR} admission guidelines.`,
  pathname: "/brochure",
  keywords: ["St. Mary's University brochure", "admissions prospectus"],
});

export default BrochureDownload;
