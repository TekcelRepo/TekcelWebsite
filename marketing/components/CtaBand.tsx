import { Divider, type DividerShape } from "./Divider";
import { LineButton } from "./LineButton";

type Props = { title: string; accent?: string; text: string; button: { label: string; href: string }; shape?: DividerShape; fill?: string; background?: string };

/** Grey call to action above the footer. */
export function CtaBand({ title, accent, text, button, shape, fill = "#fff", background = "bg-[#efefef]" }: Props) {
  return (
    <section className={`relative bg-[url(/images/brand/pattern-net.png)] bg-[position:100%_100%] bg-no-repeat pb-16 text-center ${background} ${shape ? "pt-28" : "pt-14"}`}>
      {shape && <Divider shape={shape} flip fill={fill} className="top-0 h-[60px] sm:h-[100px]" />}
      <div data-reveal="grow" className="relative mx-auto w-[80%] max-w-[1000px]">
        <h2 className="pb-2.5 text-[34px] sm:text-[45px]">
          {title} {accent && <span className="text-brand">{accent}</span>}
        </h2>
        <p className="pb-6">{text}</p>
        <LineButton href={button.href} on="white">{button.label}</LineButton>
      </div>
    </section>
  );
}
