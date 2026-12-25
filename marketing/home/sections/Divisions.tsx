import { FaLaptop, FaUsers } from "react-icons/fa6";
import { LineButton } from "@/marketing/components/LineButton";
import { divisions } from "../content";

const { technology, staffing } = divisions;

function Card({ className, iconClassName, icon, title, text, children }: { className: string; iconClassName: string; icon: React.ReactNode; title: string; text: string; children: React.ReactNode }) {
  return (
    <div className={`flex flex-col rounded-xl px-7 py-10 sm:p-12 ${className}`}>
      <div className="flex flex-col gap-4 pb-4 ">
        <span aria-hidden className={`icon-grow flex size-[65px] shrink-0 items-center justify-center rounded-md text-4xl ${iconClassName}`}>{icon}</span>
        <div>
          <h3 className="pb-2 text-2xl sm:text-[30px]">{title}</h3>
          <p className="leading-[1.65]">{text}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

export function Divisions() {
  return (
    <section id="tk-divisions" className="bg-alt py-16 lg:py-25">
      <div className="mx-auto w-[90%] max-w-[1400px]">
        <h2 className="pb-2.5 text-[34px] sm:text-[50px]">{divisions.title}</h2>
        <p className="pb-10 text-lg text-muted">{divisions.text}</p>
        <div data-stagger className="grid gap-6 lg:grid-cols-2">
          <Card className="border border-line bg-card text-muted [&_h3]:text-fg" iconClassName="bg-tint text-brand" icon={<FaLaptop />} title={technology.title} text={technology.text}>
            <p className="pb-6 text-base leading-7">{technology.list}</p>
            <div className="mt-auto"><LineButton href={technology.button.href} on="white">{technology.button.label}</LineButton></div>
          </Card>
          <Card className="bg-[linear-gradient(120deg,#c92815,#b3114f_60%,#5a22c0)] text-white" iconClassName="bg-black/15 text-white" icon={<FaUsers />} title={staffing.title} text={staffing.text}>
            <p className="pb-6 text-base leading-7"><strong>{staffing.listStrong}</strong>{staffing.list}</p>
            <div className="mt-auto"><LineButton href={staffing.button.href} on="red">{staffing.button.label}</LineButton></div>
          </Card>
        </div>
      </div>
    </section>
  );
}
