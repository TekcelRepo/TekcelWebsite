import Image from "next/image";
import { LineButton } from "@/marketing/components/LineButton";
import { about } from "../content";

export function About() {
  return (
    <section className="grid gap-10 px-(--edge) py-14 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-24">
      <Image data-reveal="fade" src="/images/home/about.png" alt="" width={650} height={488} sizes="(min-width: 1024px) 46vw, 92vw" className="w-full" />
      <div data-reveal="rise">
        <p className="flex items-center gap-2.5 pb-3 font-bold text-signal">
          <Image src="/images/brand/mark.png" alt="" width={24} height={25} unoptimized />
          {about.eyebrow}
        </p>
        <h2 className="t1 pb-6">
          {about.title} <span className="text-signal">{about.accent}</span>
        </h2>
        {about.paragraphs.map((p) => (
          <p key={p} className="pb-4 text-lg text-soft">{p}</p>
        ))}
        <p className="t3 pt-2 pb-7"><strong>Global Talent Network</strong> <span className="font-normal">for Sourcing</span></p>
        <LineButton href={about.button.href} on="white">{about.button.label}</LineButton>
      </div>
    </section>
  );
}
