import Image from "next/image";
import { LineButton } from "@/marketing/components/LineButton";
import { hero } from "../content";
import { HeroVideo } from "./HeroVideo";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-page">
      <div aria-hidden className="absolute inset-0 -z-10">
        <Image src="/images/home/hero-light.jpg" alt="" fill preload sizes="100vw" className="object-cover object-top" />
        <HeroVideo />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(9_11_21/.8),rgb(9_11_21/.1)_70%),linear-gradient(transparent_70%,var(--color-page))]" />
      </div>
      <div className="mx-auto grid w-[88%] max-w-[1560px] items-center gap-14 py-16 lg:min-h-[calc(100svh-86px)] lg:grid-cols-[1.35fr_1fr] lg:py-20">
        <div>
          <p className="flex items-center gap-3 pb-6 text-sm font-bold text-accent">
            <span aria-hidden className="h-px w-12 bg-brand" />
            {hero.eyebrow}
          </p>
          <h1 className="pb-7 text-[38px] leading-[1.02] font-extrabold sm:text-[64px] min-[1400px]:text-[82px]">
            {hero.title.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <span className={`rise block ${i ? "glow-text" : ""}`} style={{ animationDelay: `${i * 140}ms` }}>{line}</span>
              </span>
            ))}
          </h1>
          <p className="max-w-[640px] pb-9 text-lg text-[#ccd2e6]">{hero.text}</p>
          <div className="flex flex-wrap gap-3.5">
            {hero.buttons.map((b) => (
              <LineButton key={b.href} href={b.href} on="black">{b.label}</LineButton>
            ))}
          </div>
        </div>
        <div>
          <div className="grid grid-cols-2 gap-4">
            <Image
              src="/images/home/hero-business.jpg"
              alt="Tekcel technology consulting team collaborating in a modern office"
              width={1024}
              height={768}
              sizes="(min-width: 1024px) 40vw, 60vw"
              className="aspect-[3/4.4] w-full rounded-xl object-cover object-[35%_50%]"
            />
            <Image
              src="/images/home/hero-healthcare.jpg"
              alt="Tekcel healthcare staffing team of professionals in scrubs"
              width={1024}
              height={768}
              sizes="(min-width: 1024px) 40vw, 60vw"
              className="mt-14 aspect-[3/4.4] w-full rounded-xl object-cover object-[38%_50%]"
            />
          </div>
          <p className="pt-4 text-sm text-[#ccd2e6] italic">{hero.caption}</p>
        </div>
      </div>
    </section>
  );
}
