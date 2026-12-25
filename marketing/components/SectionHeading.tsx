type Props = { title: string; accent?: string; tail?: string; text?: string; light?: boolean; width?: string };

/** Section heading on the left, its text on the right. */
export function SectionHeading({ title, accent, tail, text, width = "max-w-[680px]" }: Props) {
  return (
    <div data-reveal="grow" className={text ? "grid items-end gap-x-16 gap-y-4 text-left lg:grid-cols-[1.25fr_1fr]" : `text-left ${width}`}>
      <h2 className="text-[34px] sm:text-[52px] sm:leading-[1.05]">
        {title} {accent && <span className="glow-text">{accent}</span>} {tail}
      </h2>
      {text && <p className="border-l-2 border-brand pl-5 text-lg text-muted">{text}</p>}
    </div>
  );
}
