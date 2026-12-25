import Page, { metadata } from "@/marketing/ai/page";
import { PageJsonLd } from "@/marketing/seo";

export { metadata };

export default function Route() {
  return (
    <>
      <PageJsonLd path="/ai-data-analytics/" metadata={metadata} />
      <Page />
    </>
  );
}
