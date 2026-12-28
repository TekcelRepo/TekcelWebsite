import Image from "next/image";
import { LineButton } from "@/marketing/components/LineButton";
import { hero } from "../content";
import { HeroVideo } from "./HeroVideo";

export function Hero() {
  return (
    <section className="overflow-x-clip pt-8 lg:pt-12">
      <h1 className="t0 px-(--edge)">
        {hero.title.map((line) => (
          <span key={line} className="headline-line block -mb-[.16em] overflow-clip pb-[.24em]"><span>{line} </span></span>
        ))}
      </h1>
      <div className="grid gap-y-10 pt-10 lg:grid-cols-[6fr_7fr] lg:pt-12 xl:grid-cols-[5fr_8fr]">
        <div className="flex flex-col px-(--edge) lg:pr-12">
          <p className="pb-3 text-lg font-bold text-signal">{hero.eyebrow}</p>
          <p className="max-w-[60ch] pb-8">{hero.text}</p>
          <div className="flex flex-wrap gap-3.5">
            {hero.buttons.map((b) => (
              <LineButton key={b.href} href={b.href} on="white">{b.label}</LineButton>
            ))}
          </div>
        </div>
        <div className="pb-6 lg:pb-10">
          <div className="relative isolate mb-[9%] ml-(--edge) aspect-[16/11] bg-[#0f1115] sm:aspect-[16/9] lg:ml-0">
            <div className="absolute inset-0 -z-10 overflow-clip">
              <Image src="/images/home/hero-light.jpg" alt="" fill preload sizes="(min-width: 1024px) 62vw, 100vw" className="object-cover object-top" />
              <HeroVideo />
            </div>
            <Image
              src="/images/home/hero-business.jpg"
              alt="Tekcel technology consulting team collaborating in a modern office"
              width={1024}
              height={768}
              sizes="(min-width: 1024px) 38vw, 62vw"
              className="absolute top-[11%] right-0 aspect-[603/396] w-[62%] object-cover"
            />
            <Image
              src="/images/home/hero-healthcare.jpg"
              alt="Tekcel healthcare staffing team of professionals in scrubs"
              width={1024}
              height={768}
              sizes="(min-width: 1024px) 25vw, 42vw"
              className="absolute bottom-[-12%] left-[7%] aspect-[350/250] w-[41%] object-cover"
            />
          </div>
          <p className="px-(--edge) text-right text-base italic">{hero.caption}</p>
        </div>
      </div>
    </section>
  );
}
