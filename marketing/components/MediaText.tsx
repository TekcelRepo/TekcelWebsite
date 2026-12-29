import Image from "next/image";

export type Picture = { src: string; width: number; height: number; alt?: string };
type Props = { image: Picture; title: string; accent: string; paragraphs: string[]; imageRight?: boolean };

/** Illustration on a grey panel beside the headline and text. */
export function MediaText({ image, title, accent, paragraphs, imageRight }: Props) {
  return (
    <section className="grid gap-9 px-(--edge) py-14 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-24">
      <div data-reveal="fade" className={`flex items-center justify-center bg-fog p-6 lg:min-h-[460px] lg:p-10 ${imageRight ? "lg:order-last" : ""}`}>
        <Image src={image.src} alt={image.alt ?? ""} width={image.width} height={image.height} sizes={`(min-width: 1024px) ${image.width}px, 90vw`} className={image.src.endsWith(".jpg") ? "mix-blend-multiply" : ""} />
      </div>
      <div data-reveal="rise">
        <h2 className="t2 pb-6">
          {title} <span className="text-signal">{accent}</span>
        </h2>
        <div className="space-y-4 text-lg text-soft">
          {paragraphs.map((p) => <p key={p}>{p}</p>)}
        </div>
      </div>
    </section>
  );
}
