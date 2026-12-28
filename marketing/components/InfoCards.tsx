// Cards with large solid icons (healthcare jobs, fraud alert) and the dark side cards.
import type { IconType } from "react-icons";

export type InfoCard = { icon: IconType; title: string; text: React.ReactNode };

export function InfoHeading({ title, text, tone = "text-ink" }: { title: string; text: string; tone?: string }) {
  return (
    <div className={`pb-7 text-center ${tone}`}>
      <h2 className="pb-2.5 text-[26px]">{title}</h2>
      <p className="text-[17px]">{text}</p>
    </div>
  );
}

export function InfoCards({ items, className = "bg-white shadow-lg" }: { items: InfoCard[]; className?: string }) {
  return (
    <ul className={`grid gap-6 sm:grid-cols-2 lg:gap-x-[38px] ${items.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {items.map((c) => (
        <li key={c.title} className={`rounded-[18px] px-[26px] py-8 text-[15px] leading-[1.65] text-[#4a505c] ${className}`}>
          <c.icon aria-hidden className="mx-auto mb-8 size-[86px] text-brand" />
          <h3 className="pb-2.5 text-lg text-ink">{c.title}</h3>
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
        <li key={c.title} className="flex gap-4 rounded-2xl bg-[#252a33] p-[26px] text-[15px] leading-[1.65] text-mist">
          <c.icon aria-hidden className="mt-1 size-7 shrink-0 text-brand" />
          <div>
            <h3 className="pb-2.5 text-lg text-white">{c.title}</h3>
            <p className="[&_a]:text-[#ff6a57] [&_a]:hover:underline">{c.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
