import Page, { metadata } from "@/marketing/contact/page";
import { PageJsonLd } from "@/marketing/seo";

export { metadata };

export default function Route() {
  return (
    <>
      <PageJsonLd path="/contact-us/" metadata={metadata} />
      <Page />
    </>
  );
}
