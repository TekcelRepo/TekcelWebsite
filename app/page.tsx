import Page, { metadata } from "@/marketing/home/page";
import { PageJsonLd } from "@/marketing/seo";

export { metadata };

export default function Route() {
  return (
    <>
      <PageJsonLd path="/" metadata={metadata} />
      <Page />
    </>
  );
}
