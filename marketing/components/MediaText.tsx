import Image from "next/image";

export type Picture = { src: string; width: number; height: number; alt?: string };
type Props = { image: Picture; title: string; accent: string; paragraphs: string[]; imageRight?: boolean; narrowImage?: boolean; className?: string };

/** Photo or framed illustration on one side, heading and paragraphs on the other. */
export function MediaText({ image, title, accent, paragraphs, imageRight, narrowImage, className = "bg-page" }: Props) {
  const photo = image.src.startsWith("/images/stock/");
  return (
    <section className={`py-16 lg:py-28 ${className}`}>
      <div className={`mx-auto grid w-[86%] max-w-[1320px] items-center gap-10 lg:gap-20 ${narrowImage ? "lg:grid-cols-[2fr_3fr]" : "lg:grid-cols-2"}`}>
        <div data-reveal={imageRight ? "right" : "left"} className={`${photo ? "" : "picture-frame"} ${imageRight ? "lg:order-last" : ""}`}>
          <Image src={image.src} alt={image.alt ?? ""} width={image.width} height={image.height} sizes={photo ? "(min-width: 1024px) 44vw, 86vw" : `(min-width: 1024px) ${image.width}px, 80vw`} className={photo ? "aspect-[4/3] w-full rounded-[36px] object-cover" : "mx-auto"} />
        </div>
        <div data-reveal={imageRight ? "left" : "right"}>
          <h2 className="pb-6 text-[34px] sm:text-[50px]">
            {title} <span className="text-brand">{accent}</span>
          </h2>
          <div className="space-y-4 text-muted">
            {paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>
      </div>
    </section>
  );
}
