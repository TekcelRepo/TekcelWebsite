import Image from "next/image";
import { Divider } from "@/marketing/components/Divider";
import { LineButton } from "@/marketing/components/LineButton";
import { about } from "../content";

export function About() {
  return (
    <section className="relative bg-white bg-[url(/images/brand/pattern-squares.png)] bg-no-repeat pt-14 pb-36 lg:pt-22 lg:pb-40">
      <div className="mx-auto grid w-[80%] max-w-[1440px] items-center gap-9 text-center lg:grid-cols-[1.54fr_1fr] lg:text-left">
        <div data-reveal="left">
          <p className="flex items-center justify-center gap-2.5 text-2xl font-bold text-brand lg:justify-start">
            <Image src="/images/brand/mark.png" alt="" width={24} height={25} unoptimized />
            {about.eyebrow}
          </p>
          <h2 className="pb-5 text-[30px] sm:text-[40px]">
            {about.title} <span className="text-brand">{about.accent}</span>
          </h2>
          {about.paragraphs.map((p) => (
            <p key={p} className="pb-4">{p}</p>
          ))}
          <p className="pb-5 italic"><strong>Global Talent Network</strong> for Sourcing</p>
          <LineButton href={about.button.href} on="white">{about.button.label}</LineButton>
        </div>
        <Image data-reveal="right" src="/images/home/about.png" alt="" width={650} height={488} sizes="(min-width: 1024px) 31vw, 80vw" className="mx-auto w-full max-w-[520px]" />
      </div>
      <Divider shape="valley" className="bottom-0 h-[60px] sm:h-[100px]" />
    </section>
  );
}
