import Image from "next/image";

export type Step = { icon: string; title: string; text: string };
const COLS: Record<number, string> = { 3: "lg:grid-cols-3", 4: "lg:grid-cols-4", 5: "lg:grid-cols-5" };

/** Row of icons, arrow-shaped labels and short texts. */
export function ArrowSteps({ items }: { items: Step[] }) {
  return (
    <ul className={`mx-auto grid max-w-[1440px] gap-x-1.5 gap-y-12 sm:grid-cols-2 lg:grid-rows-[auto_auto_auto] ${COLS[items.length]}`}>
      {items.map((s, i) => (
        <li key={s.title} data-reveal="left" data-reveal-delay={i * 300} className="flex flex-col lg:row-span-3 lg:grid lg:grid-rows-subgrid lg:gap-0">
          <Image src={s.icon} alt="" width={126} height={126} sizes="126px" className="icon-grow mx-auto w-[99px] lg:w-[112px]" />
          <h3
            className={`mt-6 flex items-center justify-center py-2.5 pr-[30px] pl-6 text-center font-sans text-base leading-[27px] font-semibold text-white uppercase [clip-path:polygon(90%_0,100%_50%,90%_100%,0_100%,5%_50%,0_0)] xl:text-lg xl:leading-[27px] ${i % 2 ? "bg-brand" : "bg-black"}`}
          >
            {s.title}
          </h3>
          <p className="mx-4 mt-7 self-start border-l border-dashed border-brand pl-4 leading-6">{s.text}</p>
        </li>
      ))}
    </ul>
  );
}
