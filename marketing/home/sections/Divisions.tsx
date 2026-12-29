import Image from "next/image";
import { FaLaptop, FaUsers } from "react-icons/fa6";
import { LineButton } from "@/marketing/components/LineButton";
import { SectionHeading } from "@/marketing/components/SectionHeading";
import { divisions } from "../content";
import { HeroVideo } from "./HeroVideo";

const { technology, staffing } = divisions;
const SIZES = "(min-width: 1440px) 650px, (min-width: 1024px) 46vw, 92vw";

type CardProps = { media: React.ReactNode; icon: React.ReactNode; title: string; text: string; children: React.ReactNode; button: { label: string; href: string } };

/** The rows of both cards share one grid, so titles, lists and buttons stay level. */
function Card({ media, icon, title, text, children, button }: CardProps) {
  return (
    <article data-reveal="rise" className="row-span-5 grid grid-rows-subgrid gap-0 bg-white">
      <div className="relative aspect-[2/1] overflow-clip bg-header">{media}</div>
      <h3 className="t3 flex items-start gap-4 px-6 pt-8 pb-3 text-[clamp(1.5rem,2.1vw,1.9rem)]! lg:px-6 xl:px-10">
        <span aria-hidden className="pt-0.5 text-signal">{icon}</span>
        {title}
      </h3>
      <p className="px-6 pb-6 text-lg text-soft lg:px-6 xl:px-10">{text}</p>
      <p className="mx-6 border-t border-ink/15 pt-5 pb-7 lg:mx-6 xl:mx-10">{children}</p>
      <div className="px-6 pb-9 lg:px-6 lg:pb-10 xl:px-10"><LineButton href={button.href} on="white">{button.label}</LineButton></div>
    </article>
  );
}

export function Divisions() {
  return (
    <section id="tk-divisions" className="bg-fog px-(--edge) py-14 lg:py-24">
      <SectionHeading title={divisions.title} text={divisions.text} />
      <div className="grid gap-6 pt-9 lg:grid-cols-2 lg:gap-8 lg:pt-12">
        <Card
          media={
            <>
              <Image src="/images/home/hero-light.jpg" alt="" fill sizes={SIZES} className="object-cover object-top" />
              <HeroVideo />
            </>
          }
          icon={<FaLaptop />}
          title={technology.title}
          text={technology.text}
          button={technology.button}
        >
          {technology.list}
        </Card>
        <Card
          media={<Image src="/images/home/hero-healthcare.jpg" alt="Tekcel healthcare staffing team of professionals in scrubs" fill sizes={SIZES} className="object-cover object-[50%_30%]" />}
          icon={<FaUsers />}
          title={staffing.title}
          text={staffing.text}
          button={staffing.button}
        >
          <strong>{staffing.listStrong}</strong>
          {staffing.list}
        </Card>
      </div>
    </section>
  );
}
