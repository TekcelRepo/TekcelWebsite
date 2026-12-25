import Image from "next/image";
import { LineButton } from "./LineButton";

const LOGOS = {
  tekcel: { src: "/images/logos/tekcel-ink.png", alt: "Tekcel", width: 802, height: 301 },
  cyber: { src: "/images/logos/cyber-ink.png", alt: "Tekcel Cyber", width: 802, height: 318 },
  digital: { src: "/images/logos/digital-ink.png", alt: "Tekcel Digital", width: 802, height: 314 },
  professional: { src: "/images/logos/professional-ink.png", alt: "Tekcel Professional Services", width: 847, height: 391 },
};

type Props = { logo?: keyof typeof LOGOS; background: string; title: string; text?: string; button?: { label: string; href: string } };

/** Light banner with the logo, used at the top of most inner pages. */
export function PageHero({ logo = "tekcel", background, title, text, button }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-alt pt-20 pb-16 text-center lg:pt-28 lg:pb-24">
      <Image src={background} alt="" fill preload sizes="100vw" className="to-light -z-20 object-cover" />
      <span aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_90%_at_50%_0,#fff,transparent),linear-gradient(120deg,rgb(230_237_250/.85),rgb(255_238_234/.8))]" />
      <div className="mx-auto w-[86%] max-w-[1000px]">
        <Image {...LOGOS[logo]} alt={LOGOS[logo].alt} sizes="214px" loading="eager" className="mx-auto mb-7 w-[190px]" />
        <h1 className="pb-4 text-[36px] font-extrabold sm:text-[58px] sm:leading-[1.05]">{title}</h1>
        {text && <p className="mx-auto max-w-[760px] text-lg text-muted">{text}</p>}
        {button && <div className="pt-7"><LineButton href={button.href} on="black">{button.label}</LineButton></div>}
      </div>
    </section>
  );
}
