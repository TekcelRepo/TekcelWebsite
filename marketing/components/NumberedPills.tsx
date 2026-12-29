import Image from "next/image";

export type Pill = { icon?: string; title: string; list?: string[]; text?: string };

/** Cards of the services, numbered. */
export function NumberedPills({ items }: { items: Pill[] }) {
  return (
    <ol className={`mt-9 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:gap-6 ${items.length % 3 ? "" : "lg:grid-cols-3"}`}>
      {items.map((it, i) => (
        <li key={it.title} data-reveal="rise" className="border border-ink/10 bg-white p-6 lg:p-8">
          <div className="flex items-start justify-between pb-6">
            {it.icon && (
              <span className="flex size-[72px] items-center justify-center bg-signal">
                <Image src={it.icon} alt="" width={118} height={118} sizes="60px" className="w-[48px]" />
              </span>
            )}
            <span aria-hidden className="t3 leading-none! text-signal">{String(i + 1).padStart(2, "0")}</span>
          </div>
          <h3 className="t3 pb-3">{it.title}</h3>
          {it.text && <p className="text-soft">{it.text}</p>}
          {it.list && <ul>{it.list.map((l) => <li key={l} className="border-t border-ink/10 py-2.5">{l}</li>)}</ul>}
        </li>
      ))}
    </ol>
  );
}
