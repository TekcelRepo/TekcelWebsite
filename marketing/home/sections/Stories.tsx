import Image from "next/image";
import { FiCheckCircle } from "react-icons/fi";
import { LuQuote } from "react-icons/lu";
import { SampleTag } from "@/marketing/components/SampleTag";
import { SectionHeading } from "@/marketing/components/SectionHeading";
import { cases, reviews } from "@/marketing/sample";

export function Stories() {
  return (
    <section className="bg-alt py-16 lg:py-24">
      <div className="mx-auto w-[88%] max-w-[1320px]">
        <SampleTag />
        <SectionHeading title="Client" accent="Stories" text="How we help organizations find people and finish projects." />
        <div data-stagger className="grid gap-6 pt-12 lg:grid-cols-2">
          {cases.map((c) => (
            <article key={c.title} className="card overflow-hidden">
              <Image src={c.image} alt="" width={800} height={450} sizes="(min-width: 1024px) 44vw, 88vw" className="aspect-[16/9] w-full object-cover object-[50%_30%]" />
              <div className="p-7 sm:p-9">
                <p className="pb-2 text-[15px] font-semibold text-accent">{c.field}</p>
                <h3 className="pb-3 text-2xl">{c.title}</h3>
                <p className="text-muted">{c.text}</p>
                <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-5 font-semibold">
                  {c.results.map((r) => <li key={r} className="flex items-center gap-2"><FiCheckCircle aria-hidden className="size-[18px] shrink-0 text-brand" />{r}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
        <ul data-stagger className="grid gap-6 pt-6 lg:grid-cols-3">
          {reviews.map((r) => (
            <li key={r.text} className="card">
              <figure className="flex h-full flex-col p-7 sm:p-8">
                <LuQuote aria-hidden className="mb-4 size-8 text-brand" strokeWidth={1.5} />
                <blockquote className="pb-6">{r.text}</blockquote>
                <figcaption className="mt-auto border-t border-line pt-4"><strong className="block">{r.name}</strong><span className="text-base text-muted">{r.role}</span></figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
