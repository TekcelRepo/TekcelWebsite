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
    <section className="grid bg-sky lg:grid-cols-2 lg:items-end">
      <Image data-reveal="fade" src="/images/careers/no-role.png" alt="" width={645} height={660} sizes="(min-width: 1024px) 420px, 70vw" className="mx-auto w-[75%] max-w-[420px] pt-12" />
      <div data-reveal="rise" className="self-center px-(--edge) py-14 lg:pl-0">
        <h2 className="t1 pb-6">{noRole.title} <span className="block text-signal">{noRole.accent}</span></h2>
        <p className="max-w-[46ch] pb-8 text-lg">{noRole.text}</p>
        <div className="border-t-2 border-ink pt-5">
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
      <section className="px-(--edge) py-16 lg:py-28">
        <SectionHeading title="How to" accent="Apply?" />
        <div className="pt-12"><ArrowSteps items={steps} /></div>
      </section>
      <CtaBand {...cta} />
    </>
  );
}
