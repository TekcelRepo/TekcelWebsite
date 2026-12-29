import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { LineButton } from "../components/LineButton";
import { CardGrid, CheckList, Eyebrow, ModernHeading, Note, Photo, RedBand, SplitHero } from "../components/Modern";
import { pageMetadata } from "../seo";
import { checks, lead, meta, models, organizations, specialties, start, steps } from "./content";

export const metadata = pageMetadata({ ...meta, path: "/healthcare-staffing/" });

function Specialties() {
  return (
    <section className="px-(--edge) py-14 lg:py-24">
      <div>
        <ModernHeading eyebrow="Specialties We Staff" title="Qualified Professionals Across Four Core Specialties" text="From the bedside to the lab bench, we recruit for the roles that keep your facility running safely and smoothly." />
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:gap-6 xl:grid-cols-4">
        {specialties.map((s) => (
          <li key={s.title} className="flex flex-col border border-ink/10 bg-white">
            <div className="relative aspect-[4/3] overflow-clip">
              <Image src={`/images/photos/healthcare-staffing-${s.photo}.jpg`} alt={s.alt} fill sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover object-[50%_25%]" />
            </div>
            <div className="flex grow flex-col items-start p-6">
              <h3 className="t3 flex items-center gap-3 pb-3"><s.icon aria-hidden className="size-6 shrink-0 text-signal" />{s.title}</h3>
              <p className="text-soft">{s.text}</p>
              <ul className="flex flex-wrap gap-x-1.5 gap-y-2 pt-5 pb-7">
                {s.tags.map((t) => <li key={t} className="bg-fog px-2.5 py-1 text-[15px] leading-[1.3]">{t}</li>)}
              </ul>
              <Link href="/request-talent/" className="mt-auto inline-flex items-center gap-2 font-bold text-signal hover:underline">{s.link}<FiArrowRight aria-hidden /></Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Organizations() {
  return (
    <section className="grid gap-10 bg-fog px-(--edge) py-14 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-24">
      <Photo src="/images/photos/healthcare-staffing-organizations.jpg" alt="Modern hospital building exterior at dusk" />
      <div>
        <Eyebrow>Who We Serve</Eyebrow>
        <h2 className="t2 pb-6">Organizations We Support</h2>
        <p className="pb-6 text-lg text-soft">We partner with healthcare organizations of every size, from large health systems to specialty clinics.</p>
        <ul className="border-t border-ink/15">
          {organizations.map((o) => (
            <li key={o.title} className="flex items-center gap-4 border-b border-ink/15 py-3 text-lg font-medium"><o.icon aria-hidden className="size-6 shrink-0 text-signal" />{o.title}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Compliance() {
  return (
    <section className="grid gap-10 bg-fog px-(--edge) py-14 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-24">
      <div>
        <Eyebrow>Compliance</Eyebrow>
        <h2 className="t2 pb-6">Healthcare Credentialing & Onboarding Support</h2>
        <p className="text-lg text-soft">We support your credentialing and onboarding process with standard verification checks, so professionals are ready when their assignment begins.</p>
        <CheckList items={checks} />
        <Note>Requirements may vary depending on facility, assignment, profession, state, and client requirements.</Note>
      </div>
      <Photo src="/images/photos/healthcare-staffing-compliance.jpg" alt="Healthcare administrator reviewing a credentialing folder and ID badge" />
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
      <Organizations />
      <section className="px-(--edge) py-14 lg:py-24">
        <ModernHeading eyebrow="Staffing Models" title="Flexible Staffing, Built Around Your Needs" text="Choose the engagement that fits your budget, timeline and patient volume. Mix models as your needs change." />
        <CardGrid items={models} cols={3} />
      </section>
      <Compliance />
      <section className="px-(--edge) py-14 lg:py-24">
        <ModernHeading eyebrow="How We Work" title="A Clear 7-Step Recruitment Process" text="A simple, predictable process that keeps you informed from the first call to the final day of the assignment." />
        <CardGrid items={steps} cols={4} />
      </section>
      <RedBand title="Ready to Get Started?" text="Whether you need talent or you are looking for your next assignment, we are ready to help.">
        <ul className="grid gap-x-14 gap-y-4 pt-9 lg:grid-cols-2 lg:pt-12">
          {start.map((s) => (
            <li key={s.title} className="flex flex-col items-start border-t border-white/50 py-7">
              <h3 className="t3 pb-3"><s.icon aria-hidden className="mb-4 size-9" />{s.title}</h3>
              <p className="max-w-[50ch] pb-7 text-lg">{s.text}</p>
              <div className="mt-auto"><LineButton href={s.button.href} on="red" arrow>{s.button.label}</LineButton></div>
            </li>
          ))}
        </ul>
      </RedBand>
    </>
  );
}
