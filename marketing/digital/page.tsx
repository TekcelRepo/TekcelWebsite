import Image from "next/image";
import { CtaBand } from "../components/CtaBand";
import { Industries } from "../components/Industries";
import { LineButton } from "../components/LineButton";
import { MediaText } from "../components/MediaText";
import { PageHero } from "../components/PageHero";
import { SectionHeading } from "../components/SectionHeading";
import { Services } from "../components/Services";
import { pageMetadata } from "../seo";
import { ai, cta, hero, industries, intro, meta, recruiters, services } from "./content";

export const metadata = pageMetadata({ ...meta, path: "/tekcel-digital/" });

function AiSolutions() {
  return (
    <section id="ai_solutions" className="px-(--edge) py-14 lg:py-24">
      <SectionHeading title={ai.title} accent={ai.accent} text={ai.text} />
      <div className="grid gap-x-16 gap-y-10 pt-12 lg:grid-cols-2 lg:items-center lg:pt-16">
        <Image data-reveal="fade" src="/images/digital/ai.png" alt="" width={573} height={353} sizes="(min-width: 1024px) 42vw, 90vw" className="w-full max-w-[640px]" />
        <div className="border-t border-ink/15">
          {ai.items.map((it) => (
            <article key={it.title} data-reveal="rise" className="flex gap-6 border-b border-ink/15 py-6">
              <Image src={it.icon} alt="" width={86} height={86} className="size-14 shrink-0" />
              <div>
                <h3 className="t3 pb-1.5">{it.title}</h3>
                <p className="text-soft">{it.text}</p>
              </div>
            </article>
          ))}
          <div className="pt-9"><LineButton href={ai.button.href} on="white">{ai.button.label}</LineButton></div>
        </div>
      </div>
    </section>
  );
}

export default function DigitalPage() {
  return (
    <>
      <PageHero logo="digital" {...hero} />
      <MediaText {...intro} />
      <MediaText {...recruiters} imageRight />
      <Services {...services} />
      <AiSolutions />
      <Industries fog text={industries} />
      <CtaBand {...cta} />
    </>
  );
}
