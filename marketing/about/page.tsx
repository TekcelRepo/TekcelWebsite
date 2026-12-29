import Image from "next/image";
import { ArrowSteps } from "../components/ArrowSteps";
import { CallUs } from "../components/CallUs";
import { Clients } from "../components/Clients";
import { CtaBand } from "../components/CtaBand";
import { LineButton } from "../components/LineButton";
import { MediaText } from "../components/MediaText";
import { PageHero } from "../components/PageHero";
import { SampleTag } from "../components/SampleTag";
import { SectionHeading } from "../components/SectionHeading";
import { Healthcare } from "../home/sections/Healthcare";
import { leaders } from "../sample";
import { pageMetadata } from "../seo";
import { about, cta, goals, hero, join, meta, unique, values } from "./content";

export const metadata = pageMetadata({ ...meta, path: "/about-us/" });

function Goals() {
  return (
    <section className="bg-page py-16 lg:py-28">
      <div data-stagger className="mx-auto grid w-[88%] max-w-[1320px] gap-6 lg:grid-cols-2">
        {goals.map((g, i) => (
          <div key={g.title} className={`rounded-[36px] p-8 sm:p-12 ${i % 2 ? "bg-solid text-white" : "bg-deep"}`}>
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
      <div className="mx-auto w-[88%] max-w-[1320px]">
        <SectionHeading title={unique.title} accent={unique.accent} />
        <div data-stagger className="grid gap-6 pt-8 md:grid-cols-2">
          {unique.cards.map((c) => (
            <article key={c.title} className="card p-8 sm:p-10">
              <h3 className="pb-3 text-[22px] before:mb-6 before:block before:h-1.5 before:w-12 before:rounded-full before:bg-brand">{c.title}</h3>
              <p className="text-muted">{c.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Leadership() {
  return (
    <section className="bg-page py-16 lg:py-24">
      <div className="mx-auto w-[88%] max-w-[1320px]">
        <SampleTag />
        <SectionHeading title="Our" accent="Leadership" text="The people who lead Tekcel and stand behind every project and placement." />
        <ul data-stagger className="grid gap-6 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          {leaders.map((l) => (
            <li key={l.role} className="card overflow-hidden">
              <div aria-hidden className="flex aspect-[16/10] items-end sm:aspect-square justify-center overflow-hidden bg-deep text-[#b3c1dd]">
                <svg viewBox="0 0 200 200" className="size-full" fill="currentColor"><circle cx="100" cy="82" r="36" /><path d="M28 200c0-44 30-68 72-68s72 24 72 68z" /></svg>
              </div>
              <div className="p-6">
                <h3 className="text-xl">Full Name</h3>
                <p className="pt-1 pb-3 font-semibold text-accent">{l.role}</p>
                <p className="text-base text-muted">{l.text}</p>
              </div>
            </li>
          ))}
        </ul>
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
            {join.title} <span className="block text-brand">{join.accent}</span>
          </h2>
          <p className="max-w-[560px] pb-5">{join.text}</p>
          <LineButton href={join.button.href} on="black">{join.button.label}</LineButton>
          <div className="pt-7"><CallUs /></div>
        </div>
        <div data-reveal="right">
          <Image src="/images/stock/about-join.jpg" alt="Young colleagues working together at a laptop" width={1280} height={960} sizes="(min-width: 1024px) 44vw, 88vw" className="aspect-[4/3] w-full rounded-[36px] object-cover" />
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
      <Healthcare />
      <Leadership />
      <Unique />
      <Join />
      <Clients />
      <CtaBand {...cta} />
    </>
  );
}
