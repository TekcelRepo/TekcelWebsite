import Image from "next/image";
import { LineButton } from "./LineButton";

const LOGOS = {
  tekcel: { src: "/images/logos/tekcel-ink.png", alt: "Tekcel", width: 802, height: 301 },
  cyber: { src: "/images/logos/cyber-ink.png", alt: "Tekcel Cyber", width: 802, height: 318 },
  digital: { src: "/images/logos/digital-ink.png", alt: "Tekcel Digital", width: 802, height: 314 },
  professional: { src: "/images/logos/professional-ink.png", alt: "Tekcel Professional Services", width: 847, height: 391 },
};

type Props = { logo?: keyof typeof LOGOS; background: string; title: string; text?: string; button?: { label: string; href: string } };

/** Opening of most inner pages: headline on white above a red band with the page's texture. */
export function PageHero({ logo = "tekcel", background, title, text, button }: Props) {
  return (
    <section>
      <div className="grid gap-x-12 gap-y-8 px-(--edge) pt-10 pb-10 lg:grid-cols-12 lg:items-end lg:pt-16 lg:pb-14">
        <h1 className={`t1 ${text || button ? "lg:col-span-8" : "lg:col-span-11"}`}>{title}</h1>
        {(text || button) && (
          <div className="lg:col-span-4 lg:pb-2">
            {text && <p className="text-lg">{text}</p>}
            {button && <div className="pt-6"><LineButton href={button.href} on="white">{button.label}</LineButton></div>}
          </div>
        )}
      </div>
      <div className="relative isolate h-[clamp(120px,17vw,280px)] overflow-clip bg-brand">
        <Image src={background} alt="" fill preload sizes="100vw" className="drift object-cover mix-blend-screen" />
        <div className="absolute right-0 bottom-0 bg-white py-4 pr-(--edge) pl-6 lg:py-6 lg:pl-9">
          <Image {...LOGOS[logo]} alt={LOGOS[logo].alt} sizes="210px" loading="eager" className="w-[130px] lg:w-[210px]" />
        </div>
      </div>
    </section>
  );
}
