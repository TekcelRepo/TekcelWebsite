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
    <section className="bg-fog px-(--edge) py-16 lg:py-28">
      <SectionHeading title={title} accent={accent} text={text} />
      <ul className="mt-12 grid border-t-2 border-ink sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
        {INDUSTRIES.map((it, i) => (
          <li
            key={it.title}
            data-reveal="fade"
            data-reveal-delay={(i % 4) * 90}
            className="flex items-center justify-between gap-4 border-b border-ink/25 py-6 transition-colors duration-300 hover:bg-petal sm:px-5 lg:min-h-[190px] lg:flex-col-reverse lg:items-start lg:py-7 sm:odd:border-r lg:border-r lg:nth-[4n]:border-r-0 "
          >
            <h3 className="t3">{it.title}</h3>
            <Image src={`/images/industries/${it.icon}.png`} alt="" width={48} height={48} unoptimized />
          </li>
        ))}
      </ul>
      <div className="pt-12"><LineButton href="/contact-us/" on="white">Find Talent for Your Industry</LineButton></div>
    </section>
  );
}
