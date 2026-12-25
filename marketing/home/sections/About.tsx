import Image from "next/image";
import { LineButton } from "@/marketing/components/LineButton";
import { about } from "../content";

export function About() {
  return (
    <section className="bg-page py-16 lg:py-28">
      <div className="mx-auto grid w-[86%] max-w-[1320px] items-center gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
        <div data-reveal="left">
          <p className="flex items-center gap-2.5 pb-4 text-lg font-bold text-accent">
            <Image src="/images/brand/mark.png" alt="" width={24} height={25} unoptimized />
            {about.eyebrow}
          </p>
          <h2 className="pb-6 text-[34px] sm:text-[54px]">
            {about.title} <span className="text-brand">{about.accent}</span>
          </h2>
          {about.paragraphs.map((p) => (
            <p key={p} className="pb-4 text-muted">{p}</p>
          ))}
          <p className="pb-5 italic"><strong>Global Talent Network</strong> for Sourcing</p>
          <LineButton href={about.button.href} on="white">{about.button.label}</LineButton>
        </div>
        <div data-reveal="right" className="picture-frame bg-none! bg-white border border-line">
          <Image src="/images/home/about.png" alt="" width={650} height={488} sizes="(min-width: 1024px) 31vw, 80vw" className="mx-auto w-full max-w-[520px]" />
        </div>
      </div>
    </section>
  );
}
