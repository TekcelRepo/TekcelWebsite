type Props = { title: string; accent?: string; tail?: string; text?: string; className?: string };

/** Section headline with its introduction directly below. */
export function SectionHeading({ title, accent, tail, text, className = "" }: Props) {
  return (
    <div data-reveal="rise" className={`max-w-[760px] ${className}`}>
      <h2 className="t2">
        {title} {accent && <span className="text-signal">{accent}</span>} {tail}
      </h2>
      {text && <p className="pt-4 text-lg text-soft">{text}</p>}
    </div>
  );
}
