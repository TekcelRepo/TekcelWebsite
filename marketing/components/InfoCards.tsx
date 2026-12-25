// Cards with large solid icons (healthcare jobs, fraud alert) and the dark side cards.
import type { IconType } from "react-icons";

export type InfoCard = { icon: IconType; title: string; text: React.ReactNode };

export function InfoHeading({ title, text, tone = "text-fg" }: { title: string; text: string; tone?: string }) {
  return (
    <div className={`pb-10 text-center ${tone}`}>
      <h2 className="pb-2.5 text-[32px] sm:text-[44px]">{title}</h2>
      <p className="mx-auto max-w-[760px] text-lg text-muted">{text}</p>
    </div>
  );
}

export function InfoCards({ items, className = "" }: { items: InfoCard[]; className?: string }) {
  return (
    <ul data-stagger className={`grid gap-6 sm:grid-cols-2 ${items.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {items.map((c) => (
        <li key={c.title} className={`card p-8 text-base text-muted ${className}`}>
          <span aria-hidden className="icon-tile icon-grow mb-6 size-16 text-[30px]"><c.icon /></span>
          <h3 className="pb-2.5 text-xl text-fg">{c.title}</h3>
          <p>{c.text}</p>
        </li>
      ))}
    </ul>
  );
}

export function SideCards({ items }: { items: InfoCard[] }) {
  return (
    <ul className="space-y-5">
      {items.map((c) => (
        <li key={c.title} className="flex gap-4 rounded-3xl bg-deep p-7 text-base leading-[1.65] text-deep-muted">
          <c.icon aria-hidden className="mt-1 size-7 shrink-0 text-brand" />
          <div>
            <h3 className="pb-2.5 text-lg text-deep-fg">{c.title}</h3>
            <p className="[&_a]:text-accent [&_a]:hover:underline">{c.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
