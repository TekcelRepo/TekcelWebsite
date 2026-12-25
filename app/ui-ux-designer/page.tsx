import Page, { metadata } from "@/marketing/jobs/UiUxDesigner";
import { PageJsonLd } from "@/marketing/seo";

export { metadata };

export default function Route() {
  return (
    <>
      <PageJsonLd path="/ui-ux-designer/" metadata={metadata} />
      <Page />
    </>
  );
}
