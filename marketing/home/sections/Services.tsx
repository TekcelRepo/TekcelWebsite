import Image from "next/image";
import Link from "next/link";
import { LineButton } from "@/marketing/components/LineButton";
import { SectionHeading } from "@/marketing/components/SectionHeading";
import { services } from "../content";

/** Three equal cards; their rows share one grid, so lists and buttons stay level. */
export function Services() {
  return (
    <section id="tk-services" className="px-(--edge) py-14 lg:py-24">
      <SectionHeading title={services.title} accent={services.accent} text={services.text} />
      <div className="grid gap-6 pt-9 lg:grid-cols-3 lg:pt-12 xl:gap-8">
        {services.cards.map((s, i) => (
          <article key={s.name} data-reveal="rise" data-reveal-delay={i * 100} className="row-span-5 grid grid-rows-subgrid gap-0 border border-ink/15">
            <div className="flex h-[250px] items-center justify-center bg-fog xl:h-[280px]">
              <Image src={s.image} alt="" width={234} height={234} sizes="234px" className="size-[200px] object-contain xl:size-[230px]" />
            </div>
            <h3 className="t3 px-6 pt-7 pb-4 text-[clamp(1.5rem,2.1vw,1.9rem)]! xl:px-8">
              <Image src="/images/brand/wordmark-red.png" alt="Tekcel" width={600} height={171} sizes="110px" className="mb-1 h-auto w-[2.9em]" />
              {s.name}
            </h3>
            <div className="px-6 pb-5 xl:px-8">
              <p className="pb-1.5 text-lg leading-snug font-bold">{s.title}</p>
              <p className="text-soft">{s.text}</p>
            </div>
            <ul className="px-6 pb-7 xl:px-8">
              {s.items.map((it) => (
                <li key={it.label} className="border-t border-ink/10 py-2.5">
                  {it.href && <Link href={it.href} className="text-signal underline-offset-2 hover:underline">{it.linkText}</Link>}
                  {it.label}
                </li>
              ))}
            </ul>
            <div className="px-6 pb-8 xl:px-8"><LineButton href={s.href} on="white">Learn More<span className="sr-only"> about Tekcel {s.name}</span></LineButton></div>
          </article>
        ))}
      </div>
    </section>
  );
}
