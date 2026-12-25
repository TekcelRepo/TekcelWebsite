type Props = { title: string; accent?: string; tail?: string; text?: string; light?: boolean; width?: string };

/** Centered section heading with the accent words in red. */
export function SectionHeading({ title, accent, tail, text, width = "max-w-[680px]" }: Props) {
  return (
    <div data-reveal="grow" className={`mx-auto text-center ${width}`}>
      <h2 className="pb-4 text-[34px] sm:text-[50px]">
        {title} {accent && <span className="text-brand">{accent}</span>} {tail}
      </h2>
      {text && <p className="text-lg text-muted">{text}</p>}
    </div>
  );
}
