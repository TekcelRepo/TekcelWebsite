import { ArrowSteps } from "../components/ArrowSteps";
import { CtaBand } from "../components/CtaBand";
import { Industries } from "../components/Industries";
import { LineButton } from "../components/LineButton";
import { MediaText } from "../components/MediaText";
import { PageHero } from "../components/PageHero";
import { SectionHeading } from "../components/SectionHeading";
import { Services } from "../components/Services";
import { pageMetadata } from "../seo";
import { cta, expertise, hero, industries, intro, meta, services, why } from "./content";

export const metadata = pageMetadata({ ...meta, path: "/tekcel-professional/" });

function Expertise() {
  return (
    <section className="bg-white py-14 lg:py-20">
      <div className="mx-auto w-[80%] max-w-[1440px]">
        <SectionHeading title={expertise.title} accent={expertise.accent} width="max-w-[640px]" />
        <div className="space-y-5 pt-6">
          {expertise.cards.map((c, i) => (
            <article key={c.id} id={c.id} className={`grid scroll-mt-6 overflow-x-clip gap-8 rounded-[10px] px-7 py-10 text-white sm:p-10 lg:grid-cols-[3fr_2fr] lg:gap-14 ${i % 2 ? "bg-brand" : "bg-slate"}`}>
              <div data-reveal="left">
                <h3 className="pb-6 text-[34px] leading-[1.1] sm:text-5xl sm:leading-[1.1] xl:pb-9 xl:text-[72px] xl:leading-[1.1]">{c.title}</h3>
                <p className="max-w-[500px]">{c.text}</p>
              </div>
              <div data-reveal="right">
                <p className="pb-3 font-bold">{c.listTitle}</p>
                <ul className="list-disc space-y-2.5 pb-5 pl-4">
                  {c.list.map((l) => <li key={l}>{l}</li>)}
                </ul>
                {c.note && <p className="pb-7">{c.note}</p>}
                <LineButton href={expertise.button.href} on={i % 2 ? "red" : "black"}>{expertise.button.label}</LineButton>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ProfessionalPage() {
  return (
    <>
      <PageHero logo="professional" {...hero} />
      <MediaText {...intro} className="bg-[#f5f5f5]" />
      <Services {...services} />
      <Expertise />
      <section className="bg-slate py-14 text-white lg:py-20">
        <div className="mx-auto w-[80%] max-w-[1440px]">
          <SectionHeading light title={why.title} accent={why.accent} width="max-w-[900px]" />
          <div className="pt-8"><ArrowSteps items={why.items} /></div>
        </div>
      </section>
      <Industries text={industries} />
      <CtaBand {...cta} shape="arch" />
    </>
  );
}
