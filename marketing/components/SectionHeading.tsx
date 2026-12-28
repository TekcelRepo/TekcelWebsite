type Props = { title: string; accent?: string; tail?: string; text?: string; className?: string };

/** Large headline on the left, the introduction in a narrow column on the right. */
export function SectionHeading({ title, accent, tail, text, className = "" }: Props) {
  return (
    <div data-reveal="rise" className={`grid gap-x-12 gap-y-5 lg:grid-cols-12 lg:items-end ${className}`}>
      <h2 className={`t2 ${text ? "lg:col-span-8" : "lg:col-span-10"}`}>
        {title} {accent && <span className="text-signal">{accent}</span>} {tail}
      </h2>
      {text && <p className="max-w-[60ch] lg:col-span-4 lg:pb-1.5">{text}</p>}
    </div>
  );
}
