import Image from "next/image";

export type Pill = { icon?: string; title: string; list?: string[]; text?: string };

/** Numbered index: one full-width line per service. */
export function NumberedPills({ items }: { items: Pill[] }) {
  return (
    <ol className="mt-12 border-t-2 border-ink lg:mt-16">
      {items.map((it, i) => (
        <li key={it.title} data-reveal="rise" className="group grid grid-cols-[auto_1fr] gap-x-5 gap-y-4 border-b border-ink/25 py-8 md:gap-x-10 lg:grid-cols-12 lg:items-start lg:gap-x-12 lg:py-10">
          <span aria-hidden className="t2 leading-none! text-signal lg:col-span-2">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="t3 self-center lg:col-span-5 lg:self-start lg:pt-1.5">{it.title}</h3>
          <div className={`col-span-2 ${it.icon ? "lg:col-span-4" : "lg:col-span-5"} lg:pt-1.5`}>
            {it.text && <p className="text-lg">{it.text}</p>}
            {it.list && <ul className="space-y-1.5">{it.list.map((l) => <li key={l}>{l}</li>)}</ul>}
          </div>
          {it.icon && (
            <span className="col-span-2 flex size-[76px] items-center justify-center bg-signal transition-colors duration-300 group-hover:bg-ink lg:col-span-1 lg:justify-self-end">
              <Image src={it.icon} alt="" width={118} height={118} sizes="60px" className="w-[50px]" />
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}
