import Image from "next/image";
import { CallUs } from "@/marketing/components/CallUs";
import { LineButton } from "@/marketing/components/LineButton";
import { careers } from "../content";

export function Careers() {
  return (
    <section id="careers" className="bg-page py-16 lg:py-28">
      <div className="mx-auto grid w-[86%] max-w-[1320px] items-center gap-9 lg:grid-cols-2">
        <div data-reveal="left">
          <h2 className="pb-4 text-[34px] sm:text-[54px]">
            {careers.title} <span className="text-brand">{careers.accent}</span>
          </h2>
          <p className="max-w-[447px] pb-7 text-lg text-muted">{careers.text}</p>
          <div className="flex flex-wrap gap-3.5 pb-8">
            {careers.buttons.map((b) => <LineButton key={b.href} href={b.href} on="white">{b.label}</LineButton>)}
          </div>
          <CallUs />
        </div>
        <div data-reveal="right">
          <Image src="/images/stock/home-careers.jpg" alt="Colleague helping a new employee at a computer" width={1280} height={960} sizes="(min-width: 1024px) 44vw, 88vw" className="aspect-[4/3] w-full rounded-[36px] object-cover" />
        </div>
      </div>
    </section>
  );
}
