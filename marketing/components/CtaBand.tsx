import { LineButton } from "./LineButton";

type Props = { title: string; accent?: string; text: string; button: { label: string; href: string } };

/** Red closing block above the footer. */
export function CtaBand({ title, accent, text, button }: Props) {
  return (
    <section className="flex flex-col items-start gap-8 bg-signal px-(--edge) py-14 text-white lg:flex-row lg:items-center lg:justify-between lg:gap-16 lg:py-20">
      <div data-reveal="rise" className="max-w-[680px]">
        <h2 className="t1">
          {title} {accent}
        </h2>
        <p className="pt-4 text-lg">{text}</p>
      </div>
      <div className="shrink-0"><LineButton href={button.href} on="red">{button.label}</LineButton></div>
    </section>
  );
}
