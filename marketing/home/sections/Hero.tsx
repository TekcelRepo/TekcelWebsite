import Image from "next/image";
import { LineButton } from "@/marketing/components/LineButton";
import { hero } from "../content";

export function Hero() {
  return (
    <section className="bg-[linear-gradient(var(--color-alt),var(--color-page))] pt-14 pb-12 lg:pt-20">
      <div className="mx-auto w-[88%] max-w-[1320px]">
        <div className="mx-auto max-w-[980px] text-center">
          <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-line bg-card px-4 py-2 text-[13px] font-bold tracking-[.08em] text-accent uppercase">
            <span aria-hidden className="size-2 rounded-full bg-brand" />
            {hero.eyebrow}
          </p>
          <h1 className="pb-6 text-[44px] leading-[1] font-extrabold tracking-[-.04em] sm:text-[72px] xl:text-[92px]">
            {hero.title.map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
          </h1>
          <p className="mx-auto max-w-[640px] pb-8 text-xl text-muted">{hero.text}</p>
          <div className="flex flex-wrap justify-center gap-3">
            {hero.buttons.map((b, i) => (
              <LineButton key={b.href} href={b.href} on="white" filled={i === 0}>{b.label}</LineButton>
            ))}
          </div>
        </div>
        <div className="grid items-end gap-5 pt-14 sm:grid-cols-[1.55fr_1fr] lg:gap-7">
          <Image
            src="/images/home/hero-business.jpg"
            alt="Tekcel technology consulting team collaborating in a modern office"
            width={1024}
            height={768}
            sizes="(min-width: 640px) 55vw, 88vw"
            className="drift aspect-[16/9] w-full rounded-[36px] object-cover shadow-[0_40px_70px_-36px_rgb(31_48_96/.55)]"
          />
          <Image
            src="/images/home/hero-healthcare.jpg"
            alt="Tekcel healthcare staffing team of professionals in scrubs"
            width={1024}
            height={768}
            sizes="(min-width: 640px) 34vw, 88vw"
            className="drift drift-late aspect-[4/3] w-full rounded-[36px] object-cover shadow-[0_40px_70px_-36px_rgb(31_48_96/.55)]"
          />
        </div>
        <p className="pt-5 text-right text-sm text-muted italic">{hero.caption}</p>
      </div>
    </section>
  );
}
