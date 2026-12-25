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
    <section className="bg-page py-16 lg:py-28">
      <div data-stagger className="mx-auto grid w-[88%] max-w-[1320px] gap-6 lg:grid-cols-2">
        {goals.map((g, i) => (
          <div key={g.title} className={`rounded-xl p-8 sm:p-12 ${i % 2 ? "bg-[linear-gradient(120deg,#c92815,#b3114f_60%,#5a22c0)] text-white" : "bg-deep"}`}>
            <span className="mb-8 flex size-24 items-center justify-center rounded-full bg-white">
              <Image src={g.icon} alt="" width={118} height={118} className="icon-grow w-14" />
            </span>
            <h2 className="pb-3 text-[32px]">{g.title}</h2>
            <p>{g.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Unique() {
  return (
    <section className="bg-alt py-16 lg:py-28">
      <div data-stagger className="mx-auto grid w-[88%] max-w-[1320px] gap-6 md:grid-cols-2 lg:grid-cols-3">
        <h2 className="self-center pb-4 text-[34px] sm:text-[50px]">
          {unique.title} <span className="glow-text">{unique.accent}</span>
        </h2>
        {unique.cards.map((c) => (
          <article key={c.title} className="card p-8">
            <h3 className="pb-3 text-[22px] before:mb-6 before:block before:h-1.5 before:w-12 before:rounded-full before:bg-brand">{c.title}</h3>
            <p className="text-muted">{c.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Join() {
  return (
    <section className="bg-page py-16 lg:py-28">
      <div className="mx-auto grid w-[80%] max-w-[1440px] items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <div data-reveal="left">
          <h2 className="pb-2.5 text-[34px] sm:text-[45px]">
            {join.title} <span className="block glow-text">{join.accent}</span>
          </h2>
          <p className="max-w-[560px] pb-5">{join.text}</p>
          <LineButton href={join.button.href} on="black">{join.button.label}</LineButton>
          <div className="pt-7"><CallUs /></div>
        </div>
        <div data-reveal="right" className="picture-frame">
          <Image src="/images/about/join-us.png" alt="" width={400} height={300} className="mx-auto w-full max-w-[460px]" />
        </div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHero {...hero} />
      <MediaText {...about} className="bg-alt" />
      <section className="bg-alt py-14 lg:py-20">
        <div className="mx-auto w-[80%] max-w-[1440px]">
          <SectionHeading title={values.title} accent={values.accent} text={values.text} width="max-w-[760px]" />
          <div className="pt-12"><ArrowSteps items={values.items} /></div>
        </div>
      </section>
      <Goals />
      <Unique />
      <Join />
      <Clients />
      <CtaBand {...cta} />
    </>
  );
}
