import Image from "next/image";
import { LineButton } from "@/marketing/components/LineButton";
import { hero } from "../content";
import { HeroVideo } from "./HeroVideo";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#0f1115] text-white">
      <div className="absolute inset-0 -z-10">
        <Image src="/images/home/hero-poster.jpg" alt="" fill preload sizes="100vw" className="object-cover object-top" />
        <HeroVideo />
        <div className="absolute inset-0 bg-black/30 lg:bg-transparent lg:bg-linear-to-r lg:from-black/60 lg:to-transparent" />
      </div>
      <div className="mx-auto grid w-[90%] max-w-[1600px] items-center gap-16 py-20 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <p className="flex items-center gap-2.5 pb-7 text-[13px] font-bold uppercase tracking-[2px] text-brand">
            <span aria-hidden className="h-0.5 w-7 bg-brand" />
            {hero.eyebrow}
          </p>
          <h1 className="pb-4 text-[36px] leading-[1.1] font-extrabold sm:text-[46px] xl:text-[56px]">
            {hero.title.map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
          </h1>
          <p className="max-w-[520px] pb-7 text-lg leading-[1.7] text-mist">{hero.text}</p>
          <div className="flex flex-wrap gap-3.5">
            {hero.buttons.map((b) => (
              <LineButton key={b.href} href={b.href} on="black">{b.label}</LineButton>
            ))}
          </div>
        </div>
        <div className="mx-auto w-full max-w-[700px]">
          <div className="relative pb-[16%]">
            <Image
              src="/images/home/hero-business.jpg"
              alt="Tekcel technology consulting team collaborating in a modern office"
              width={1024}
              height={768}
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="aspect-[603/396] w-full rounded-[20px] object-cover"
            />
            <Image
              src="/images/home/hero-healthcare.jpg"
              alt="Tekcel healthcare staffing team of professionals in scrubs"
              width={1024}
              height={768}
              sizes="(min-width: 1024px) 26vw, 52vw"
              className="absolute bottom-0 left-[-5%] aspect-[350/240] w-[58%] rounded-[16px] border-[5px] border-[#0f1115] object-cover"
            />
          </div>
          <p className="pt-4 text-right text-[12.5px] italic text-mist">{hero.caption}</p>
        </div>
      </div>
    </section>
  );
}
