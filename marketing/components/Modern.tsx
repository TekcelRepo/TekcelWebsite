// Blocks of the newer pages (healthcare, AI, industries, request talent).
import Image from "next/image";
import type { IconType } from "react-icons";
import { FiCheck, FiInfo } from "react-icons/fi";
import { LineButton } from "./LineButton";
import { SectionHeading } from "./SectionHeading";

type Button = { label: string; href: string };

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="pb-4 text-lg font-bold text-signal">{children}</p>;
}

/** Photo that fills its half of the screen up to the edge. */
export function Photo({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div data-reveal="wipe" className={`relative min-h-[320px] overflow-clip sm:min-h-[440px] ${className}`}>
      <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="drift object-cover" />
    </div>
  );
}

type HeroProps = { eyebrow?: string; title: string; sub?: string; text: string; buttons?: Button[]; trust: string[]; image: string; alt: string; tone?: string };

/** Opening with a tall photo on the right half of the screen. */
export function SplitHero({ eyebrow, title, sub, text, buttons, trust, image, alt, tone = "bg-petal" }: HeroProps) {
  return (
    <section className={`grid lg:grid-cols-[1.15fr_1fr] ${tone}`}>
      <div className="flex flex-col justify-center px-(--edge) py-12 lg:min-h-[min(780px,calc(100dvh-88px))] lg:py-16 lg:pr-14">
        {eyebrow && <p className="pb-4 text-lg font-bold">{eyebrow}</p>}
        <h1 className="t1 pb-6">{title}</h1>
        {sub && <p className="t3 max-w-[30ch] pb-5 text-[#b81d0c]">{sub}</p>}
        <p className="max-w-[58ch] text-lg">{text}</p>
        {buttons && (
          <div className="flex flex-wrap gap-3.5 pt-8">
            {buttons.map((b) => <LineButton key={b.label} href={b.href} on="white" arrow>{b.label}</LineButton>)}
          </div>
        )}
        <ul className="mt-10 border-t border-ink/40">
          {trust.map((t) => <li key={t} className="border-b border-ink/25 py-2.5 font-medium">{t}</li>)}
        </ul>
      </div>
      <div className="relative min-h-[380px] overflow-clip sm:min-h-[520px]">
        <Image src={image} alt={alt} fill preload sizes="(min-width: 1024px) 47vw, 100vw" className="object-cover object-[50%_25%]" />
      </div>
    </section>
  );
}

export function ModernHeading({ eyebrow, title, text }: { eyebrow?: string; title: string; text?: string }) {
  return (
    <div className="pb-12 lg:pb-16">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <SectionHeading title={title} text={text} />
    </div>
  );
}

export type Card = { icon?: IconType; title: string; text: string };

/** cols 3: services in ruled columns. cols 4: steps of a process, numbered. */
export function CardGrid({ items, cols }: { items: Card[]; cols: 3 | 4 }) {
  const steps = cols === 4;
  const List = steps ? "ol" : "ul";
  return (
    <List className={`grid gap-x-12 border-t-2 border-ink sm:grid-cols-2 ${steps ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {items.map((c, i) => (
        <li key={c.title} data-reveal="rise" data-reveal-delay={(i % cols) * 90} className="border-b border-ink/25 py-8 lg:py-10">
          <div className="flex items-center justify-between pb-8 text-signal lg:pb-14">
            {steps && <span aria-hidden className="t2 leading-none!">{i + 1}</span>}
            {c.icon && <c.icon aria-hidden className={steps ? "size-7" : "size-10"} strokeWidth={1.5} />}
          </div>
          <h3 className="t3 pb-3">{c.title}</h3>
          <p>{c.text}</p>
        </li>
      ))}
    </List>
  );
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="mt-7 border-t border-ink/40">
      {items.map((t) => (
        <li key={t} className="flex gap-3 border-b border-ink/25 py-3">
          <FiCheck aria-hidden strokeWidth={3} className="mt-1 size-5 shrink-0 text-signal" />
          {t}
        </li>
      ))}
    </ul>
  );
}

export function Note({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-8 flex gap-4 bg-petal p-6 text-base">
      <FiInfo aria-hidden className="mt-0.5 size-5 shrink-0" />
      <p>{children}</p>
    </div>
  );
}

export function RedBand({ title, text, buttons, children }: { title: string; text: string; buttons?: Button[]; children?: React.ReactNode }) {
  return (
    <section className="bg-signal px-(--edge) py-16 text-white lg:py-28">
      <h2 data-reveal="rise" className="t1 max-w-[16ch]">{title}</h2>
      <div className="flex flex-col items-start gap-8 pt-10 lg:flex-row lg:items-center lg:justify-between lg:pt-16">
        <p className="max-w-[52ch] text-lg">{text}</p>
        {buttons && (
          <div className="flex flex-wrap gap-3.5">
            {buttons.map((b) => <LineButton key={b.label} href={b.href} on="red" arrow>{b.label}</LineButton>)}
          </div>
        )}
      </div>
      {children}
    </section>
  );
}
