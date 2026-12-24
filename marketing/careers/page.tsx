import Image from "next/image";
import { FaEnvelope } from "react-icons/fa6";
import { ArrowSteps } from "../components/ArrowSteps";
import { CtaBand } from "../components/CtaBand";
import { Divider } from "../components/Divider";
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
  const triangle = "absolute left-[54%] hidden h-[132px] w-[10.5%] bg-paper lg:block";
  return (
    <section className="relative bg-ink text-white">
      <span aria-hidden className={`${triangle} top-0 [clip-path:polygon(0_0,100%_0,0_100%)]`} />
      <span aria-hidden className={`${triangle} bottom-0 [clip-path:polygon(0_0,100%_100%,0_100%)]`} />
      <div className="relative mx-auto grid w-[80%] max-w-[1440px] items-center gap-6 lg:grid-cols-[1.85fr_1fr]">
        <Image data-reveal="right" src="/images/careers/no-role.png" alt="" width={645} height={660} sizes="(min-width: 1024px) 340px, 70vw" className="mx-auto w-[85%] max-w-[340px] pt-6 lg:pt-5" />
        <div data-reveal="left" className="py-14 text-center lg:text-left">
          <h2 className="pb-2.5 text-[34px] sm:text-[45px]">{noRole.title} <span className="block text-brand">{noRole.accent}</span></h2>
          <p className="pb-6">{noRole.text}</p>
          <div className="mx-auto flex w-fit gap-4 text-left lg:mx-0">
            <FaEnvelope aria-hidden className="mt-1 size-6 shrink-0" />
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
      <MediaText {...join} narrowImage className="bg-white bg-[url(/images/brand/pattern-squares.png)] bg-no-repeat" />
      <Services {...why} className="bg-[#e7e7e7]" />
      <NoRole />
      <section className="relative bg-[#faf9f9] pt-14 pb-[120px]">
        <Divider shape="arch" fill="#e7e7e7" className="bottom-0 h-[60px] sm:h-[100px]" />
        <div className="relative mx-auto w-[80%] max-w-[1008px]">
          <SectionHeading title="How to" accent="Apply?" />
          <div className="pt-6"><ArrowSteps items={steps} /></div>
        </div>
      </section>
      <CtaBand {...cta} background="bg-[#e7e7e7]" />
    </>
  );
}
