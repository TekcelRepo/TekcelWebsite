import { CtaBand } from "../components/CtaBand";
import { Industries } from "../components/Industries";
import { MediaText } from "../components/MediaText";
import { PageHero } from "../components/PageHero";
import { Services } from "../components/Services";
import { pageMetadata } from "../seo";
import { cta, hero, industries, intro, meta, services } from "./content";

export const metadata = pageMetadata({ ...meta, path: "/cyber-strategy/" });

export default function CyberPage() {
  return (
    <>
      <PageHero logo="cyber" {...hero} />
      <MediaText {...intro} narrowImage className="bg-white bg-[url(/images/brand/pattern-squares.png)] bg-no-repeat" />
      <Services {...services} />
      <Industries text={industries} />
      <CtaBand {...cta} shape="wave" />
    </>
  );
}
