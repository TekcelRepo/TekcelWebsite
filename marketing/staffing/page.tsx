import Image from "next/image";
import Link from "next/link";
import { CallUs } from "../components/CallUs";
import { CtaBand } from "../components/CtaBand";
import { Industries } from "../components/Industries";
import { LineButton } from "../components/LineButton";
import { MediaText } from "../components/MediaText";
import { PageHero } from "../components/PageHero";
import { SectionHeading } from "../components/SectionHeading";
import { InquiryForm } from "../forms/InquiryForm";
import { pageMetadata } from "../seo";
import { benefits, cta, hero, hire, industries, intro, meta, process, seeker, services } from "./content";

export const metadata = pageMetadata({ ...meta, path: "/staff-augmentation/" });

function JobSeeker() {
  return (
    <section className="bg-page py-10">
      <div className="mx-auto grid w-[88%] max-w-[1320px] items-center gap-6 rounded-[40px] bg-deep px-[5%] py-12 md:grid-cols-2">
        <div data-reveal="left">
          <h2 className="pb-2.5 text-[36px] sm:text-[45px]">{seeker.title}</h2>
          <p className="pb-6">{seeker.text}</p>
          <LineButton href={seeker.button.href} on="black">{seeker.button.label}</LineButton>
        </div>
        <Image data-reveal="right" src="/images/stock/staffing-job-seeker.jpg" alt="Smiling job seeker at a laptop" width={1280} height={960} sizes="(min-width: 1024px) 44vw, 88vw" className="aspect-[16/10] w-full rounded-[28px] object-cover" />
      </div>
    </section>
  );
}

function StaffServices() {
  return (
    <section className="bg-page py-16 lg:py-24">
      <div className="mx-auto w-[88%] max-w-[1320px]">
        <SectionHeading light title={services.title} accent={services.accent} width="max-w-[900px]" />
        <div className="space-y-16 pt-12">
          {services.items.map((s, i) => (
            <div key={s.title} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
              <div data-reveal={i % 2 ? "left" : "right"} className={i % 2 ? "" : "lg:order-last"}><Image src={s.image.src} alt={s.image.alt} width={s.image.width} height={s.image.height} sizes="(min-width: 1024px) 44vw, 88vw" className="aspect-[3/2] w-full rounded-[36px] object-cover" /></div>
              <div data-reveal={i % 2 ? "right" : "left"}>
                <h3 className="pb-2.5 text-[22px]">{s.title}</h3>
                <p className="pb-5">{s.text}</p>
                <ul className="space-y-2.5">
                  {s.list.map((l) => (
                    <li key={l} className="flex gap-2"><Image src="/images/brand/bullet.png" alt="" width={29} height={30} unoptimized className="mt-0.5 h-6 w-auto" />{l}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
        <div className="pt-10 text-center"><LineButton href={services.button.href} on="black">{services.button.label}</LineButton></div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="bg-alt py-14 lg:py-20">
      <div className="mx-auto w-[80%] max-w-[1160px]">
        <div className="text-center">
          <SectionHeading title={process.title} accent={process.accent} width="max-w-[900px]" />
          <p className="pb-2.5 font-heading text-lg font-bold">{process.note}</p>
          <p>{process.text}</p>
        </div>
        <ol className="relative mt-10 space-y-10 before:absolute before:top-3 before:bottom-0 before:left-[13px] before:w-0.5 before:bg-line lg:space-y-6 lg:before:left-1/2 lg:before:-translate-x-1/2">
          {process.steps.map((s, i) => (
            <li key={s.title} className={`relative pl-12 lg:w-1/2 ${i % 2 ? "lg:pr-[58px] lg:pl-0" : "lg:ml-[50%] lg:pl-[58px]"}`}>
              <span aria-hidden className={`absolute top-0 left-0 size-7 rounded-full border-4 border-brand bg-card ${i % 2 ? "lg:right-[-14px] lg:left-auto" : "lg:left-[-14px]"}`} />
              <div className="card p-7">
                <h3 className="pb-2.5 text-lg">{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="pt-14 text-center"><LineButton href={process.button.href} on="white">{process.button.label}</LineButton></div>
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section className="bg-alt py-16 lg:py-28">
      <div className="mx-auto w-[88%] max-w-[1320px]">
        <SectionHeading light title={benefits.title} accent={benefits.accent} text={benefits.text} width="max-w-[900px]" />
        <ul data-stagger className="flex flex-wrap justify-center gap-6 pt-12">
          {benefits.items.map((b, i) => (
            <li key={b.title} className="card w-full p-8 sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
              <Image src={`/images/staffing/benefit-${i + 1}.png`} alt="" width={116} height={116} className="icon-grow mb-5 w-[88px]" />
              <h3 className="pb-2.5 text-lg">{b.title}</h3>
              <p>{b.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Hire() {
  return (
    <section className="bg-deep py-16 lg:py-28">
      <div className="mx-auto grid w-[88%] max-w-[1320px] items-center gap-10 lg:grid-cols-2">
        <div data-reveal="left">
          <h2 className="pb-2.5 text-[34px] sm:text-[45px]">{hire.title} <span className="text-brand">{hire.accent}</span></h2>
          <p className="pb-4">{hire.text}</p>
          <p className="pb-5 text-2xl font-semibold text-accent">{hire.question}</p>
          <CallUs />
        </div>
        <div data-reveal="grow" className="rounded-[32px] bg-card p-6 text-fg sm:p-10">
          <InquiryForm id="staffing" title={hire.formTitle}>
            Job seeker? Visit our <Link href="/careers/" className="underline">Careers page</Link>.
          </InquiryForm>
        </div>
      </div>
    </section>
  );
}

export default function StaffingPage() {
  return (
    <>
      <PageHero {...hero} />
      <MediaText {...intro} className="bg-alt" />
      <JobSeeker />
      <StaffServices />
      <Process />
      <Industries {...industries} />
      <Benefits />
      <Hire />
      <CtaBand {...cta} />
    </>
  );
}
