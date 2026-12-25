import Page, { metadata } from "@/marketing/erp/page";
import { PageJsonLd } from "@/marketing/seo";

export { metadata };

export default function Route() {
  return (
    <>
      <PageJsonLd path="/erp-solutions-consulting/" metadata={metadata} />
      <Page />
    </>
  );
}
