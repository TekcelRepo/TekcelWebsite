import Image from "next/image";
import { CallUs } from "@/marketing/components/CallUs";
import { careers } from "../content";

export function Careers() {
  return (
    <section className="grid gap-8 bg-fog px-(--edge) pt-14 lg:grid-cols-2 lg:items-center lg:gap-16 lg:pt-16">
      <div data-reveal="rise" className="lg:pb-16">
        <h2 className="t1 pb-4">
          {careers.title} <span className="text-signal">{careers.accent}</span>
        </h2>
        <p className="max-w-[52ch] pb-8 text-lg text-soft">{careers.text}</p>
        <CallUs />
      </div>
      <Image data-reveal="fade" src="/images/home/careers.png" alt="" width={436} height={436} sizes="(min-width: 1024px) 436px, 80vw" className="mx-auto self-end" />
    </section>
  );
}
