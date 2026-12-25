import Image from "next/image";

export type Pill = { icon?: string; title: string; list?: string[]; text?: string };

/** Numbered service cards ("01 Cyber Strategy…"). */
export function NumberedPills({ items }: { items: Pill[] }) {
  return (
    <ol data-stagger className="flex flex-wrap justify-center gap-6 pt-12">
      {items.map((it, i) => (
        <li key={it.title} className="card flex w-full flex-col p-7 sm:p-9 md:w-[calc(50%-12px)] xl:w-[calc(33.333%-16px)]">
          <div className="flex items-center justify-between pb-7">
            {it.icon && (
              <span className="flex size-[72px] items-center justify-center rounded-[20px] bg-solid">
                <Image src={it.icon} alt="" width={118} height={118} sizes="80px" className="icon-grow w-11" />
              </span>
            )}
            <span aria-hidden className="text-[54px] leading-none font-extrabold tracking-tight text-[#c9d5ec]">{String(i + 1).padStart(2, "0")}</span>
          </div>
          <h3 className="pb-3 text-2xl">{it.title}</h3>
          {it.text && <p className="text-muted">{it.text}</p>}
          {it.list && (
            <ul className="space-y-2 text-muted">
              {it.list.map((l) => <li key={l} className="flex gap-3 before:mt-[11px] before:size-1.5 before:shrink-0 before:rounded-full before:bg-brand">{l}</li>)}
            </ul>
          )}
        </li>
      ))}
    </ol>
  );
}
