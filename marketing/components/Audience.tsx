import type { IconType } from "react-icons";
import { InfoHeading } from "./InfoCards";
import { LineButton } from "./LineButton";

type Item = { icon: IconType; title: string; text: string; button: { label: string; href: string }; extra?: React.ReactNode };

/** Red section with two white cards and a button under each. */
export function Audience({ title, text, items }: { title: string; text: string; items: Item[] }) {
  return (
    <section className="bg-brand py-14 lg:py-[90px]">
      <div className="mx-auto w-[88.9%] max-w-[1600px]">
        <InfoHeading title={title} text={text} tone="[&_p]:text-white" />
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-[38px]">
          {items.map((it) => (
            <div key={it.title} className="flex flex-col">
              <div className="flex gap-4 rounded-[18px] bg-white px-7 py-9 text-[15px] leading-[1.65] text-[#4a505c] sm:px-9">
                <it.icon aria-hidden className="mt-1 size-8 shrink-0 text-brand" />
                <div>
                  <h3 className="pb-2.5 text-lg text-ink">{it.title}</h3>
                  <p>{it.text}</p>
                </div>
              </div>
              <div className="pt-5"><LineButton href={it.button.href} on="red">{it.button.label}</LineButton></div>
              {it.extra}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
