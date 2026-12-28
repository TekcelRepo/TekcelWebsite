import Image from "next/image";
import Link from "next/link";
import { LineButton } from "@/marketing/components/LineButton";
import { SectionHeading } from "@/marketing/components/SectionHeading";
import { services } from "../content";

export function Services() {
  return (
    <section id="tk-services" className="px-(--edge) py-16 lg:py-28">
      <SectionHeading title={services.title} accent={services.accent} text={services.text} />
      <div className="mt-12 border-t-2 border-ink lg:mt-16">
        {services.cards.map((s) => (
          <article key={s.name} data-reveal="rise" className="grid gap-x-12 gap-y-7 border-b border-ink/25 py-10 sm:grid-cols-2 lg:grid-cols-12 lg:py-14">
            <h3 className="t2 lg:col-span-4">
              <Image src="/images/brand/wordmark-red.png" alt="Tekcel" width={600} height={171} sizes="190px" className="mb-1 h-auto w-[2.9em]" />
              {s.name}
            </h3>
            <div className="lg:col-span-3">
              <p className="t3 pb-3">{s.title}</p>
              <p className="pb-7">{s.text}</p>
              <LineButton href={s.href} on="white">Learn More<span className="sr-only"> about Tekcel {s.name}</span></LineButton>
            </div>
            <ul className="lg:col-span-3">
              {s.items.map((it) => (
                <li key={it.label} className="border-b border-ink/15 py-2 first:pt-0 last:border-b-0">
                  {it.href && <Link href={it.href} className="text-signal underline-offset-2 hover:underline">{it.linkText}</Link>}
                  {it.label}
                </li>
              ))}
            </ul>
            <Image src={s.image} alt="" width={s.width} height={s.height} className="self-end sm:justify-self-end lg:col-span-2 lg:self-start" />
          </article>
        ))}
      </div>
    </section>
  );
}
