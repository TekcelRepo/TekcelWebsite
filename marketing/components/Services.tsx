import { type Pill, NumberedPills } from "./NumberedPills";
import { SectionHeading } from "./SectionHeading";

export function Services({ title, accent, text, items }: { title: string; accent: string; text?: string; items: Pill[] }) {
  return (
    <section className="bg-fog px-(--edge) py-14 lg:py-24">
      <SectionHeading title={title} accent={accent} text={text} />
      <NumberedPills items={items} />
    </section>
  );
}
