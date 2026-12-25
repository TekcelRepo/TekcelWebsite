import Page, { metadata } from "@/marketing/cyber/page";
import { PageJsonLd } from "@/marketing/seo";

export { metadata };

export default function Route() {
  return (
    <>
      <PageJsonLd path="/cyber-strategy/" metadata={metadata} />
      <Page />
    </>
  );
}
