import Image from "next/image";
import { LineButton } from "@/marketing/components/LineButton";
import { about } from "../content";

export function About() {
  return (
    <section className="px-(--edge) py-16 lg:py-28">
      <div data-reveal="rise">
        <p className="flex items-center gap-2.5 pb-4 text-lg font-bold text-signal">
          <Image src="/images/brand/mark.png" alt="" width={24} height={25} unoptimized />
          {about.eyebrow}
        </p>
        <h2 className="t1 max-w-[19ch]">
          {about.title} <span className="text-signal">{about.accent}</span>
        </h2>
      </div>
      <div className="grid gap-12 pt-10 lg:grid-cols-12 lg:items-center lg:pt-16">
        <Image data-reveal="wipe" src="/images/home/about.png" alt="" width={650} height={488} sizes="(min-width: 1024px) 40vw, 90vw" className="w-full lg:col-span-5" />
        <div data-reveal="rise" className="lg:col-span-7">
          <div className="gap-12 sm:columns-2">
            {about.paragraphs.map((p) => (
              <p key={p} className="break-inside-avoid pb-5">{p}</p>
            ))}
          </div>
          <p className="t3 border-t-2 border-ink pt-5 pb-7"><strong>Global Talent Network</strong> <span className="font-normal">for Sourcing</span></p>
          <LineButton href={about.button.href} on="white">{about.button.label}</LineButton>
        </div>
      </div>
    </section>
  );
}
