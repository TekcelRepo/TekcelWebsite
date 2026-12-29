// Blocks of the newer pages (healthcare, AI, industries, request talent).
import Image from "next/image";
import type { IconType } from "react-icons";
import { FiCheck, FiInfo } from "react-icons/fi";
import { LineButton } from "./LineButton";
import { SectionHeading } from "./SectionHeading";

type Button = { label: string; href: string };

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="pb-3 font-bold text-signal">{children}</p>;
}

/** Photo beside a text column. */
export function Photo({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div data-reveal="fade" className={`relative aspect-[4/3] overflow-clip ${className}`}>
      <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 46vw, 92vw" className="object-cover" />
    </div>
  );
}

type HeroProps = { eyebrow?: string; title: string; sub?: string; text: string; buttons?: Button[]; trust: string[]; image: string; alt: string };

/** Opening with a large photo on the right. */
export function SplitHero({ eyebrow, title, sub, text, buttons, trust, image, alt }: HeroProps) {
  return (
    <section className="grid gap-10 bg-fog px-(--edge) py-10 lg:grid-cols-2 lg:items-center lg:gap-14 lg:py-16">
      <div>
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h1 className="t0 pb-5">{title}</h1>
        {sub && <p className="t3 pb-4 text-signal">{sub}</p>}
        <p className="text-lg text-soft">{text}</p>
        {buttons && (
          <div className="flex flex-wrap gap-3.5 pt-7">
            {buttons.map((b) => <LineButton key={b.label} href={b.href} on="white" arrow>{b.label}</LineButton>)}
          </div>
        )}
        <ul className="space-y-2 pt-7">
          {trust.map((t) => <li key={t} className="flex gap-3 font-medium"><FiCheck aria-hidden strokeWidth={3} className="mt-1 size-5 shrink-0 text-signal" />{t}</li>)}
        </ul>
      </div>
      <div className="relative aspect-[4/3] overflow-clip lg:aspect-[8/7]">
        <Image src={image} alt={alt} fill preload sizes="(min-width: 1024px) 46vw, 92vw" className="object-cover object-[50%_25%]" />
      </div>
    </section>
  );
}

export function ModernHeading({ eyebrow, title, text }: { eyebrow?: string; title: string; text?: string }) {
  return (
    <div className="pb-9 lg:pb-12">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <SectionHeading title={title} text={text} />
    </div>
  );
}

export type Card = { icon?: IconType; title: string; text: string };

/** cols 3: services. cols 4: steps of a process, numbered. */
export function CardGrid({ items, cols }: { items: Card[]; cols: 3 | 4 }) {
  const steps = cols === 4;
  const List = steps ? "ol" : "ul";
  return (
    <List className={`grid gap-4 sm:grid-cols-2 lg:gap-6 ${steps ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {items.map((c, i) => (
        <li key={c.title} data-reveal="rise" data-reveal-delay={(i % cols) * 90} className="border border-ink/10 bg-white p-6 lg:p-8">
          <div className="flex items-center justify-between pb-5 text-signal">
            {steps && <span aria-hidden className="t3 text-[2rem]! leading-none!">{i + 1}</span>}
            {c.icon && <c.icon aria-hidden className={steps ? "size-7" : "size-10"} strokeWidth={1.5} />}
          </div>
          <h3 className="t3 pb-3">{c.title}</h3>
          <p className="text-soft">{c.text}</p>
        </li>
      ))}
    </List>
  );
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="mt-7 border-t border-ink/15">
      {items.map((t) => (
        <li key={t} className="flex gap-3 border-b border-ink/15 py-3">
          <FiCheck aria-hidden strokeWidth={3} className="mt-1 size-5 shrink-0 text-signal" />
          {t}
        </li>
      ))}
    </ul>
  );
}

export function Note({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-8 flex gap-4 border-l-4 border-signal bg-white p-6 text-base">
      <FiInfo aria-hidden className="mt-0.5 size-5 shrink-0" />
      <p>{children}</p>
    </div>
  );
}

export function RedBand({ title, text, buttons, children }: { title: string; text: string; buttons?: Button[]; children?: React.ReactNode }) {
  return (
    <section className="bg-signal px-(--edge) py-14 text-white lg:py-20">
      <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
        <div data-reveal="rise" className="max-w-[680px]">
          <h2 className="t1">{title}</h2>
          <p className="pt-4 text-lg">{text}</p>
        </div>
        {buttons && (
          <div className="flex shrink-0 flex-wrap gap-3.5">
            {buttons.map((b) => <LineButton key={b.label} href={b.href} on="red" arrow>{b.label}</LineButton>)}
          </div>
        )}
      </div>
      {children}
    </section>
  );
}
