import Image from "next/image";

export type Pill = { icon?: string; title: string; list?: string[]; text?: string };

/** Numbered red and black rounded bars ("01 Cyber Strategy…"). */
export function NumberedPills({ items }: { items: Pill[] }) {
  return (
    <ol className="mx-auto max-w-[936px] space-y-9 pt-8 lg:space-y-11">
      {items.map((it, i) => {
        const tone = i % 2 ? "bg-ink" : "bg-brand";
        return (
          <li
            key={it.title}
            className={`flex overflow-hidden rounded-[48px] text-white lg:rounded-[60px] ${tone} ${it.icon ? "flex-col px-8 pt-8 md:flex-row md:p-0" : "mx-auto max-w-[720px]"}`}
          >
            {it.icon && (
              <div data-reveal="left" className="flex shrink-0 items-center justify-center md:w-[165px]">
                <Image src={it.icon} alt="" width={118} height={118} sizes="100px" className="icon-grow w-[90px] md:w-[66px]" />
              </div>
            )}
            <div
              aria-hidden
              data-reveal="left"
              className={`flex shrink-0 items-center justify-center font-heading text-[42px] font-bold lg:text-[50px] ${it.icon ? `pt-2 md:bg-white md:pt-0 md:w-[99px] ${i % 2 ? "md:text-ink" : "md:text-brand"}` : `w-[92px] bg-white sm:w-[158px] ${i % 2 ? "text-ink" : "text-brand"}`}`}
            >
              {String(i + 1).padStart(2, "0")}
            </div>
            <div data-reveal="left" data-reveal-duration="1500" className={it.icon ? "pt-3 pb-10 md:px-[75px] md:py-8" : "px-6 py-7 sm:px-[75px]"}>
              <h3 className="pb-2.5 text-[22px] sm:text-[25px]">{it.title}</h3>
              {it.text && <p className="sm:text-lg sm:leading-7">{it.text}</p>}
              {it.list && (
                <ul className="list-disc pl-[18px] text-[17px] leading-[26px] sm:text-lg sm:leading-[26px]">
                  {it.list.map((l) => <li key={l}>{l}</li>)}
                </ul>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
