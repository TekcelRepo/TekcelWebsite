import Page, { metadata } from "@/marketing/about/page";
import { PageJsonLd } from "@/marketing/seo";

export { metadata };

export default function Route() {
  return (
    <>
      <PageJsonLd path="/about-us/" metadata={metadata} />
      <Page />
    </>
  );
}
