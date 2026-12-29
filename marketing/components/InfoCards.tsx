// Cards with a solid icon (healthcare jobs, fraud alert) and the notes beside a list.
import type { IconType } from "react-icons";

export type InfoCard = { icon: IconType; title: string; text: React.ReactNode };

export function InfoCards({ items }: { items: InfoCard[] }) {
  return (
    <ul className={`grid gap-4 sm:grid-cols-2 lg:gap-6 ${items.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {items.map((c, i) => (
        <li key={c.title} data-reveal="rise" data-reveal-delay={(i % 4) * 90} className="border border-ink/10 bg-white p-6 lg:p-8">
          <c.icon aria-hidden className="mb-5 size-10 text-signal" />
          <h3 className="t3 pb-3">{c.title}</h3>
          <p className="text-soft">{c.text}</p>
        </li>
      ))}
    </ul>
  );
}

export function SideCards({ items }: { items: InfoCard[] }) {
  return (
    <ul className="grid content-start gap-5">
      {items.map((c) => (
        <li key={c.title} className="bg-fog p-6 lg:p-7">
          <h3 className="t3 flex items-center gap-3 pb-3"><c.icon aria-hidden className="size-6 shrink-0 text-signal" />{c.title}</h3>
          <p className="[&_a]:font-bold [&_a]:text-[#b81d0c] [&_a]:hover:underline">{c.text}</p>
        </li>
      ))}
    </ul>
  );
}
