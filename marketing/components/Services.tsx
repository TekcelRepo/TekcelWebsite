import { type Pill, NumberedPills } from "./NumberedPills";
import { SectionHeading } from "./SectionHeading";

/** Grey section with a heading and the numbered bars. */
export function Services({ title, accent, text, items, className = "bg-[#efefef]" }: { title: string; accent: string; text?: string; items: Pill[]; className?: string }) {
  return (
    <section className={`py-14 lg:py-20 ${className}`}>
      <div className="mx-auto w-[80%] max-w-[1440px]">
        <SectionHeading title={title} accent={accent} text={text} width="max-w-[936px]" />
        <NumberedPills items={items} />
      </div>
    </section>
  );
}
