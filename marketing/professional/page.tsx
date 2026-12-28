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
    <section className="pt-16 lg:pt-28">
      <SectionHeading title={expertise.title} accent={expertise.accent} className="px-(--edge) pb-12 lg:pb-16" />
      {expertise.cards.map((c, i) => (
        <article key={c.id} id={c.id} className={`grid scroll-mt-[72px] gap-x-16 gap-y-8 px-(--edge) py-14 lg:grid-cols-[7fr_5fr] lg:py-20 xl:scroll-mt-[88px] ${["bg-petal", "bg-fog", "bg-sky", "bg-petal"][i % 4]}`}>
          <div data-reveal="rise">
            <h3 className="t1 pb-7">{c.title}</h3>
            <p className="max-w-[54ch] text-lg">{c.text}</p>
          </div>
          <div data-reveal="rise">
            <p className="t3 border-b-2 border-ink pb-4">{c.listTitle}</p>
            <ul className="pb-7">
              {c.list.map((l) => <li key={l} className="border-b border-ink/25 py-3">{l}</li>)}
            </ul>
            {c.note && <p className="pb-7">{c.note}</p>}
            <LineButton href={expertise.button.href} on="white">{expertise.button.label}</LineButton>
          </div>
        </article>
      ))}
    </section>
  );
}

export default function ProfessionalPage() {
  return (
    <>
      <PageHero logo="professional" {...hero} />
      <MediaText {...intro} tone="bg-sky" />
      <Services {...services} />
      <Expertise />
      <section className="px-(--edge) py-16 lg:py-28">
        <SectionHeading title={why.title} accent={why.accent} />
        <div className="pt-12 lg:pt-16"><ArrowSteps items={why.items} /></div>
      </section>
      <Industries text={industries} />
      <CtaBand {...cta} />
    </>
  );
}
