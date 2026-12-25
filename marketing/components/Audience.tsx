import type { IconType } from "react-icons";
import { InfoHeading } from "./InfoCards";
import { LineButton } from "./LineButton";

type Item = { icon: IconType; title: string; text: string; button: { label: string; href: string }; extra?: React.ReactNode };

/** Red section with two white cards and a button under each. */
export function Audience({ title, text, items }: { title: string; text: string; items: Item[] }) {
  return (
    <section className="bg-page py-10 lg:py-16">
      <div className="mx-auto w-[94%] max-w-[1500px] rounded-xl bg-[linear-gradient(110deg,#c92815,#b3114f_55%,#5a22c0)] px-[5%] py-14 lg:py-20">
        <InfoHeading title={title} text={text} tone="text-white [&_p]:text-white" />
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-[38px]">
          {items.map((it) => (
            <div key={it.title} className="flex flex-col">
              <div className="flex gap-4 rounded-lg bg-card px-7 py-9 text-base leading-[1.65] text-muted sm:px-9">
                <it.icon aria-hidden className="mt-1 size-8 shrink-0 text-brand" />
                <div>
                  <h3 className="pb-2.5 text-lg text-fg">{it.title}</h3>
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
