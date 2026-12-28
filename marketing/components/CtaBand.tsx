import { LineButton } from "./LineButton";

type Props = { title: string; accent?: string; text: string; button: { label: string; href: string } };

/** Red closing block above the footer. */
export function CtaBand({ title, accent, text, button }: Props) {
  return (
    <section className="bg-signal px-(--edge) py-16 text-white lg:py-28">
      <h2 data-reveal="rise" className="t1 max-w-[16ch]">
        {title} {accent && <span className="text-petal">{accent}</span>}
      </h2>
      <div className="flex flex-col items-start gap-8 pt-10 lg:flex-row lg:items-center lg:justify-between lg:pt-16">
        <p className="max-w-[52ch] text-lg">{text}</p>
        <LineButton href={button.href} on="red">{button.label}</LineButton>
      </div>
    </section>
  );
}
