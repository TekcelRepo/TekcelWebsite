import Image from "next/image";
import { LineButton } from "@/marketing/components/LineButton";
import { hero } from "../content";

export function Hero() {
  return (
    <section className="grid gap-10 bg-fog px-(--edge) py-10 lg:grid-cols-2 lg:items-center lg:gap-14 lg:py-16">
      <div>
        <h1 className="t0 pb-5">
          {hero.title.map((line) => (
            <span key={line} className="headline-line block -mb-[.12em] overflow-clip pb-[.2em]"><span>{line} </span></span>
          ))}
        </h1>
        <p className="t3 pb-4 text-signal">{hero.eyebrow}</p>
        <p className="max-w-[60ch] pb-8 text-lg text-soft">{hero.text}</p>
        <div className="flex flex-wrap gap-3.5">
          {hero.buttons.map((b) => (
            <LineButton key={b.href} href={b.href} on="white">{b.label}</LineButton>
          ))}
        </div>
      </div>
      <figure>
        <Image
          src="/images/home/hero-business.jpg"
          alt="Tekcel technology consulting team collaborating in a modern office"
          width={1024}
          height={768}
          preload
          sizes="(min-width: 1440px) 640px, (min-width: 1024px) 46vw, 92vw"
          className="aspect-[4/3] w-full object-cover lg:aspect-[8/7]"
        />
        <figcaption className="pt-3 text-base text-soft italic">{hero.caption}</figcaption>
      </figure>
    </section>
  );
}
