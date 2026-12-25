import Page, { metadata } from "@/marketing/privacy/page";
import { PageJsonLd } from "@/marketing/seo";

export { metadata };

export default function Route() {
  return (
    <>
      <PageJsonLd path="/privacy-policy/" metadata={metadata} />
      <Page />
    </>
  );
}
