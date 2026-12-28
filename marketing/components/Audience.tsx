import type { IconType } from "react-icons";
import { LineButton } from "./LineButton";
import { SectionHeading } from "./SectionHeading";

type Item = { icon: IconType; title: string; text: string; button: { label: string; href: string }; extra?: React.ReactNode };

/** Two halves of the screen, one for each kind of visitor. */
export function Audience({ title, text, items }: { title: string; text: string; items: Item[] }) {
  return (
    <section className="pt-16 lg:pt-28">
      <SectionHeading title={title} text={text} className="px-(--edge) pb-12 lg:pb-16" />
      <div className="grid lg:grid-cols-2">
        {items.map((it, i) => (
          <div key={it.title} className={`flex flex-col items-start px-(--edge) py-14 lg:py-20 ${i ? "bg-petal lg:pl-14" : "bg-sky lg:pr-14"}`}>
            <it.icon aria-hidden className="size-10 text-signal" />
            <h3 className="t2 pt-8 pb-5">{it.title}</h3>
            <p className="max-w-[48ch] pb-9 text-lg">{it.text}</p>
            <div className="mt-auto"><LineButton href={it.button.href} on="white">{it.button.label}</LineButton></div>
            {it.extra}
          </div>
        ))}
      </div>
    </section>
  );
}
