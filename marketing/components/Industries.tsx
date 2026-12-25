import Image from "next/image";
import { LineButton } from "./LineButton";
import { SectionHeading } from "./SectionHeading";

const INDUSTRIES = [
  { icon: "administrative", title: "Administrative" },
  { icon: "education", title: "Education" },
  { icon: "engineering", title: "Engineering" },
  { icon: "government", title: "Government" },
  { icon: "healthcare", title: "Healthcare" },
  { icon: "it", title: "Information Technology (IT)" },
  { icon: "insurance", title: "Insurance" },
  { icon: "hr", title: "Human Resources (HR)" },
];

export function Industries({ title = "Industries", accent = "We Serve", text }: { title?: string; accent?: string; text: string }) {
  return (
    <section className="bg-alt py-14 lg:pb-20">
      <div className="mx-auto w-[80%] max-w-[1440px]">
        <SectionHeading title={title} accent={accent} text={text} width="max-w-[930px]" />
        <ul data-stagger className="grid gap-4 pt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {INDUSTRIES.map((it) => (
            <li key={it.title} className="card flex items-center gap-4 rounded-full! p-3 pr-6">
              <span className="icon-tile size-16 rounded-full!"><Image src={`/images/industries/${it.icon}.png`} alt="" width={48} height={48} unoptimized className="icon-grow size-9" /></span>
              <h3 className="text-[17px] leading-[1.25] tracking-normal">{it.title}</h3>
            </li>
          ))}
        </ul>
        <div data-reveal="grow" className="pt-14 text-center"><LineButton href="/contact-us/" on="white">Find Talent for Your Industry</LineButton></div>
      </div>
    </section>
  );
}
