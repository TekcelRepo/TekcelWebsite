import Page, { metadata } from "@/marketing/jobs/JavaDeveloper";
import { PageJsonLd } from "@/marketing/seo";

export { metadata };

export default function Route() {
  return (
    <>
      <PageJsonLd path="/java-developer/" metadata={metadata} />
      <Page />
    </>
  );
}
