import Image from "next/image";

export type Step = { icon: string; title: string; text: string };
const COLS: Record<number, string> = { 3: "lg:grid-cols-3", 4: "lg:grid-cols-4", 5: "lg:grid-cols-5" };

/** Columns divided by thin lines: icon, name, short text. */
export function ArrowSteps({ items }: { items: Step[] }) {
  return (
    <ul className={`grid border-t-2 border-ink sm:grid-cols-2 lg:grid-rows-[auto_auto_auto] ${COLS[items.length]}`}>
      {items.map((s, i) => (
        <li key={s.title} data-reveal="rise" data-reveal-delay={i * 90} className="border-b border-ink/25 py-8 sm:pr-6 lg:row-span-3 lg:grid lg:grid-rows-subgrid lg:gap-0 lg:border-b-0 lg:border-l lg:px-6 lg:pb-2 lg:first:border-l-0 lg:first:pl-0">
          <Image src={s.icon} alt="" width={126} height={126} sizes="80px" className="w-[76px]" />
          <h3 className="t3 pt-6 pb-3">{s.title}</h3>
          <p>{s.text}</p>
        </li>
      ))}
    </ul>
  );
}
