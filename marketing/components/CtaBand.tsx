import { LineButton } from "./LineButton";

type Props = { title: string; accent?: string; text: string; button: { label: string; href: string } };

/** Call to action above the footer. */
export function CtaBand({ title, accent, text, button }: Props) {
  return (
    <section className="bg-page py-16 lg:py-24">
      <div data-reveal="grow" className="picture-frame mx-auto w-[90%] max-w-[1240px] py-14! text-center lg:py-24!">
        <h2 className="mx-auto max-w-[820px] pb-4 text-[34px] sm:text-[52px]">
          {title} {accent && <span className="text-brand">{accent}</span>}
        </h2>
        <p className="mx-auto max-w-[760px] pb-8 text-lg text-muted">{text}</p>
        <LineButton href={button.href} on="white">{button.label}</LineButton>
      </div>
    </section>
  );
}
