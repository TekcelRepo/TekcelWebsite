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

export function Industries({ title = "Industries", accent = "We Serve", text, fog }: { title?: string; accent?: string; text: string; fog?: boolean }) {
  return (
    <section className={`px-(--edge) py-14 lg:py-24 ${fog ? "bg-fog" : ""}`}>
      <SectionHeading title={title} accent={accent} text={text} />
      <ul className="mt-9 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-6">
        {INDUSTRIES.map((it, i) => (
          <li
            key={it.title}
            data-reveal="fade"
            data-reveal-delay={(i % 4) * 90}
            className="flex items-center gap-5 border border-ink/10 bg-white p-5 transition-colors duration-300 hover:border-signal lg:flex-col lg:items-start lg:p-7"
          >
            <Image src={`/images/industries/${it.icon}.png`} alt="" width={48} height={48} unoptimized />
            <h3 className="t3">{it.title}</h3>
          </li>
        ))}
      </ul>
      <div className="pt-9 lg:pt-12"><LineButton href="/contact-us/" on="white">Find Talent for Your Industry</LineButton></div>
    </section>
  );
}
