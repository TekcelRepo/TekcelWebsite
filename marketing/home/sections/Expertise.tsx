import Image from "next/image";
import { LineButton } from "@/marketing/components/LineButton";
import { SectionHeading } from "@/marketing/components/SectionHeading";
import { expertise } from "../content";

export function Expertise() {
  return (
    <section className="px-(--edge) py-16 lg:py-28">
      <SectionHeading title={expertise.title} accent={expertise.accent} text={expertise.text} />
      <div className="mt-12 grid border-t-2 border-ink lg:mt-16 lg:grid-cols-2">
        {expertise.cards.map((card, i) => (
          <div key={card.title} data-reveal="rise" className={`flex flex-col items-start py-10 lg:pt-12 ${i ? "border-t border-ink/25 lg:border-t-0 lg:border-l lg:pl-14" : "lg:pr-14"}`}>
            <Image src={card.icon} alt="" width={98} height={98} className={i ? "rounded-full bg-signal" : ""} />
            <h3 className="t2 pt-8 pb-5">{card.title}</h3>
            <p className="max-w-[58ch] pb-9">{card.text}</p>
            <div className="mt-auto"><LineButton href={card.href} on="white">Learn More<span className="sr-only"> about {card.title}</span></LineButton></div>
          </div>
        ))}
      </div>
    </section>
  );
}
