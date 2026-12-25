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
    <section className="bg-page py-14 lg:py-20">
      <div className="mx-auto w-[88%] max-w-[1320px]">
        <SectionHeading title={expertise.title} accent={expertise.accent} width="max-w-[640px]" />
        <div data-stagger className="space-y-6 pt-10">
          {expertise.cards.map((c, i) => (
            <article key={c.id} id={c.id} className={`grid scroll-mt-28 gap-8 rounded-xl p-8 sm:p-12 lg:grid-cols-[3fr_2fr] lg:gap-14 ${i % 2 ? "bg-[linear-gradient(120deg,#c92815,#b3114f_60%,#5a22c0)] text-white" : "bg-deep"}`}>
              <div>
                <h3 className="pb-6 text-[34px] leading-[1.1] sm:text-5xl xl:text-[60px]">{c.title}</h3>
                <p className="max-w-[500px]">{c.text}</p>
              </div>
              <div>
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
      <MediaText {...intro} className="bg-alt" />
      <Services {...services} />
      <Expertise />
      <section className="bg-alt py-16 lg:py-28">
        <div className="mx-auto w-[88%] max-w-[1320px]">
          <SectionHeading light title={why.title} accent={why.accent} width="max-w-[900px]" />
          <div className="pt-8"><ArrowSteps items={why.items} /></div>
        </div>
      </section>
      <Industries text={industries} />
      <CtaBand {...cta} />
    </>
  );
}
