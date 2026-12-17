import type { Metadata } from "next";
import StructuredData from "@/components/seo/StructuredData";
import { buildMetadata } from "@/lib/metadata";
import { buildBreadcrumbSchema, buildCollectionPageSchema, buildFaqSchema, buildItemListSchema } from "@/lib/seo/schema";
import { LATEST_UGC_PROFORMA, UGC_PROFORMA_FAQS } from "@/data/ugc-proforma";
import UgcProforma from "@/views/UgcProforma";

const pathname = "/mandatory-disclosure/ugc-proforma";
const proforma = LATEST_UGC_PROFORMA;
const appendixCount = proforma.documents.filter((doc) => doc.appendix).length;
const title = `UGC Proforma ${proforma.yearLabel} | St. Mary's University`;
const description = `The UGC proforma St. Mary's University submitted on ${proforma.submittedOn}, with its Index of Documents and all ${appendixCount} appendices to view or download.`;

export const metadata: Metadata = buildMetadata({ title, description, pathname });

export default function Page() {
  return (
    <>
      <StructuredData
        id="ugc-proforma-breadcrumb-schema"
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Mandatory Disclosure", path: "/mandatory-disclosure" },
          { name: `UGC Proforma ${proforma.yearLabel}`, path: pathname },
        ])}
      />
      <StructuredData
        id="ugc-proforma-collectionpage-schema"
        data={buildCollectionPageSchema({
          title: `UGC Proforma ${proforma.yearLabel}`,
          description,
          pathname,
          keywords: ["UGC proforma", "State Private Universities", "norms and standards", "mandatory disclosure", "St. Mary's Rehabilitation University"],
        })}
      />
      <StructuredData
        id="ugc-proforma-documents-schema"
        data={buildItemListSchema(proforma.documents.map((doc) => ({
          name: doc.appendix ? `Appendix ${doc.appendix}: ${doc.title}` : doc.title,
          url: doc.href,
        })))}
      />
      <StructuredData id="ugc-proforma-faq-schema" data={buildFaqSchema(UGC_PROFORMA_FAQS)} />
      <UgcProforma />
    </>
  );
}
