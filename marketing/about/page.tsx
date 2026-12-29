import Image from "next/image";
import { ArrowSteps } from "../components/ArrowSteps";
import { CallUs } from "../components/CallUs";
import { Clients } from "../components/Clients";
import { CtaBand } from "../components/CtaBand";
import { LineButton } from "../components/LineButton";
import { MediaText } from "../components/MediaText";
import { PageHero } from "../components/PageHero";
import { SectionHeading } from "../components/SectionHeading";
import { pageMetadata } from "../seo";
import { about, cta, goals, hero, join, meta, unique, values } from "./content";

export const metadata = pageMetadata({ ...meta, path: "/about-us/" });

function Goals() {
  return (
    <section className="grid gap-4 bg-fog px-(--edge) pb-14 lg:grid-cols-2 lg:gap-8 lg:pb-24">
      {goals.map((g) => (
        <div key={g.title} data-reveal="rise" className="border border-ink/10 bg-white p-6 lg:p-10">
          <Image src={g.icon} alt="" width={118} height={118} className="w-[72px]" />
          <h2 className="t3 pt-6 pb-3">{g.title}</h2>
          <p className="text-lg text-soft">{g.text}</p>
        </div>
      ))}
    </section>
  );
}

function Unique() {
  return (
    <section className="px-(--edge) py-14 lg:py-24">
      <SectionHeading title={unique.title} accent={unique.accent} />
      <div className="grid gap-4 pt-9 sm:grid-cols-2 lg:gap-6 lg:pt-12">
        {unique.cards.map((c) => (
          <article key={c.title} data-reveal="rise" className="border border-ink/10 bg-white p-6 lg:p-8">
            <h3 className="t3 pb-3">{c.title}</h3>
            <p className="text-soft">{c.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Join() {
  return (
    <section className="grid bg-fog px-(--edge) py-16 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-20">
      <div data-reveal="rise">
        <h2 className="t1 pb-5">
          {join.title} <span className="block text-signal">{join.accent}</span>
        </h2>
        <p className="max-w-[52ch] pb-8 text-lg text-soft">{join.text}</p>
        <LineButton href={join.button.href} on="white">{join.button.label}</LineButton>
        <div className="pt-12"><CallUs /></div>
      </div>
      <Image data-reveal="fade" src="/images/about/join-us.png" alt="" width={400} height={300} className="mx-auto mt-12 w-full max-w-[460px] lg:mt-0" />
    </section>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHero {...hero} />
      <MediaText {...about} />
      <section className="bg-fog px-(--edge) py-14 lg:py-24">
        <SectionHeading title={values.title} accent={values.accent} text={values.text} />
        <div className="pt-9 lg:pt-12"><ArrowSteps items={values.items} /></div>
      </section>
      <Goals />
      <Unique />
      <Join />
      <Clients />
      <CtaBand {...cta} />
    </>
  );
}
