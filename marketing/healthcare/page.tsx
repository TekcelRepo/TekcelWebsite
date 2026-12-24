import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { LineButton } from "../components/LineButton";
import { CARD_LIFT, CardGrid, CheckList, Eyebrow, IconBox, ModernHeading, Note, Photo, RedBand, SplitHero, WIDE } from "../components/Modern";
import { pageMetadata } from "../seo";
import { checks, lead, meta, models, organizations, specialties, start, steps } from "./content";

export const metadata = pageMetadata({ ...meta, path: "/healthcare-staffing/" });

function Specialties() {
  return (
    <section className="bg-[#f6f5f3] py-16 lg:py-[100px]">
      <div className={WIDE}>
        <ModernHeading eyebrow="Specialties We Staff" title="Qualified Professionals Across Four Core Specialties" text="From the bedside to the lab bench, we recruit for the roles that keep your facility running safely and smoothly." />
        <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {specialties.map((s) => (
            <li key={s.title} className={`flex flex-col overflow-hidden rounded-[18px] border border-[#e7e9ee] bg-white ${CARD_LIFT}`}>
              <div className="relative h-[190px]">
                <Image src={`/images/photos/healthcare-staffing-${s.photo}.jpg`} alt={s.alt} fill sizes="(min-width: 1280px) 22vw, (min-width: 640px) 43vw, 86vw" className="object-cover" />
              </div>
              <div className="flex grow flex-col px-7 pb-[30px]">
                <IconBox icon={s.icon} className="relative -mt-8 box-content border-4 border-white" />
                <h3 className="pt-4 pb-2.5 text-[21px]">{s.title}</h3>
                <p className="text-[15.5px] leading-[1.65] text-[#4a505c]">{s.text}</p>
                <ul className="flex flex-wrap gap-2 pt-4 pb-6">
                  {s.tags.map((t) => <li key={t} className="rounded-full bg-[#f1f2f5] px-3 py-1.5 text-[13px] leading-[1.3] text-[#2b303a]">{t}</li>)}
                </ul>
                <Link href="/request-talent/" className="mt-auto inline-flex items-center gap-2 text-[15px] font-bold text-[#d42c18] hover:underline">{s.link}<FiArrowRight aria-hidden /></Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Organizations() {
  return (
    <section className="bg-[#0f1115] py-16 text-white lg:py-[100px]">
      <div className={`${WIDE} grid items-center gap-12 lg:grid-cols-2 lg:gap-[60px]`}>
        <Photo src="/images/photos/healthcare-staffing-organizations.jpg" alt="Modern hospital building exterior at dusk" />
        <div>
          <Eyebrow>Who We Serve</Eyebrow>
          <h2 className="pb-3 text-[32px] font-extrabold sm:text-[44px]">Organizations We Support</h2>
          <p className="pb-6 text-lg text-mist">We partner with healthcare organizations of every size, from large health systems to specialty clinics.</p>
          <ul className="grid gap-3.5 sm:grid-cols-2">
            {organizations.map((o) => (
              <li key={o.title} className="flex items-center gap-4 rounded-[14px] border border-white/12 bg-white/5 p-4 text-[15px] font-bold">
                <span aria-hidden className="flex size-11 shrink-0 items-center justify-center rounded-[10px] bg-brand/18 text-xl text-brand"><o.icon /></span>
                {o.title}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Compliance() {
  return (
    <section className="bg-white py-16 lg:py-[100px]">
      <div className={`${WIDE} grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-[60px]`}>
        <div>
          <Eyebrow>Compliance</Eyebrow>
          <h2 className="pb-3 text-[32px] leading-[1.15] font-extrabold sm:text-[44px]">Healthcare Credentialing & Onboarding Support</h2>
          <p className="text-lg text-[#4a505c]">We support your credentialing and onboarding process with standard verification checks, so professionals are ready when their assignment begins.</p>
          <CheckList items={checks} />
          <Note>Requirements may vary depending on facility, assignment, profession, state, and client requirements.</Note>
        </div>
        <Photo src="/images/photos/healthcare-staffing-compliance.jpg" alt="Healthcare administrator reviewing a credentialing folder and ID badge" />
      </div>
    </section>
  );
}

export default function HealthcarePage() {
  return (
    <>
      <SplitHero
        eyebrow="Healthcare Staffing Division"
        title="US Healthcare Staffing Solutions"
        sub="Connecting Healthcare Organizations With Professionals Who Make a Difference"
        text={lead}
        buttons={start.map((s) => s.button)}
        trust={["Hospitals, clinics and care facilities", "Contract, travel and permanent roles", "Credentialing and onboarding support"]}
        image="/images/photos/healthcare-staffing-hero.jpg"
        alt="Diverse team of healthcare professionals walking together in a hospital corridor"
      />
      <Specialties />
      <section className="bg-white py-16 lg:py-[100px]">
        <div className={WIDE}>
          <ModernHeading eyebrow="Staffing Models" title="Flexible Staffing, Built Around Your Needs" text="Choose the engagement that fits your budget, timeline and patient volume. Mix models as your needs change." />
          <CardGrid items={models} cols={3} />
        </div>
      </section>
      <Organizations />
      <section className="bg-[#f6f5f3] py-16 lg:py-[100px]">
        <div className={WIDE}>
          <ModernHeading eyebrow="How We Work" title="A Clear 7-Step Recruitment Process" text="A simple, predictable process that keeps you informed from the first call to the final day of the assignment." />
          <CardGrid items={steps} cols={4} />
        </div>
      </section>
      <Compliance />
      <RedBand title="Ready to Get Started?" text="Whether you need talent or you are looking for your next assignment, we are ready to help.">
        <ul className="grid gap-7 pt-10 text-left text-ink lg:grid-cols-2">
          {start.map((s) => (
            <li key={s.title} className={`rounded-[18px] bg-white px-7 py-9 sm:px-10 sm:py-11 ${CARD_LIFT}`}>
              <IconBox icon={s.icon} className="mb-5" />
              <h3 className="pb-2.5 text-[26px] sm:text-[32px]">{s.title}</h3>
              <p className="pb-7 text-[15.5px] text-[#4a505c]">{s.text}</p>
              <LineButton href={s.button.href} on="white" arrow>{s.button.label}</LineButton>
            </li>
          ))}
        </ul>
      </RedBand>
    </>
  );
}
