// Blocks of the newer pages (healthcare, AI, industries, request talent).
import Image from "next/image";
import type { IconType } from "react-icons";
import { FiCheck, FiCheckCircle, FiInfo } from "react-icons/fi";
import { type ButtonTone, LineButton } from "./LineButton";

export const WIDE = "mx-auto w-[86%] max-w-[1240px]";
/** Cards rise under the mouse. */
export const CARD_LIFT = "transition duration-300 hover:-translate-y-1.5 hover:border-transparent hover:shadow-[0_22px_48px_rgba(17,20,24,.14)]";
type Button = { label: string; href: string };

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-3.5 inline-flex items-center gap-2.5 text-[13px] font-bold tracking-[.14em] text-brand uppercase">
      <span aria-hidden className="h-0.5 w-7 bg-brand" />
      {children}
    </p>
  );
}

export function Photo({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`relative aspect-[576/380] overflow-hidden rounded-[20px] ${className}`}>
      <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 45vw, 90vw" className="object-cover" />
    </div>
  );
}

type HeroProps = { eyebrow?: string; title: string; sub?: string; text: string; buttons?: Button[]; on?: ButtonTone; trust: string[]; image: string; alt: string; className?: string };

export function SplitHero({ eyebrow, title, sub, text, buttons, on = "blackInverted", trust, image, alt, className = "bg-[#0f1115]" }: HeroProps) {
  return (
    <section className={`py-16 text-white lg:py-[110px] ${className}`}>
      <div className={`${WIDE} grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16`}>
        <div>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1 className="pb-3 text-[38px] leading-[1.08] font-extrabold sm:text-[50px] xl:text-[58px]">{title}</h1>
          {sub && <p className="pb-3 text-xl leading-[1.45] font-bold text-brand">{sub}</p>}
          <p className="text-lg leading-[1.7] text-mist">{text}</p>
          {buttons && (
            <div className="flex flex-wrap gap-3.5 pt-7">
              {buttons.map((b) => <LineButton key={b.label} href={b.href} on={on} arrow>{b.label}</LineButton>)}
            </div>
          )}
          <ul className="flex flex-wrap gap-x-6 gap-y-3 pt-7 text-sm font-bold">
            {trust.map((t) => (
              <li key={t} className="flex items-center gap-2"><FiCheckCircle aria-hidden className="size-[18px] shrink-0 text-brand" />{t}</li>
            ))}
          </ul>
        </div>
        <div className="relative aspect-[576/380] overflow-hidden rounded-[20px]">
          <Image src={image} alt={alt} fill preload sizes="(min-width: 1024px) 45vw, 86vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}

export function ModernHeading({ eyebrow, title, text }: { eyebrow?: string; title: string; text?: string }) {
  return (
    <div className="mx-auto pb-10 text-center">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="pb-3 text-[32px] leading-[1.15] font-extrabold sm:text-[44px]">{title}</h2>
      {text && <p className="mx-auto max-w-[760px] text-lg text-[#4a505c]">{text}</p>}
    </div>
  );
}

export type Card = { icon?: IconType; title: string; text: string };

export function IconBox({ icon: Icon, className = "" }: { icon: IconType; className?: string }) {
  return <span aria-hidden className={`flex size-14 shrink-0 items-center justify-center rounded-[14px] bg-[#fdebe9] text-[26px] text-brand ${className}`}><Icon /></span>;
}

export function CardGrid({ items, cols }: { items: Card[]; cols: 3 | 4 }) {
  const small = cols === 4;
  return (
    <ul className={`grid gap-5 sm:grid-cols-2 ${small ? "lg:grid-cols-4" : "lg:grid-cols-3 lg:gap-6"}`}>
      {items.map((c) => (
        <li key={c.title} className={`rounded-[18px] border border-[#e7e9ee] bg-white ${small ? "p-6 transition duration-300 hover:-translate-y-1 hover:border-brand" : `px-7 py-[30px] ${CARD_LIFT}`}`}>
          {c.icon && <IconBox icon={c.icon} className="mb-4" />}
          <h3 className={small ? "pb-2 text-[17px]" : "pb-2.5 text-[21px]"}>{c.title}</h3>
          <p className={`leading-[1.65] text-[#4a505c] ${small ? "text-sm" : "text-[15.5px]"}`}>{c.text}</p>
        </li>
      ))}
    </ul>
  );
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3 pt-6">
      {items.map((t) => (
        <li key={t} className="flex gap-3 leading-[1.55] text-[#2b303a]">
          <span aria-hidden className="mt-0.5 flex size-[22px] shrink-0 items-center justify-center rounded-full bg-brand text-[13px] text-white"><FiCheck strokeWidth={3} /></span>
          {t}
        </li>
      ))}
    </ul>
  );
}

export function Note({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-8 flex items-center gap-4 rounded-[14px] border border-[#f6cfc9] bg-[#fff4f2] px-6 py-5 text-[15px] text-[#5a2018]">
      <span aria-hidden className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-[#fdebe9] text-xl text-brand"><FiInfo /></span>
      <p>{children}</p>
    </div>
  );
}

export function RedBand({ title, text, buttons, children }: { title: string; text: string; buttons?: Button[]; children?: React.ReactNode }) {
  return (
    <section className="bg-[#b81d0c] py-16 text-center text-white lg:py-[90px]">
      <div className={WIDE}>
        <h2 className="pb-3 text-[32px] font-extrabold sm:text-[44px]">{title}</h2>
        <p className="text-lg">{text}</p>
        {buttons && (
          <div className="flex flex-wrap justify-center gap-3.5 pt-6">
            {buttons.map((b) => <LineButton key={b.label} href={b.href} on="black" arrow>{b.label}</LineButton>)}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
