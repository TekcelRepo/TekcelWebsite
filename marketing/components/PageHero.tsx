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
    <section className="relative isolate overflow-hidden bg-deep pt-16 pb-14 lg:pt-32 lg:pb-20">
      <Image src={background} alt="" fill preload sizes="100vw" className="-z-20 object-cover opacity-50" />
      <span aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(45%_110%_at_100%_60%,rgb(211_20_95/.6),transparent),radial-gradient(40%_90%_at_70%_0,rgb(90_40_220/.5),transparent),linear-gradient(90deg,var(--color-page)_20%,transparent)]" />
      <div className="mx-auto w-[88%] max-w-[1320px]">
        <Image {...LOGOS[logo]} alt={LOGOS[logo].alt} sizes="214px" loading="eager" className="mb-9 w-[180px]" />
        <h1 className="max-w-[1050px] pb-5 text-[32px] font-extrabold min-[380px]:text-[36px] sm:text-[62px] sm:leading-[1.02]">{title}</h1>
        {text && <p className="max-w-[720px] text-lg text-muted">{text}</p>}
        {button && <div className="pt-7"><LineButton href={button.href} on="black">{button.label}</LineButton></div>}
      </div>
    </section>
  );
}
