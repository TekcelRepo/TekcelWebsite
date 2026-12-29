import Image from "next/image";
import { FiMail } from "react-icons/fi";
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
    <section className="bg-page py-10">
      <div className="mx-auto grid w-[92%] max-w-[1400px] items-end gap-6 rounded-[40px] bg-deep px-[5%] lg:grid-cols-[1fr_1.6fr]">
        <Image data-reveal="right" src="/images/stock/careers-no-role.jpg" alt="Smiling woman working on a laptop" width={1280} height={960} sizes="(min-width: 1024px) 44vw, 88vw" className="aspect-[4/3] w-full my-8 rounded-[28px] lg:my-12 object-cover" />
        <div data-reveal="left" className="self-center py-14">
          <h2 className="pb-2.5 text-[34px] sm:text-[45px]">{noRole.title} <span className="block text-brand">{noRole.accent}</span></h2>
          <p className="pb-6">{noRole.text}</p>
          <div className="flex gap-4">
            <FiMail aria-hidden className="mt-1 size-6 shrink-0 text-brand" />
            <div>
              <h3 className="pb-2.5 text-lg">Mail us at:</h3>
              <a href={`mailto:${careersEmail}`} className="hover:underline">{careersEmail}</a>
            </div>
          </div>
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
      <MediaText {...join} className="bg-page" />
      <Services {...why} className="bg-alt" />
      <NoRole />
      <section className="bg-page py-16 lg:py-28">
        <div className="relative mx-auto w-[86%] max-w-[1100px]">
          <SectionHeading title="How to" accent="Apply?" />
          <div className="pt-6"><ArrowSteps items={steps} /></div>
        </div>
      </section>
      <CtaBand {...cta} />
    </>
  );
}
