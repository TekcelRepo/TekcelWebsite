import { LineButton } from "@/marketing/components/LineButton";
import { SectionHeading } from "@/marketing/components/SectionHeading";
import { process } from "@/marketing/staffing/content";

/** The selection steps described on the staffing page. */
export function Process() {
  return (
    <section className="bg-page py-16 lg:py-24">
      <div className="mx-auto w-[88%] max-w-[1320px]">
        <SectionHeading title="Our Proven" accent="Process" text={process.text} />
        <ol data-stagger className="grid gap-5 pt-12 sm:grid-cols-2 lg:grid-cols-6">
          {process.steps.map((s, i) => (
            <li key={s.title} className={`card p-7 lg:col-span-2 ${i === 3 ? "lg:col-start-2" : ""} ${i === 4 ? "sm:max-lg:col-span-2" : ""}`}>
              <span aria-hidden className="icon-tile mb-5 size-12 text-xl font-extrabold">{i + 1}</span>
              <h3 className="pb-2 text-xl">{s.title}</h3>
              <p className="text-base text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="pt-10 text-center"><LineButton href="/request-talent/" on="white">Request Talent</LineButton></div>
      </div>
    </section>
  );
}
