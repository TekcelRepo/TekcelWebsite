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
    <section className="bg-paper bg-[url(/images/brand/pattern-red.png)] bg-[position:100%_100%] bg-no-repeat py-14 lg:pb-20">
      <div className="mx-auto w-[80%] max-w-[1440px]">
        <SectionHeading title={title} accent={accent} text={text} width="max-w-[930px]" />
        <ul data-reveal="fade" className="grid gap-x-9 gap-y-10 pt-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-y-16">
          {INDUSTRIES.map((it, i) => (
            <li
              key={it.title}
              className={`relative flex flex-col items-center justify-center px-6 py-5 text-center before:absolute before:-top-1.5 before:-right-1.5 before:h-6 before:w-13 before:border-t before:border-r before:border-brand before:transition-all hover:before:size-full after:absolute after:-bottom-1.5 after:-left-1.5 after:h-6 after:w-13 after:border-b after:border-l after:border-ink after:transition-all hover:after:size-full ${i % 2 ? "bg-[#f5f5f5]" : "bg-[#f8ebea]"}`}
            >
              <h3 className="pb-2 text-lg leading-[1.2]">{it.title}</h3>
              <Image src={`/images/industries/${it.icon}.png`} alt="" width={48} height={48} unoptimized className="icon-grow" />
            </li>
          ))}
        </ul>
        <div data-reveal="grow" className="pt-14 text-center"><LineButton href="/contact-us/" on="white">Find Talent for Your Industry</LineButton></div>
      </div>
    </section>
  );
}
