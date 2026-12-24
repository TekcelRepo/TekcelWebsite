import Image from "next/image";
import { CallUs } from "@/marketing/components/CallUs";
import { careers } from "../content";

export function Careers() {
  return (
    <section className="bg-slate py-14 text-white">
      <div className="mx-auto grid w-[80%] max-w-[1440px] items-center gap-9 lg:grid-cols-2">
        <div data-reveal="left">
          <h2 className="pb-2.5 text-[34px] sm:text-[45px]">
            {careers.title} <span className="text-brand">{careers.accent}</span>
          </h2>
          <p className="max-w-[447px] pb-5">{careers.text}</p>
          <CallUs />
        </div>
        <Image data-reveal="right" src="/images/home/careers.png" alt="" width={436} height={436} sizes="(min-width: 1024px) 436px, 80vw" className="mx-auto" />
      </div>
    </section>
  );
}
