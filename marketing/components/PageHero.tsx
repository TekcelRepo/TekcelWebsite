import Image from "next/image";
import { LineButton } from "./LineButton";

const LOGOS = {
  tekcel: { src: "/images/logos/tekcel-ink.png", alt: "Tekcel", width: 802, height: 301 },
  cyber: { src: "/images/logos/cyber-ink.png", alt: "Tekcel Cyber", width: 802, height: 318 },
  digital: { src: "/images/logos/digital-ink.png", alt: "Tekcel Digital", width: 802, height: 314 },
  professional: { src: "/images/logos/professional-ink.png", alt: "Tekcel Professional Services", width: 847, height: 391 },
};

type Props = { logo?: keyof typeof LOGOS; background: string; title: string; text?: string; button?: { label: string; href: string } };

/** Opening of most inner pages: text on the left, red panel with the page's texture and logo on the right. */
export function PageHero({ logo = "tekcel", background, title, text, button }: Props) {
  return (
    <section className="grid gap-9 bg-fog px-(--edge) py-10 lg:grid-cols-2 lg:items-center lg:gap-14 lg:py-16">
      <div>
        <h1 className="t0">{title}</h1>
        {text && <p className="max-w-[60ch] pt-5 text-lg text-soft">{text}</p>}
        {button && <div className="pt-7"><LineButton href={button.href} on="white">{button.label}</LineButton></div>}
      </div>
      <div className="relative isolate flex aspect-[2/1] items-center justify-center overflow-clip bg-brand">
        <Image src={background} alt="" fill preload sizes="(min-width: 1024px) 46vw, 92vw" className="-z-10 object-cover mix-blend-screen" />
        <div className="bg-white px-7 py-5 lg:px-10 lg:py-7">
          <Image {...LOGOS[logo]} alt={LOGOS[logo].alt} sizes="240px" loading="eager" className="w-[150px] lg:w-[230px]" />
        </div>
      </div>
    </section>
  );
}
