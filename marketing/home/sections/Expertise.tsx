import Image from "next/image";
import { LineButton } from "@/marketing/components/LineButton";
import { SectionHeading } from "@/marketing/components/SectionHeading";
import { expertise } from "../content";

export function Expertise() {
  return (
    <section className="bg-page py-16 lg:py-24">
      <div className="mx-auto w-[88%] max-w-[1320px]"><SectionHeading title={expertise.title} accent={expertise.accent} text={expertise.text} /></div>
      <div data-stagger className="mx-auto grid w-[88%] max-w-[1320px] gap-6 pt-12 lg:grid-cols-2">
        {expertise.cards.map((card) => (
          <div key={card.title} className="card flex flex-col items-start p-8 sm:p-12">
            <Image src={card.icon} alt="" width={98} height={98} className="icon-grow rounded-full " />
            <h3 className="pt-6 pb-3 text-[28px]">{card.title}</h3>
            <p className="pb-9 text-muted">{card.text}</p>
            <div className="mt-auto"><LineButton href={card.href} on="white">Learn More<span className="sr-only"> about {card.title}</span></LineButton></div>
          </div>
        ))}
      </div>
    </section>
  );
}
