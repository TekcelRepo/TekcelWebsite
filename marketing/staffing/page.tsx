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
    <section className="grid gap-9 bg-fog px-(--edge) py-14 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-20">
      <div data-reveal="rise">
        <h2 className="t1 pb-5">{seeker.title}</h2>
        <p className="pb-8 text-lg text-soft">{seeker.text}</p>
        <LineButton href={seeker.button.href} on="white">{seeker.button.label}</LineButton>
      </div>
      <Image data-reveal="fade" src="/images/staffing/job-seeker.png" alt="" width={440} height={252} className="mx-auto w-full max-w-[520px]" />
    </section>
  );
}

function StaffServices() {
  return (
    <section className="bg-fog px-(--edge) py-14 lg:py-24">
      <SectionHeading title={services.title} accent={services.accent} className="pb-9 lg:pb-12" />
      <div className="grid gap-4 lg:gap-6">
        {services.items.map((s, i) => (
          <article key={s.title} data-reveal="rise" className="grid border border-ink/10 bg-white lg:grid-cols-2 lg:items-center">
            <div className={`flex items-center justify-center p-6 lg:p-10 ${i % 2 ? "" : "lg:order-last"}`}>
              <Image src={s.image.src} alt="" width={s.image.width} height={s.image.height} sizes={`${s.image.width}px`} />
            </div>
            <div className="p-6 lg:p-10">
              <h3 className="t2 pb-4">{s.title}</h3>
              <p className="pb-5 text-soft">{s.text}</p>
              <ul className="border-t border-ink/15">
                {s.list.map((l) => (
                  <li key={l} className="flex items-center gap-3 border-b border-ink/15 py-2.5"><Image src="/images/brand/bullet.png" alt="" width={29} height={30} unoptimized className="h-6 w-auto" />{l}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
      <div className="pt-9 lg:pt-12"><LineButton href={services.button.href} on="white">{services.button.label}</LineButton></div>
    </section>
  );
}

function Process() {
  return (
    <section className="grid gap-x-16 gap-y-12 px-(--edge) py-14 lg:grid-cols-2 lg:py-24">
      <div className="self-start lg:sticky lg:top-32">
        <h2 className="t2 pb-5">{process.title} <span className="text-signal">{process.accent}</span></h2>
        <p className="pb-2.5 font-heading text-lg font-bold">{process.note}</p>
        <p className="max-w-[48ch] pb-8">{process.text}</p>
        <LineButton href={process.button.href} on="white">{process.button.label}</LineButton>
      </div>
      <ol>
        {process.steps.map((s, i) => (
          <li key={s.title} data-reveal="rise" className="grid grid-cols-[auto_1fr] gap-x-7 border-b border-ink/15 py-6 first:pt-0">
            <span aria-hidden className="t2 min-w-[.7em] leading-none! text-signal">{i + 1}</span>
            <div>
              <h3 className="t3 pb-2.5">{s.title}</h3>
              <p className="text-soft">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Benefits() {
  return (
    <section className="bg-fog px-(--edge) py-14 lg:py-24">
      <SectionHeading title={benefits.title} accent={benefits.accent} text={benefits.text} />
      <ul className="mt-9 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-6">
        {benefits.items.map((b, i) => (
          <li key={b.title} data-reveal="rise" data-reveal-delay={(i % 3) * 90} className="border border-ink/10 bg-white p-6 lg:p-8">
            <Image src={`/images/staffing/benefit-${i + 1}.png`} alt="" width={116} height={116} className="size-[72px]" />
            <div className="pt-5">
              <h3 className="t3 pb-2">{b.title}</h3>
              <p className="text-soft">{b.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Hire() {
  return (
    <section className="grid gap-14 px-(--edge) py-14 lg:py-24 lg:grid-cols-2 lg:gap-16">
      <div>
        <h2 className="t1 pb-6">{hire.title} <span className="text-signal">{hire.accent}</span></h2>
        <p className="max-w-[54ch] pb-8 text-lg text-soft">{hire.text}</p>
        <p className="t3 pb-5 text-signal">{hire.question}</p>
        <CallUs />
      </div>
      <div className="bg-fog p-6 sm:p-10">
        <InquiryForm id="staffing" title={hire.formTitle}>
          Job seeker? Visit our <Link href="/careers/" className="underline">Careers page</Link>.
        </InquiryForm>
      </div>
    </section>
  );
}

export default function StaffingPage() {
  return (
    <>
      <PageHero {...hero} />
      <MediaText {...intro} imageRight />
      <StaffServices />
      <Process />
      <JobSeeker />
      <Industries {...industries} />
      <Benefits />
      <Hire />
      <CtaBand {...cta} />
    </>
  );
}
