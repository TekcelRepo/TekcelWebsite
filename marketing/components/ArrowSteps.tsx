import Image from "next/image";

export type Step = { icon: string; title: string; text: string };
const COLS: Record<number, string> = { 3: "lg:grid-cols-3", 4: "lg:grid-cols-4", 5: "lg:grid-cols-3 xl:grid-cols-5" };

/** Cards in a row: icon, name, short text. */
export function ArrowSteps({ items }: { items: Step[] }) {
  return (
    <ul className={`grid gap-4 sm:grid-cols-2 lg:gap-6 xl:gap-5 ${COLS[items.length]}`}>
      {items.map((s, i) => (
        <li key={s.title} data-reveal="rise" data-reveal-delay={i * 90} className="row-span-3 grid grid-rows-subgrid content-start gap-0 border border-ink/10 bg-white p-6">
          <Image src={s.icon} alt="" width={126} height={126} sizes="80px" className="w-[72px]" />
          <h3 className="t3 pt-5 pb-3">{s.title}</h3>
          <p className="text-soft">{s.text}</p>
        </li>
      ))}
    </ul>
  );
}
