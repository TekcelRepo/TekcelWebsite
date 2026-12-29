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
    <section className="px-(--edge) py-14 lg:py-24">
      <SectionHeading title={expertise.title} accent={expertise.accent} className="pb-9 lg:pb-12" />
      <div className="grid gap-4 lg:gap-6">
        {expertise.cards.map((c) => (
          <article key={c.id} id={c.id} className="grid gap-x-16 gap-y-7 border border-ink/10 bg-white p-6 lg:grid-cols-2 lg:p-10">
            <div data-reveal="rise">
              <h3 className="t2 pb-4">{c.title}</h3>
              <p className="text-lg text-soft">{c.text}</p>
            </div>
            <div data-reveal="rise">
              <p className="t3 border-b border-ink/15 pb-3">{c.listTitle}</p>
              <ul className="pb-7">
                {c.list.map((l) => <li key={l} className="border-b border-ink/15 py-2.5">{l}</li>)}
              </ul>
              {c.note && <p className="pb-7">{c.note}</p>}
              <LineButton href={expertise.button.href} on="white">{expertise.button.label}</LineButton>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function ProfessionalPage() {
  return (
    <>
      <PageHero logo="professional" {...hero} />
      <MediaText {...intro} />
      <Services {...services} />
      <Expertise />
      <section className="bg-fog px-(--edge) py-14 lg:py-24">
        <SectionHeading title={why.title} accent={why.accent} />
        <div className="pt-9 lg:pt-12"><ArrowSteps items={why.items} /></div>
      </section>
      <Industries text={industries} />
      <CtaBand {...cta} />
    </>
  );
}
