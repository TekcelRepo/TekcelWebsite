import Page, { metadata } from "@/marketing/professional/page";
import { PageJsonLd } from "@/marketing/seo";

export { metadata };

export default function Route() {
  return (
    <>
      <PageJsonLd path="/tekcel-professional/" metadata={metadata} />
      <Page />
    </>
  );
}
