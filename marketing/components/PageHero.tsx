import Image from "next/image";
import { LineButton } from "./LineButton";

const LOGOS = {
  tekcel: { src: "/images/logos/tekcel.png", alt: "Tekcel", width: 802, height: 301 },
  cyber: { src: "/images/logos/cyber.png", alt: "Tekcel Cyber", width: 802, height: 318 },
  digital: { src: "/images/logos/digital.png", alt: "Tekcel Digital", width: 802, height: 314 },
  professional: { src: "/images/logos/professional.png", alt: "Tekcel Professional Services", width: 847, height: 391 },
};

type Props = { logo?: keyof typeof LOGOS; background: string; title: string; text?: string; button?: { label: string; href: string } };

/** Dark banner with the logo, used at the top of most inner pages. */
export function PageHero({ logo = "tekcel", background, title, text, button }: Props) {
  return (
    <section className="relative isolate bg-[#333] pt-20 pb-14 text-center text-white lg:pt-[140px] lg:pb-[72px]">
      <Image src={background} alt="" fill preload sizes="100vw" className="-z-10 object-cover" />
      <div className="mx-auto w-[80%] max-w-[1085px]">
        <Image {...LOGOS[logo]} alt={LOGOS[logo].alt} sizes="214px" loading="eager" className="mx-auto mb-5 w-[214px]" />
        <h1 className="pb-2.5 text-[30px] sm:text-[40px]">{title}</h1>
        {text && <p className="mx-auto max-w-[850px]">{text}</p>}
        {button && <div className="pt-5"><LineButton href={button.href} on="black">{button.label}</LineButton></div>}
      </div>
    </section>
  );
}
