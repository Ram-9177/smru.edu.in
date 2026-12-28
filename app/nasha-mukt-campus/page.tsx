import type { Metadata } from "next";
import StructuredData from "@/components/seo/StructuredData";
import { buildMetadata } from "@/lib/metadata";
import { buildBreadcrumbSchema, buildWebPageSchema } from "@/lib/seo/schema";
import NashaMuktCampus from "@/views/NashaMuktCampus";

const pathname = "/nasha-mukt-campus";
const title = "Nasha Mukt Campus Committee | St. Mary's University";
const description = "The Nasha Mukt (Drug-Free) Campus Committee of St. Mary's University: members, Nodal Officer, duties, national helplines and the signed office order.";

export const metadata: Metadata = buildMetadata({ title, description, pathname });

export default function Page() {
  return (
    <>
      <StructuredData
        id="nasha-mukt-campus-breadcrumb-schema"
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Mandatory Disclosure", path: "/mandatory-disclosure" },
          { name: "Nasha Mukt Campus", path: pathname },
        ])}
      />
      <StructuredData id="nasha-mukt-campus-webpage-schema" data={buildWebPageSchema({ title, description, pathname })} />
      <NashaMuktCampus />
    </>
  );
}
