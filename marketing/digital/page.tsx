import Image from "next/image";
import { CtaBand } from "../components/CtaBand";
import { Industries } from "../components/Industries";
import { LineButton } from "../components/LineButton";
import { MediaText } from "../components/MediaText";
import { PageHero } from "../components/PageHero";
import { SectionHeading } from "../components/SectionHeading";
import { Services } from "../components/Services";
import { pageMetadata } from "../seo";
import { ai, cta, hero, industries, intro, meta, recruiters, services } from "./content";

export const metadata = pageMetadata({ ...meta, path: "/tekcel-digital/" });

function AiSolutions() {
  return (
    <section id="ai_solutions" className="bg-white py-14 lg:py-20">
      <div className="mx-auto w-[80%] max-w-[1440px]">
        <SectionHeading title={ai.title} accent={ai.accent} text={ai.text} width="max-w-[930px]" />
        <div className="grid items-center gap-x-10 gap-y-10 pt-10 sm:grid-cols-2 lg:grid-cols-3">
          <Image src="/images/digital/ai.png" alt="" width={573} height={353} sizes="(min-width: 1024px) 28vw, 80vw" className="mx-auto sm:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-span-2 lg:row-start-1" />
          {ai.items.map((it) => (
            <article key={it.title} className="mx-auto max-w-[300px] text-center">
              <Image src={it.icon} alt="" width={86} height={86} className="mx-auto mb-3 w-16" />
              <h3 className="pb-2.5 text-xl">{it.title}</h3>
              <p>{it.text}</p>
            </article>
          ))}
        </div>
        <div data-reveal="grow" className="pt-12 text-center"><LineButton href={ai.button.href} on="white">{ai.button.label}</LineButton></div>
      </div>
    </section>
  );
}

export default function DigitalPage() {
  return (
    <>
      <PageHero logo="digital" {...hero} />
      <MediaText {...intro} className="bg-[#f5f5f5]" />
      <MediaText {...recruiters} imageRight />
      <Services {...services} />
      <AiSolutions />
      <Industries text={industries} />
      <CtaBand {...cta} shape="notch" />
    </>
  );
}
