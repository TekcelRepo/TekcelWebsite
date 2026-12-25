import Image from "next/image";

export type Step = { icon: string; title: string; text: string };
const COLS: Record<number, string> = { 3: "lg:grid-cols-3", 4: "xl:grid-cols-4", 5: "lg:grid-cols-3 xl:grid-cols-5" };

/** Steps in joined cells: icon, title, short text. */
export function ArrowSteps({ items }: { items: Step[] }) {
  return (
    <ul data-stagger className={`grid overflow-hidden rounded-xl border-t border-l border-line sm:grid-cols-2 ${COLS[items.length]}`}>
      {items.map((s) => (
        <li key={s.title} className="card rounded-none! border-0! border-r! border-b! border-line! p-7 last:grow">
          <Image src={s.icon} alt="" width={126} height={126} sizes="126px" className="icon-grow -ml-2 w-[92px] drop-shadow-[0_0_1px_#8d97c2]" />
          <h3 className="pt-8 pb-3 text-xl">{s.title}</h3>
          <p className="text-base leading-relaxed text-muted">{s.text}</p>
        </li>
      ))}
    </ul>
  );
}
