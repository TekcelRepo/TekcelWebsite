import Image from "next/image";

export type Pill = { icon?: string; title: string; list?: string[]; text?: string };

/** Numbered services, one full-width row each ("01 Cyber Strategy…"). */
export function NumberedPills({ items }: { items: Pill[] }) {
  return (
    <ol data-stagger className="mt-12 border-t border-line">
      {items.map((it, i) => (
        <li
          key={it.title}
          className={`group relative isolate grid gap-x-10 gap-y-5 border-b border-line px-2 py-9 before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:bg-[linear-gradient(100deg,#a81f10,#8f0f45_55%,#4c1a9e)] before:transition-transform before:duration-500 hover:before:scale-x-100 sm:px-6 lg:items-center ${it.icon ? "lg:grid-cols-[90px_84px_1fr_1.3fr]" : "lg:grid-cols-[90px_1fr_1.3fr]"}`}
        >
          <span aria-hidden className="text-[44px] leading-none font-bold text-[#69749f] transition-colors duration-300 [font-stretch:118%] group-hover:text-white">{String(i + 1).padStart(2, "0")}</span>
          {it.icon && <Image src={it.icon} alt="" width={118} height={118} sizes="80px" className="w-14 transition-transform duration-500 group-hover:scale-110" />}
          <h3 className="text-2xl sm:text-[28px]">{it.title}</h3>
          {it.text && <p className="text-muted transition-colors duration-300 group-hover:text-white">{it.text}</p>}
          {it.list && (
            <ul className="space-y-1.5 text-muted transition-colors duration-300 group-hover:text-white">
              {it.list.map((l) => <li key={l} className="flex gap-3 before:mt-3 before:h-0.5 before:w-3 before:shrink-0 before:bg-current">{l}</li>)}
            </ul>
          )}
        </li>
      ))}
    </ol>
  );
}
