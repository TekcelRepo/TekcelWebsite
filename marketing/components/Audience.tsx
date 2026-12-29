import type { IconType } from "react-icons";
import { LineButton } from "./LineButton";
import { SectionHeading } from "./SectionHeading";

type Item = { icon: IconType; title: string; text: string; button: { label: string; href: string }; extra?: React.ReactNode };

/** Two cards, one for each kind of visitor. */
export function Audience({ title, text, items, fog }: { title: string; text: string; items: Item[]; fog?: boolean }) {
  return (
    <section className={`px-(--edge) py-14 lg:py-24 ${fog ? "bg-fog" : ""}`}>
      <SectionHeading title={title} text={text} className="pb-9 lg:pb-12" />
      <div className="grid gap-4 lg:grid-cols-2 lg:gap-8">
        {items.map((it) => (
          <div key={it.title} className="flex flex-col items-start border border-ink/10 bg-white p-6 lg:p-10">
            <it.icon aria-hidden className="size-10 text-signal" />
            <h3 className="t3 pt-6 pb-3 text-[clamp(1.5rem,2.1vw,1.9rem)]!">{it.title}</h3>
            <p className="pb-8 text-lg text-soft">{it.text}</p>
            <div className="mt-auto"><LineButton href={it.button.href} on="white">{it.button.label}</LineButton></div>
            {it.extra}
          </div>
        ))}
      </div>
    </section>
  );
}
