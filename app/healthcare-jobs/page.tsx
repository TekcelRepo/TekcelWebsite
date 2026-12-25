import Page, { metadata } from "@/marketing/healthcare-jobs/page";
import { PageJsonLd } from "@/marketing/seo";

export { metadata };

export default function Route() {
  return (
    <>
      <PageJsonLd path="/healthcare-jobs/" metadata={metadata} />
      <Page />
    </>
  );
}
