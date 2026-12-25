import Page, { metadata } from "@/marketing/digital/page";
import { PageJsonLd } from "@/marketing/seo";

export { metadata };

export default function Route() {
  return (
    <>
      <PageJsonLd path="/tekcel-digital/" metadata={metadata} />
      <Page />
    </>
  );
}
