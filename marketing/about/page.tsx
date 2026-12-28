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
    <section className="grid lg:grid-cols-2">
      {goals.map((g, i) => (
        <div key={g.title} className={`px-(--edge) py-14 lg:py-24 ${i ? "bg-sky lg:pl-14" : "bg-petal lg:pr-14"}`}>
          <Image src={g.icon} alt="" width={118} height={118} className="w-20" />
          <h2 className="pt-10 pb-4 text-xl">{g.title}</h2>
          <p data-reveal="rise" className="t3 text-[clamp(1.5rem,2.6vw,2.6rem)]!">{g.text}</p>
        </div>
      ))}
    </section>
  );
}

function Unique() {
  return (
    <section className="grid gap-x-14 gap-y-10 px-(--edge) py-16 lg:grid-cols-[5fr_7fr] lg:py-28">
      <h2 className="t1 self-start lg:sticky lg:top-32">
        {unique.title} <span className="text-signal">{unique.accent}</span>
      </h2>
      <div className="border-t-2 border-ink">
        {unique.cards.map((c) => (
          <article key={c.title} data-reveal="rise" className="border-b border-ink/25 py-8 lg:py-10">
            <h3 className="t3 pb-3">{c.title}</h3>
            <p className="max-w-[64ch]">{c.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Join() {
  return (
    <section className="grid bg-sky px-(--edge) py-16 lg:grid-cols-[7fr_5fr] lg:items-center lg:gap-16 lg:py-24">
      <div data-reveal="rise">
        <h2 className="t1 pb-7">
          {join.title} <span className="block text-signal">{join.accent}</span>
        </h2>
        <p className="max-w-[52ch] pb-8 text-lg">{join.text}</p>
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
      <section className="px-(--edge) py-16 lg:py-28">
        <SectionHeading title={values.title} accent={values.accent} text={values.text} />
        <div className="pt-12 lg:pt-16"><ArrowSteps items={values.items} /></div>
      </section>
      <Goals />
      <Unique />
      <Join />
      <Clients />
      <CtaBand {...cta} />
    </>
  );
}
