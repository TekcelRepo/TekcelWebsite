import Image from "next/image";
import Link from "next/link";
import { LineButton } from "@/marketing/components/LineButton";
import { SectionHeading } from "@/marketing/components/SectionHeading";
import { services } from "../content";

export function Services() {
  return (
    <section
      id="tk-services"
      className="bg-[url(/images/brand/pattern-net.png),linear-gradient(var(--color-ink)_50%,#f9f0ef_50%)] bg-[position:right_bottom,0_0] bg-no-repeat py-14"
    >
      <div className="mx-auto w-[80%] max-w-[1440px]">
        <SectionHeading light title={services.title} accent={services.accent} text={services.text} />
        <div className="grid gap-8 pt-14 lg:grid-cols-3 xl:gap-[62px]">
          {services.cards.map((s, i) => (
            <article key={s.name} className="flex flex-col rounded-[20px] border border-brand bg-white outline outline-transparent transition-all duration-300 hover:rounded-[40px] hover:shadow-[0_12px_18px_-6px_rgba(0,0,0,.18)] hover:-outline-offset-[20px] hover:outline-brand px-6 py-11 xl:px-[34px]">
              <h3 className="text-[35px]">
                <Image src="/images/brand/wordmark-red.png" alt="Tekcel" width={122} height={35} className="mb-2.5" />
                {s.name}
              </h3>
              <p className="pt-2.5 pb-2.5 font-heading text-xl leading-6 font-bold">{s.title}</p>
              <p className="pb-2.5">{s.text}</p>
              <ul className="list-[circle] pb-8 pl-4 leading-[26px]">
                {s.items.map((it) => (
                  <li key={it.label}>
                    {it.href && <Link href={it.href} className="text-[#d42c18] underline-offset-2 hover:underline">{it.linkText}</Link>}
                    {it.label}
                  </li>
                ))}
              </ul>
              <div><LineButton href={s.href} on="white">Learn More<span className="sr-only"> about Tekcel {s.name}</span></LineButton></div>
              <Image data-reveal={["left", "grow", "right"][i]} src={s.image} alt="" width={s.width} height={s.height} className="mt-auto ml-auto pt-6" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
