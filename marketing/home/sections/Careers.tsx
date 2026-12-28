import Image from "next/image";
import { CallUs } from "@/marketing/components/CallUs";
import { careers } from "../content";

export function Careers() {
  return (
    <section className="grid bg-petal px-(--edge) pt-16 lg:grid-cols-[7fr_5fr] lg:items-end lg:gap-16 lg:pt-20">
      <div data-reveal="rise" className="pb-14 lg:pb-24">
        <h2 className="t1 pb-7">
          {careers.title} <span className="text-signal">{careers.accent}</span>
        </h2>
        <p className="max-w-[46ch] pb-10 text-lg">{careers.text}</p>
        <CallUs />
      </div>
      <Image data-reveal="fade" src="/images/home/careers.png" alt="" width={436} height={436} sizes="(min-width: 1024px) 436px, 80vw" className="mx-auto" />
    </section>
  );
}
