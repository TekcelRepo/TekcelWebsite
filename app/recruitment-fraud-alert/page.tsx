import Page, { metadata } from "@/marketing/fraud/page";
import { PageJsonLd } from "@/marketing/seo";

export { metadata };

export default function Route() {
  return (
    <>
      <PageJsonLd path="/recruitment-fraud-alert/" metadata={metadata} />
      <Page />
    </>
  );
}
