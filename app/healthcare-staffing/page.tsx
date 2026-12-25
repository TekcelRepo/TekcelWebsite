import Page, { metadata } from "@/marketing/healthcare/page";
import { PageJsonLd } from "@/marketing/seo";

export { metadata };

export default function Route() {
  return (
    <>
      <PageJsonLd path="/healthcare-staffing/" metadata={metadata} />
      <Page />
    </>
  );
}
