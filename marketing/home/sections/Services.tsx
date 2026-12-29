import Image from "next/image";
import Link from "next/link";
import { LineButton } from "@/marketing/components/LineButton";
import { SectionHeading } from "@/marketing/components/SectionHeading";
import { services } from "../content";

export function Services() {
  return (
    <section
      id="tk-services"
      className="bg-alt py-16 lg:py-28"
    >
      <div className="mx-auto w-[88%] max-w-[1320px]">
        <SectionHeading light title={services.title} accent={services.accent} text={services.text} />
        <div data-stagger className="grid gap-6 pt-12 lg:grid-cols-3">
          {services.cards.map((s) => (
            <article key={s.name} className="card flex flex-col overflow-hidden">
              <Image src={s.image} alt={s.alt} width={1280} height={960} sizes="(min-width: 1024px) 28vw, 88vw" className="aspect-[16/10] w-full object-cover" />
              <div className="flex grow flex-col p-8 sm:p-10">
              <h3 className="text-[35px]">
                <Image src="/images/brand/wordmark-red.png" alt="Tekcel" width={122} height={35} className="mb-2.5" />
                {s.name}
              </h3>
              <p className="pt-2.5 pb-2.5 font-heading text-xl leading-6 font-bold">{s.title}</p>
              <p className="pb-4 text-muted">{s.text}</p>
              <ul className="list-disc space-y-1 pb-8 pl-5 text-muted marker:text-brand">
                {s.items.map((it) => (
                  <li key={it.label}>
                    {it.href && <Link href={it.href} className="text-accent underline-offset-2 hover:underline">{it.linkText}</Link>}
                    {it.label}
                  </li>
                ))}
              </ul>
              <div className="mt-auto"><LineButton href={s.href} on="white">Learn More<span className="sr-only"> about Tekcel {s.name}</span></LineButton></div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
