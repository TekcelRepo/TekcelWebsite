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
    <section className="pt-16 lg:pt-28">
      <div className="px-(--edge)">
        <ModernHeading eyebrow="Specialties We Staff" title="Qualified Professionals Across Four Core Specialties" text="From the bedside to the lab bench, we recruit for the roles that keep your facility running safely and smoothly." />
      </div>
      <ul className="grid sm:grid-cols-2 xl:grid-cols-4">
        {specialties.map((s) => (
          <li key={s.title} className="flex flex-col border-ink/25 sm:odd:border-r xl:border-r xl:last:border-r-0">
            <div className="relative aspect-square overflow-clip xl:aspect-[4/5]">
              <Image src={`/images/photos/healthcare-staffing-${s.photo}.jpg`} alt={s.alt} fill sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw" className="drift object-cover" />
            </div>
            <div className="flex grow flex-col items-start px-(--edge) py-9 sm:px-7">
              <h3 className="t3 flex items-center gap-3 pb-3"><s.icon aria-hidden className="size-6 shrink-0 text-signal" />{s.title}</h3>
              <p>{s.text}</p>
              <ul className="flex flex-wrap gap-x-1.5 gap-y-2 pt-5 pb-7">
                {s.tags.map((t) => <li key={t} className="bg-sky px-2.5 py-1 text-[15px] leading-[1.3]">{t}</li>)}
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
    <section className="grid bg-sky lg:grid-cols-2">
      <Photo src="/images/photos/healthcare-staffing-organizations.jpg" alt="Modern hospital building exterior at dusk" />
      <div className="px-(--edge) py-14 lg:py-24 lg:pl-16">
        <p className="pb-4 text-lg font-bold">Who We Serve</p>
        <h2 className="t2 pb-6">Organizations We Support</h2>
        <p className="max-w-[56ch] pb-8 text-lg">We partner with healthcare organizations of every size, from large health systems to specialty clinics.</p>
        <ul className="border-t-2 border-ink">
          {organizations.map((o) => (
            <li key={o.title} className="t3 flex items-center gap-4 border-b border-ink/30 py-4"><o.icon aria-hidden className="size-6 shrink-0 text-signal" />{o.title}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Compliance() {
  return (
    <section className="grid bg-fog lg:grid-cols-2">
      <div className="px-(--edge) py-14 lg:py-24 lg:pr-16">
        <Eyebrow>Compliance</Eyebrow>
        <h2 className="t2 pb-6">Healthcare Credentialing & Onboarding Support</h2>
        <p className="text-lg">We support your credentialing and onboarding process with standard verification checks, so professionals are ready when their assignment begins.</p>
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
        tone="bg-sky"
      />
      <Specialties />
      <Organizations />
      <section className="px-(--edge) py-16 lg:py-28">
        <ModernHeading eyebrow="Staffing Models" title="Flexible Staffing, Built Around Your Needs" text="Choose the engagement that fits your budget, timeline and patient volume. Mix models as your needs change." />
        <CardGrid items={models} cols={3} />
      </section>
      <Compliance />
      <section className="px-(--edge) py-16 lg:py-28">
        <ModernHeading eyebrow="How We Work" title="A Clear 7-Step Recruitment Process" text="A simple, predictable process that keeps you informed from the first call to the final day of the assignment." />
        <CardGrid items={steps} cols={4} />
      </section>
      <RedBand title="Ready to Get Started?" text="Whether you need talent or you are looking for your next assignment, we are ready to help.">
        <ul className="grid gap-x-14 pt-12 lg:grid-cols-2 lg:pt-20">
          {start.map((s) => (
            <li key={s.title} className="flex flex-col items-start border-t-2 border-white py-9">
              <h3 className="t2 pb-5"><s.icon aria-hidden className="mb-6 size-10" />{s.title}</h3>
              <p className="max-w-[50ch] pb-8 text-lg">{s.text}</p>
              <div className="mt-auto"><LineButton href={s.button.href} on="red" arrow>{s.button.label}</LineButton></div>
            </li>
          ))}
        </ul>
      </RedBand>
    </>
  );
}
