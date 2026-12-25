import Image from "next/image";

export type Step = { icon: string; title: string; text: string };
const COLS: Record<number, string> = { 3: "lg:grid-cols-3", 4: "lg:grid-cols-4", 5: "lg:grid-cols-5" };

/** Steps on one line: icon, title, short text. */
export function ArrowSteps({ items }: { items: Step[] }) {
  return (
    <ul data-stagger className={`mx-auto grid max-w-[1440px] gap-x-6 gap-y-12 sm:grid-cols-2 ${COLS[items.length]}`}>
      {items.map((s) => (
        <li key={s.title} className="relative text-center lg:not-last:before:absolute lg:not-last:before:top-[52px] lg:not-last:before:left-[calc(50%+66px)] lg:not-last:before:h-0.5 lg:not-last:before:w-[calc(100%-108px)] lg:not-last:before:bg-[linear-gradient(90deg,var(--color-brand)_50%,transparent_50%)] lg:not-last:before:bg-[length:12px_2px]">
          <Image src={s.icon} alt="" width={126} height={126} sizes="126px" className="icon-grow mx-auto w-[104px]" />
          <h3 className="pt-5 pb-3 text-xl">{s.title}</h3>
          <p className="mx-auto max-w-[320px] text-base leading-relaxed text-muted">{s.text}</p>
        </li>
      ))}
    </ul>
  );
}
