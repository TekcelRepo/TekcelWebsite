import Page, { metadata } from "@/marketing/careers/page";
import { PageJsonLd } from "@/marketing/seo";

export { metadata };

export default function Route() {
  return (
    <>
      <PageJsonLd path="/careers/" metadata={metadata} />
      <Page />
    </>
  );
}
