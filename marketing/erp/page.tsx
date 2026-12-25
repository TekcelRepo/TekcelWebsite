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
  return <h3 data-reveal="grow" className="pt-8 pb-10 text-center text-[28px] sm:text-[35px]">{title} <span className="text-brand">{accent}</span></h3>;
}

function Consulting() {
  return (
    <section className="bg-page py-16 lg:py-28">
      <div className="mx-auto w-[88%] max-w-[1320px]">
        <SectionHeading title={consulting.title} accent={consulting.accent} text={consulting.text} width="max-w-[760px]" />
        <Subheading title={consulting.subtitle} accent={consulting.subaccent} />
        <ul data-stagger className="flex flex-wrap justify-center gap-6">
          {consulting.items.map((c) => (
            <li key={c.title} className="card w-full p-8 md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
              <Image src={c.icon} alt="" width={116} height={116} className="icon-grow mb-6 w-[76px]" />
              <h4 className="pb-2.5 text-xl">{c.title}</h4>
              <p className="text-muted">{c.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** A normal table on wide screens, one card per row on phones. */
function Comparison() {
  const [aspect, ...columns] = comparison.columns;
  return (
    <section className="bg-alt py-16 lg:py-20">
      <div className="relative mx-auto w-[88%] max-w-[1320px]">
        <SectionHeading title={comparison.title} accent={comparison.accent} tail={comparison.tail} width="max-w-[640px]" />
        <table data-reveal="grow" className="mt-6 block w-full border-collapse text-center md:table md:table-fixed md:overflow-hidden md:rounded-3xl md:bg-card">
          <thead className="sr-only md:not-sr-only md:table-header-group">
            <tr className="bg-solid text-xl text-white">
              {[aspect, ...columns].map((c, i) => <th key={c} scope="col" className={`px-6 py-4 text-left ${i ? "" : "w-[28%]"}`}>{c}</th>)}
            </tr>
          </thead>
          <tbody className="block md:table-row-group">
            {comparison.rows.map(([name, ...cells]) => (
              <tr key={name} className="mb-5 block overflow-hidden rounded-2xl border border-line bg-card md:table-row md:rounded-none md:border-0 md:border-b md:hover:bg-tint">
                <th scope="row" className="block bg-solid px-4 py-2 font-bold text-white md:table-cell md:bg-transparent md:px-6 md:text-left md:text-fg">{name}</th>
                {cells.map((c, i) => (
                  <td key={c} className="block px-4 py-2.5 md:table-cell text-left text-muted md:px-6 md:py-4">
                    <span aria-hidden className="block text-sm font-bold text-accent md:hidden">{columns[i]}</span>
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
      <MediaText {...why} className="bg-page" />
      <section className="bg-alt py-14 lg:py-20">
        <div className="mx-auto w-[88%] max-w-[1320px]">
          <SectionHeading title={solutions.title} accent={solutions.accent} text={solutions.text} width="max-w-[760px]" />
          <Subheading title={solutions.subtitle} accent={solutions.subaccent} />
          <ArrowSteps items={solutions.items} />
        </div>
      </section>
      <Consulting />
      <Comparison />
      <Industries text={industries} />
      <CtaBand {...cta} />
    </>
  );
}
