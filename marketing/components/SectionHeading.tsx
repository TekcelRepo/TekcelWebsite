type Props = { title: string; accent?: string; tail?: string; text?: string; width?: string };

/** Centered "Our Expertise" heading: black text, accent words in red. */
export function SectionHeading({ title, accent, tail, text, width = "max-w-[564px]" }: Props) {
  return (
    <div data-reveal="grow" className={`mx-auto text-center ${width}`}>
      <h2 className="pb-2.5 text-[34px] sm:text-[45px]">
        {title} {accent && <span className="text-brand">{accent}</span>} {tail}
      </h2>
      {text && <p>{text}</p>}
    </div>
  );
}
