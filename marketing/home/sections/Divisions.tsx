import { FaLaptop, FaUsers } from "react-icons/fa6";
import { LineButton } from "@/marketing/components/LineButton";
import { divisions } from "../content";

const { technology, staffing } = divisions;

function Card({ className, iconClassName, icon, title, text, children }: { className: string; iconClassName: string; icon: React.ReactNode; title: string; text: string; children: React.ReactNode }) {
  return (
    <div className={`flex flex-col rounded-[20px] px-6 py-9 sm:px-[38px] sm:py-11 ${className}`}>
      <div className="flex flex-col gap-4 pb-4 sm:flex-row">
        <span aria-hidden className={`icon-grow flex size-[65px] shrink-0 items-center justify-center rounded-2xl text-4xl ${iconClassName}`}>{icon}</span>
        <div>
          <h3 className="pb-2 text-lg text-white">{title}</h3>
          <p className="leading-[1.65]">{text}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

export function Divisions() {
  return (
    <section id="tk-divisions" className="bg-[#f6f5f3] py-16 lg:py-25">
      <div className="mx-auto w-[88.9%] max-w-[1600px]">
        <h2 className="pb-2.5 text-center text-[26px]">{divisions.title}</h2>
        <p className="pb-10 text-center text-[17px] text-[#5a606b]">{divisions.text}</p>
        <div className="grid gap-[38px] lg:grid-cols-2">
          <Card className="bg-header text-mist" iconClassName="bg-white/10 text-brand" icon={<FaLaptop />} title={technology.title} text={technology.text}>
            <p className="pb-6 text-sm leading-7">{technology.list}</p>
            <div className="mt-auto"><LineButton href={technology.button.href} on="black">{technology.button.label}</LineButton></div>
          </Card>
          <Card className="bg-brand text-white" iconClassName="bg-black/15 text-white" icon={<FaUsers />} title={staffing.title} text={staffing.text}>
            <p className="pb-6 text-sm leading-7"><strong>{staffing.listStrong}</strong>{staffing.list}</p>
            <div className="mt-auto"><LineButton href={staffing.button.href} on="red">{staffing.button.label}</LineButton></div>
          </Card>
        </div>
      </div>
    </section>
  );
}
