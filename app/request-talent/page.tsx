import Page, { metadata } from "@/marketing/talent/page";
import { PageJsonLd } from "@/marketing/seo";

export { metadata };

export default function Route() {
  return (
    <>
      <PageJsonLd path="/request-talent/" metadata={metadata} />
      <Page />
    </>
  );
}
