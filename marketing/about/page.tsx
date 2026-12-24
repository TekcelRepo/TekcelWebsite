import Image from "next/image";
import { ArrowSteps } from "../components/ArrowSteps";
import { CallUs } from "../components/CallUs";
import { Clients } from "../components/Clients";
import { CtaBand } from "../components/CtaBand";
import { Divider } from "../components/Divider";
import { LineButton } from "../components/LineButton";
import { MediaText } from "../components/MediaText";
import { PageHero } from "../components/PageHero";
import { SectionHeading } from "../components/SectionHeading";
import { pageMetadata } from "../seo";
import { about, cta, goals, hero, join, meta, unique, values } from "./content";

export const metadata = pageMetadata({ ...meta, path: "/about-us/" });

function Goals() {
  return (
    <section className="bg-white bg-[url(/images/brand/pattern-red.png)] bg-[position:100%_100%] bg-no-repeat py-24">
      <div className="mx-auto grid w-[80%] max-w-[1440px] gap-20 lg:grid-cols-2 lg:gap-[92px]">
        {goals.map((g) => (
          <div key={g.title} className="relative bg-brand bg-[url(/images/brand/circuit.png)] bg-[length:49%_40%] bg-[position:100%_0] bg-no-repeat px-[30px] pt-[130px] pb-12 text-right text-white">
            <span className="absolute -top-5 -left-5 flex size-[116px] items-center justify-center rounded-full border-[18px] border-brand bg-white">
              <Image src={g.icon} alt="" width={118} height={118} className="icon-grow w-14" />
            </span>
            <h2 className="pb-2.5 text-2xl">{g.title}</h2>
            <p>{g.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Unique() {
  return (
    <section className="relative bg-paper py-16 lg:py-24">
      <Divider shape="chevron" className="top-0 h-[400px]" />
      <div className="relative mx-auto grid w-[80%] max-w-[1440px] gap-[30px] md:grid-cols-2 lg:grid-cols-3 lg:gap-x-9">
        <h2 data-reveal="left" className="self-center pb-4 text-[34px] sm:text-[45px]">
          {unique.title} <span className="text-brand">{unique.accent}</span>
        </h2>
        {unique.cards.map((c, i) => (
          <article key={c.title} data-reveal="left" className={`rounded-tl-[20px] rounded-br-[20px] transition-[border-radius] duration-300 hover:rounded-tl-none hover:rounded-tr-[20px] hover:rounded-br-none hover:rounded-bl-[20px] px-[30px] py-8 text-white ${i % 2 ? "bg-ink" : "bg-brand"}`}>
            <h3 className={`relative mb-5 pb-3 text-[22px] after:absolute after:bottom-0 after:left-0 after:h-1 after:w-[60px] ${i % 2 ? "after:bg-brand" : "after:bg-white"}`}>{c.title}</h3>
            <p>{c.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Join() {
  return (
    <section className="bg-ink py-14 text-white lg:bg-[linear-gradient(90deg,var(--color-ink)_59%,var(--color-paper)_59%)] lg:py-20">
      <div className="mx-auto grid w-[80%] max-w-[1440px] items-center gap-10 lg:grid-cols-2">
        <div data-reveal="left">
          <h2 className="pb-2.5 text-[34px] sm:text-[45px]">
            {join.title} <span className="block text-brand">{join.accent}</span>
          </h2>
          <p className="max-w-[560px] pb-5">{join.text}</p>
          <LineButton href={join.button.href} on="black">{join.button.label}</LineButton>
          <div className="pt-7"><CallUs /></div>
        </div>
        <div data-reveal="right" className="rounded-2xl bg-paper p-4 lg:bg-transparent lg:p-0">
          <Image src="/images/about/join-us.png" alt="" width={400} height={300} className="mx-auto w-full max-w-[420px] lg:mr-6" />
        </div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHero {...hero} />
      <MediaText {...about} className="bg-[#f8f8f8] bg-[url(/images/brand/pattern-squares.png)] bg-no-repeat" />
      <section className="bg-[#f0eeee] py-14 lg:py-20">
        <div className="mx-auto w-[80%] max-w-[1440px]">
          <SectionHeading title={values.title} accent={values.accent} text={values.text} width="max-w-[760px]" />
          <div className="pt-12"><ArrowSteps items={values.items} /></div>
        </div>
      </section>
      <Goals />
      <Unique />
      <Join />
      <Clients />
      <CtaBand {...cta} shape="peak" />
    </>
  );
}
