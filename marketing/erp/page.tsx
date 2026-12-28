import Image from "next/image";
import { ArrowSteps } from "../components/ArrowSteps";
import { CtaBand } from "../components/CtaBand";
import { Industries } from "../components/Industries";
import { MediaText } from "../components/MediaText";
import { PageHero } from "../components/PageHero";
import { SectionHeading } from "../components/SectionHeading";
import { pageMetadata } from "../seo";
import { comparison, consulting, cta, hero, industries, meta, solutions, why } from "./content";

export const metadata = pageMetadata({ ...meta, path: "/erp-solutions-consulting/" });

function Subheading({ title, accent }: { title: string; accent: string }) {
  return <h3 className="t3 pt-12 pb-6 lg:pt-20">{title} <span className="text-signal">{accent}</span></h3>;
}

function Consulting() {
  return (
    <section className="bg-petal px-(--edge) py-16 lg:py-28">
      <SectionHeading title={consulting.title} accent={consulting.accent} text={consulting.text} />
      <Subheading title={consulting.subtitle} accent={consulting.subaccent} />
      <ul className="border-t-2 border-ink">
        {consulting.items.map((c) => (
          <li key={c.title} data-reveal="rise" className="grid grid-cols-[auto_1fr] items-center gap-x-6 gap-y-4 border-b border-ink/30 py-7 lg:grid-cols-[auto_5fr_6fr] lg:gap-x-12">
            <Image src={c.icon} alt="" width={116} height={116} className="w-[72px]" />
            <h4 className="t3">{c.title}</h4>
            <p className="col-span-2 lg:col-span-1">{c.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** A normal table on wide screens, one block per row on phones. */
function Comparison() {
  const [aspect, ...columns] = comparison.columns;
  return (
    <section className="px-(--edge) py-16 lg:py-28">
      <SectionHeading title={comparison.title} accent={comparison.accent} tail={comparison.tail} />
      <table className="mt-12 block w-full border-collapse text-left md:table md:table-fixed lg:mt-16">
        <thead className="sr-only md:not-sr-only md:table-header-group">
          <tr className="border-b-2 border-ink align-bottom">
            {[aspect, ...columns].map((c, i) => <th key={c} scope="col" className={`t3 py-4 pr-8 ${i ? "" : "w-[26%]"}`}>{c}</th>)}
          </tr>
        </thead>
        <tbody className="block md:table-row-group">
          {comparison.rows.map(([name, ...cells]) => (
            <tr key={name} className="block border-t-2 border-ink pt-5 pb-7 transition-colors md:table-row md:border-t-0 md:border-b md:border-ink/25 md:hover:bg-petal">
              <th scope="row" className="t3 block md:table-cell md:py-6 md:pr-8 md:align-top">{name}</th>
              {cells.map((c, i) => (
                <td key={c} className="block pt-3 md:table-cell md:py-6 md:pr-8 md:align-top">
                  <span aria-hidden className="block text-base font-bold text-signal md:hidden">{columns[i]}</span>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default function ErpPage() {
  return (
    <>
      <PageHero {...hero} />
      <MediaText {...why} imageRight tone="bg-sky" />
      <section className="px-(--edge) py-16 lg:py-28">
        <SectionHeading title={solutions.title} accent={solutions.accent} text={solutions.text} />
        <Subheading title={solutions.subtitle} accent={solutions.subaccent} />
        <ArrowSteps items={solutions.items} />
      </section>
      <Consulting />
      <Comparison />
      <Industries text={industries} />
      <CtaBand {...cta} />
    </>
  );
}
