import Image from "next/image";
import { LineButton } from "@/marketing/components/LineButton";
import { SectionHeading } from "@/marketing/components/SectionHeading";
import { expertise } from "../content";

export function Expertise() {
  return (
    <section className="px-(--edge) py-14 lg:py-24">
      <SectionHeading title={expertise.title} accent={expertise.accent} text={expertise.text} />
      <div className="grid gap-6 pt-9 lg:grid-cols-2 lg:gap-8 lg:pt-12">
        {expertise.cards.map((card, i) => (
          <article key={card.title} data-reveal="rise" data-reveal-delay={i * 100} className="flex flex-col items-start border border-ink/15 p-6 lg:p-10">
            <Image src={card.icon} alt="" width={88} height={88} className={i ? "rounded-full bg-signal" : ""} />
            <h3 className="t3 pt-6 pb-3 text-[clamp(1.5rem,2.1vw,1.9rem)]!">{card.title}</h3>
            <p className="pb-8 text-soft">{card.text}</p>
            <div className="mt-auto"><LineButton href={card.href} on="white">Learn More<span className="sr-only"> about {card.title}</span></LineButton></div>
          </article>
        ))}
      </div>
    </section>
  );
}
