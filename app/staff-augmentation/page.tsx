import Page, { metadata } from "@/marketing/staffing/page";
import { PageJsonLd } from "@/marketing/seo";

export { metadata };

export default function Route() {
  return (
    <>
      <PageJsonLd path="/staff-augmentation/" metadata={metadata} />
      <Page />
    </>
  );
}
