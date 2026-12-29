import Image from "next/image";
import { FaEnvelope } from "react-icons/fa6";
import { ArrowSteps } from "../components/ArrowSteps";
import { CtaBand } from "../components/CtaBand";
import { MediaText } from "../components/MediaText";
import { PageHero } from "../components/PageHero";
import { SectionHeading } from "../components/SectionHeading";
import { Services } from "../components/Services";
import { JobSearch } from "../jobs/JobSearch";
import { pageMetadata } from "../seo";
import { careersEmail } from "../site";
import { cta, hero, join, meta, noRole, steps, why } from "./content";

export const metadata = pageMetadata({ ...meta, path: "/careers/" });

function NoRole() {
  return (
    <section className="grid px-(--edge) py-14 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-20">
      <Image data-reveal="fade" src="/images/careers/no-role.png" alt="" width={645} height={660} sizes="(min-width: 1024px) 420px, 70vw" className="mx-auto w-[75%] max-w-[400px]" />
      <div data-reveal="rise" className="max-lg:pt-10">
        <h2 className="t1 pb-6">{noRole.title} <span className="block text-signal">{noRole.accent}</span></h2>
        <p className="max-w-[46ch] pb-8 text-lg text-soft">{noRole.text}</p>
        <div className="border-t border-ink/15 pt-5">
          <h3 className="flex items-center gap-3 pb-2 text-lg"><FaEnvelope aria-hidden className="text-signal" />Mail us at:</h3>
          <a href={`mailto:${careersEmail}`} className="t3 hover:text-signal">{careersEmail}</a>
        </div>
      </div>
    </section>
  );
}

export default function CareersPage() {
  return (
    <>
      <PageHero {...hero} />
      <JobSearch category="it" text="Search current IT openings by keyword, specialty or location — apply in one click." />
      <MediaText {...join} imageRight />
      <Services {...why} />
      <NoRole />
      <section className="bg-fog px-(--edge) py-14 lg:py-24">
        <SectionHeading title="How to" accent="Apply?" />
        <div className="pt-9"><ArrowSteps items={steps} /></div>
      </section>
      <CtaBand {...cta} />
    </>
  );
}
