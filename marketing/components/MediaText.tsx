import Image from "next/image";

export type Picture = { src: string; width: number; height: number; alt?: string };
type Props = { image: Picture; title: string; accent: string; paragraphs: string[]; imageRight?: boolean; tone?: string };

/** Illustration on a coloured half of the screen, headline and text on the other half. */
export function MediaText({ image, title, accent, paragraphs, imageRight, tone = "bg-petal" }: Props) {
  return (
    <section className="grid lg:min-h-[640px] lg:grid-cols-2">
      <div data-reveal="wipe" className={`flex items-center justify-center px-(--edge) py-14 lg:px-14 ${tone} ${imageRight ? "lg:order-last" : ""}`}>
        <Image src={image.src} alt={image.alt ?? ""} width={image.width} height={image.height} sizes={`(min-width: 1024px) ${image.width}px, 90vw`} className={image.src.endsWith(".jpg") ? "mix-blend-multiply" : ""} />
      </div>
      <div data-reveal="rise" className={`flex flex-col justify-center px-(--edge) py-14 lg:py-24 ${imageRight ? "lg:pr-20" : "lg:pl-20"}`}>
        <h2 className="t2 pb-8">
          {title} <span className="text-signal">{accent}</span>
        </h2>
        <div className="max-w-[62ch] space-y-4">
          {paragraphs.map((p) => <p key={p}>{p}</p>)}
        </div>
      </div>
    </section>
  );
}
