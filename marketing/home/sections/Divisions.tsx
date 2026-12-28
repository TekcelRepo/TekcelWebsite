import { FaLaptop, FaUsers } from "react-icons/fa6";
import { LineButton } from "@/marketing/components/LineButton";
import { SectionHeading } from "@/marketing/components/SectionHeading";
import { divisions } from "../content";

const { technology, staffing } = divisions;

function Half({ className, icon, title, text, children, button }: { className: string; icon: React.ReactNode; title: string; text: string; children: React.ReactNode; button: { label: string; href: string } }) {
  return (
    <div className={`flex flex-col items-start px-(--edge) py-14 lg:min-h-[640px] lg:py-20 ${className}`}>
      <span aria-hidden className="text-5xl text-signal">{icon}</span>
      <h3 className="t2 pt-8 pb-5">{title}</h3>
      <p className="max-w-[44ch] pb-8 text-lg">{text}</p>
      <p className="mt-auto w-full border-t border-ink/40 pt-5 pb-9">{children}</p>
      <LineButton href={button.href} on="white">{button.label}</LineButton>
    </div>
  );
}

/** Technology is pink and healthcare is blue here and on their own pages. */
export function Divisions() {
  return (
    <section id="tk-divisions">
      <SectionHeading title={divisions.title} text={divisions.text} className="px-(--edge) pb-12 lg:pb-16" />
      <div className="grid lg:grid-cols-2">
        <Half className="bg-petal lg:pr-14" icon={<FaLaptop />} title={technology.title} text={technology.text} button={technology.button}>{technology.list}</Half>
        <Half className="bg-sky lg:pl-14" icon={<FaUsers />} title={staffing.title} text={staffing.text} button={staffing.button}><strong>{staffing.listStrong}</strong>{staffing.list}</Half>
      </div>
    </section>
  );
}
