import Image from "next/image";
import { ArrowSteps } from "../components/ArrowSteps";
import { CtaBand } from "../components/CtaBand";
import { Divider } from "../components/Divider";
import { Industries } from "../components/Industries";
import { MediaText } from "../components/MediaText";
import { PageHero } from "../components/PageHero";
import { SectionHeading } from "../components/SectionHeading";
import { pageMetadata } from "../seo";
import { comparison, consulting, cta, hero, industries, meta, solutions, why } from "./content";

export const metadata = pageMetadata({ ...meta, path: "/erp-solutions-consulting/" });

function Subheading({ title, accent }: { title: string; accent: string }) {
  return <h3 data-reveal="grow" className="pt-8 pb-10 text-center text-[28px] sm:text-[35px]">{title} <span className="text-brand">{accent}</span></h3>;
}

function Consulting() {
  return (
    <section className="bg-white bg-[url(/images/brand/pattern-squares.png)] bg-no-repeat pt-14 lg:pt-20">
      <div className="mx-auto w-[80%] max-w-[1440px]">
        <SectionHeading title={consulting.title} accent={consulting.accent} text={consulting.text} width="max-w-[760px]" />
        <Subheading title={consulting.subtitle} accent={consulting.subaccent} />
        <ul className="flex flex-wrap justify-center gap-9">
          {consulting.items.map((c) => (
            <li key={c.title} className="group relative w-full overflow-hidden rounded-[20px] border border-brand bg-white px-5 pt-10 pb-6 text-center before:absolute before:inset-0 before:bg-brand before:transition-[clip-path] before:duration-300 before:ease-in before:[clip-path:circle(50px_at_0_0)] hover:before:[clip-path:circle(150%_at_0_0)] md:w-[calc(50%-18px)] lg:w-[calc(33.333%-24px)]">
              <Image src={c.icon} alt="" width={116} height={116} className="icon-grow relative mx-auto mb-8 w-[70px]" />
              <h4 className="relative pb-2.5 text-xl transition-colors duration-300 group-hover:text-white">{c.title}</h4>
              <p className="relative transition-colors duration-300 group-hover:text-white">{c.text}</p>
            </li>
          ))}
        </ul>
      </div>
      <div aria-hidden className="mx-auto mt-4 h-[100px] w-[114px] bg-[#efefef] [clip-path:polygon(50%_0,100%_100%,0_100%)]" />
    </section>
  );
}

/** A normal table on wide screens, one card per row on phones. */
function Comparison() {
  const [aspect, ...columns] = comparison.columns;
  return (
    <section className="relative bg-[#efefef] py-14 lg:py-20">
      <Divider shape="chevron" className="top-0 h-[350px]" />
      <div className="relative mx-auto w-[80%] max-w-[1440px]">
        <SectionHeading title={comparison.title} accent={comparison.accent} tail={comparison.tail} width="max-w-[640px]" />
        <table data-reveal="grow" className="mt-6 block w-full border-collapse text-center md:table md:table-fixed">
          <thead className="sr-only md:not-sr-only md:table-header-group">
            <tr className="bg-brand font-heading text-xl text-white">
              {[aspect, ...columns].map((c, i) => <th key={c} scope="col" className={`border border-black px-6 py-2.5 ${i ? "" : "w-[28%]"}`}>{c}</th>)}
            </tr>
          </thead>
          <tbody className="block md:table-row-group">
            {comparison.rows.map(([name, ...cells]) => (
              <tr key={name} className="mb-5 block border border-black transition-colors hover:bg-[#f5f5f5] md:table-row">
                <th scope="row" className="block bg-brand px-4 py-2 font-bold text-white md:table-cell md:border md:border-black md:bg-transparent md:px-6 md:text-ink">{name}</th>
                {cells.map((c, i) => (
                  <td key={c} className="block px-4 py-2.5 md:table-cell md:border md:border-black md:px-6 md:py-1.5">
                    <span aria-hidden className="block text-sm font-bold text-brand-dark md:hidden">{columns[i]}</span>
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function ErpPage() {
  return (
    <>
      <PageHero {...hero} />
      <MediaText {...why} className="bg-white bg-[url(/images/brand/pattern-red.png)] bg-[position:100%_100%] bg-no-repeat" />
      <section className="bg-[#f0eeee] py-14 lg:py-20">
        <div className="mx-auto w-[80%] max-w-[1440px]">
          <SectionHeading title={solutions.title} accent={solutions.accent} text={solutions.text} width="max-w-[760px]" />
          <Subheading title={solutions.subtitle} accent={solutions.subaccent} />
          <ArrowSteps items={solutions.items} />
        </div>
      </section>
      <Consulting />
      <Comparison />
      <Industries text={industries} />
      <CtaBand {...cta} shape="arch" />
    </>
  );
}
