import Page, { metadata } from "@/marketing/industries/page";
import { PageJsonLd } from "@/marketing/seo";

export { metadata };

export default function Route() {
  return (
    <>
      <PageJsonLd path="/other-industries-served/" metadata={metadata} />
      <Page />
    </>
  );
}
