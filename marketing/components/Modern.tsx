// Blocks of the newer pages (healthcare, AI, industries, request talent).
import Image from "next/image";
import type { IconType } from "react-icons";
import { FiCheck, FiCheckCircle, FiInfo } from "react-icons/fi";
import { type ButtonTone, LineButton } from "./LineButton";

export const WIDE = "mx-auto w-[86%] max-w-[1240px]";
/** Cards rise under the mouse. */
export const CARD_LIFT = "card";
type Button = { label: string; href: string };

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-3.5 inline-flex items-center gap-2.5 text-[13px] font-bold tracking-[.08em] text-accent uppercase">
      <span aria-hidden className="h-0.5 w-7 bg-brand" />
      {children}
    </p>
  );
}

export function Photo({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`relative aspect-[576/380] overflow-hidden rounded-xl ${className}`}>
      <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 45vw, 90vw" className="object-cover" />
    </div>
  );
}

type HeroProps = { eyebrow?: string; title: string; sub?: string; text: string; buttons?: Button[]; on?: ButtonTone; trust: string[]; image: string; alt: string; className?: string };

export function SplitHero({ eyebrow, title, sub, text, buttons, on = "blackInverted", trust, image, alt, className = "bg-alt" }: HeroProps) {
  return (
    <section className={`bg-[radial-gradient(50%_90%_at_100%_40%,rgb(211_20_95/.45),transparent),radial-gradient(40%_80%_at_60%_0,rgb(90_40_220/.4),transparent)] py-16 lg:py-[110px] ${className}`}>
      <div className={`${WIDE} grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16`}>
        <div>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1 className="pb-3 text-[42px] leading-[1.03] font-extrabold sm:text-[58px] xl:text-[68px]">{title}</h1>
          {sub && <p className="pb-3 text-xl leading-[1.4] font-semibold text-accent">{sub}</p>}
          <p className="text-lg text-muted">{text}</p>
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
        <div className="relative aspect-[5/4] overflow-hidden rounded-xl shadow-[0_40px_80px_-30px_rgb(211_20_95/.5)]">
          <Image src={image} alt={alt} fill preload sizes="(min-width: 1024px) 45vw, 86vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}

export function ModernHeading({ eyebrow, title, text }: { eyebrow?: string; title: string; text?: string }) {
  return (
    <div data-reveal="grow" className="pb-12">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="pb-3 text-[32px] leading-[1.15] font-extrabold sm:text-[44px]">{title}</h2>
      {text && <p className="max-w-[760px] text-lg text-muted">{text}</p>}
    </div>
  );
}

export type Card = { icon?: IconType; title: string; text: string };

export function IconBox({ icon: Icon, className = "" }: { icon: IconType; className?: string }) {
  return <span aria-hidden className={`flex size-14 shrink-0 items-center justify-center icon-tile text-[26px] ${className}`}><Icon /></span>;
}

export function CardGrid({ items, cols }: { items: Card[]; cols: 3 | 4 }) {
  const small = cols === 4;
  return (
    <ul data-stagger className={`grid gap-5 sm:grid-cols-2 ${small ? "lg:grid-cols-4" : "lg:grid-cols-3 lg:gap-6"}`}>
      {items.map((c) => (
        <li key={c.title} className={`card ${small ? "p-7" : "p-8"}`}>
          {c.icon && <IconBox icon={c.icon} className="mb-4" />}
          <h3 className={small ? "pb-2 text-lg" : "pb-2.5 text-[22px]"}>{c.title}</h3>
          <p className={`leading-[1.65] text-muted ${small ? "text-[15px]" : "text-base"}`}>{c.text}</p>
        </li>
      ))}
    </ul>
  );
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3 pt-6">
      {items.map((t) => (
        <li key={t} className="flex gap-3 leading-[1.55] text-muted">
          <span aria-hidden className="mt-0.5 flex size-[22px] shrink-0 items-center justify-center rounded-full bg-brand text-[13px] text-white"><FiCheck strokeWidth={3} /></span>
          {t}
        </li>
      ))}
    </ul>
  );
}

export function Note({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-8 flex items-center gap-4 rounded-lg border border-line bg-tint px-6 py-5 text-[15px] text-fg">
      <span aria-hidden className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-tint text-xl text-brand"><FiInfo /></span>
      <p>{children}</p>
    </div>
  );
}

export function RedBand({ title, text, buttons, children }: { title: string; text: string; buttons?: Button[]; children?: React.ReactNode }) {
  return (
    <section className="bg-page py-10 lg:py-16">
      <div data-reveal="grow" className="mx-auto w-[94%] max-w-[1500px] rounded-xl bg-[linear-gradient(110deg,#c92815,#b3114f_55%,#5a22c0)] px-[5%] py-16 text-center text-white lg:py-24">
        <h2 className="pb-3 text-[32px] font-extrabold sm:text-[44px]">{title}</h2>
        <p className="text-lg">{text}</p>
        {buttons && (
          <div className="flex flex-wrap justify-center gap-3.5 pt-6">
            {buttons.map((b) => <LineButton key={b.label} href={b.href} on="red" arrow>{b.label}</LineButton>)}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
