import Image from "next/image";
import { SampleTag } from "@/marketing/components/SampleTag";
import { SectionHeading } from "@/marketing/components/SectionHeading";
import { articles } from "@/marketing/sample";

/** Article previews without links: the articles do not exist yet. */
export function Insights() {
  return (
    <section className="bg-alt py-16 lg:py-24">
      <div className="mx-auto w-[88%] max-w-[1320px]">
        <SampleTag />
        <SectionHeading title="Latest" accent="Articles" text="Practical advice on hiring, careers and technology." />
        <ul data-stagger className="grid gap-6 pt-12 md:grid-cols-3">
          {articles.map((a) => (
            <li key={a.title} className="card overflow-hidden">
              <Image src={a.image} alt="" width={600} height={400} sizes="(min-width: 768px) 28vw, 88vw" className="aspect-[3/2] w-full object-cover object-[50%_30%]" />
              <div className="p-6 lg:p-7">
                <p className="pb-2 text-[15px] font-semibold text-accent">{a.field}</p>
                <h3 className="text-xl">{a.title}</h3>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
