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
    <section className="bg-[linear-gradient(#efefef_40%,var(--color-slate)_40%)]">
      <div className="mx-auto grid w-[80%] max-w-[1440px] items-center gap-6 rounded-[27px] bg-header px-6 py-8 text-center text-white md:grid-cols-2">
        <div data-reveal="left">
          <h2 className="pb-2.5 text-[36px] sm:text-[45px]">{seeker.title}</h2>
          <p className="pb-6">{seeker.text}</p>
          <LineButton href={seeker.button.href} on="black">{seeker.button.label}</LineButton>
        </div>
        <Image data-reveal="right" src="/images/staffing/job-seeker.png" alt="" width={440} height={252} className="mx-auto" />
      </div>
    </section>
  );
}

function StaffServices() {
  return (
    <section className="rounded-b-[55px] bg-slate pt-20 pb-14 text-white">
      <div className="mx-auto w-[80%] max-w-[1440px]">
        <SectionHeading light title={services.title} accent={services.accent} width="max-w-[900px]" />
        <div className="space-y-12 pt-6">
          {services.items.map((s, i) => (
            <div key={s.title} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
              <Image data-reveal={i % 2 ? "left" : "right"} src={s.image.src} alt="" width={s.image.width} height={s.image.height} sizes={`${s.image.width}px`} className={i % 2 ? "mx-auto lg:ml-0" : "mx-auto lg:order-last"} />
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
    <section className="bg-[#f5f5f5] py-14 lg:py-20">
      <div className="mx-auto w-[80%] max-w-[1160px]">
        <div className="text-center">
          <SectionHeading title={process.title} accent={process.accent} width="max-w-[900px]" />
          <p className="pb-2.5 font-heading text-lg font-bold">{process.note}</p>
          <p>{process.text}</p>
        </div>
        <ol className="relative mt-10 space-y-10 before:absolute before:top-3 before:bottom-0 before:left-[13px] before:w-0.5 before:bg-[#d4d4d4] lg:space-y-6 lg:before:left-1/2 lg:before:-translate-x-1/2">
          {process.steps.map((s, i) => (
            <li key={s.title} className={`relative pl-12 lg:w-1/2 ${i % 2 ? "lg:pr-[58px] lg:pl-0" : "lg:ml-[50%] lg:pl-[58px]"}`}>
              <span aria-hidden className={`absolute top-0 left-0 size-7 rounded-full border-4 border-brand bg-white ${i % 2 ? "lg:right-[-14px] lg:left-auto" : "lg:left-[-14px]"}`} />
              <div className="bg-[#f6f6f6] bg-[url(/images/brand/circuit-soft.png)] bg-[position:100%_50%] bg-no-repeat p-[30px] shadow-[2px_6px_8px_0_#d4d4d4]">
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
    <section className="bg-ink py-14 text-white">
      <div className="mx-auto w-[80%] max-w-[1440px]">
        <SectionHeading light title={benefits.title} accent={benefits.accent} text={benefits.text} width="max-w-[900px]" />
        <ul className="flex flex-wrap justify-center gap-9 pt-14">
          {benefits.items.map((b, i) => (
            <li key={b.title} className="w-full rounded transition duration-300 hover:-translate-y-[15px] hover:shadow-[2px_4px_12px_rgba(0,0,0,.3)] bg-white px-5 pt-5 pb-6 text-center text-ink sm:w-[calc(50%-18px)] lg:w-[calc(33.333%-24px)]">
              <Image data-reveal="left" src={`/images/staffing/benefit-${i + 1}.png`} alt="" width={116} height={116} className="icon-grow mx-auto mb-7" />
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
    <section className="bg-ink py-14 text-white">
      <div className="mx-auto grid w-[80%] max-w-[1440px] items-center gap-10 lg:grid-cols-2">
        <div data-reveal="left">
          <h2 className="pb-2.5 text-[34px] sm:text-[45px]">{hire.title} <span className="text-brand">{hire.accent}</span></h2>
          <p className="pb-4">{hire.text}</p>
          <p className="pb-5 text-2xl text-brand">{hire.question}</p>
          <CallUs />
        </div>
        <div data-reveal="grow" className="rounded-[20px] bg-paper p-5 text-ink">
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
      <MediaText {...intro} className="bg-[#efefef]" />
      <JobSeeker />
      <StaffServices />
      <Process />
      <Industries {...industries} />
      <Benefits />
      <Hire />
      <CtaBand {...cta} shape="roof" fill="var(--color-ink)" />
    </>
  );
}
