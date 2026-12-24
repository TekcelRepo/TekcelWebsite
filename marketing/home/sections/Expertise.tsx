import Image from "next/image";
import { Divider } from "@/marketing/components/Divider";
import { LineButton } from "@/marketing/components/LineButton";
import { SectionHeading } from "@/marketing/components/SectionHeading";
import { expertise } from "../content";

export function Expertise() {
  return (
    <section className="relative bg-[#efefef] pt-14 pb-32">
      <SectionHeading title={expertise.title} accent={expertise.accent} text={expertise.text} />
      <div className="mx-auto grid w-[80%] max-w-[1440px] gap-[34px] pt-7 lg:grid-cols-2">
        {expertise.cards.map((card, i) => (
          <div key={card.title} className={`flex flex-col items-center rounded-[20px] transition duration-300 hover:-translate-y-[15px] hover:scale-[1.02] hover:shadow-[2px_4px_12px_rgba(0,0,0,.31)] px-6 pt-12 pb-8 text-center shadow-[0_2px_8px_rgba(0,0,0,.12)] sm:px-10 ${i === 1 ? "bg-brand text-white" : "bg-white"}`}>
            <Image src={card.icon} alt="" width={98} height={98} className="icon-grow" />
            <h3 className="pt-4 pb-2.5 text-xl">{card.title}</h3>
            <p className="pb-10">{card.text}</p>
            <div className="mt-auto"><LineButton href={card.href} on={i === 1 ? "redInverted" : "white"}>Learn More<span className="sr-only"> about {card.title}</span></LineButton></div>
          </div>
        ))}
      </div>
      <Divider shape="ridge" flip className="bottom-0 h-[55px]" />
    </section>
  );
}
