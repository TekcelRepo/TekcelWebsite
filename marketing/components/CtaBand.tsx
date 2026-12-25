import { LineButton } from "./LineButton";

type Props = { title: string; accent?: string; text: string; button: { label: string; href: string } };

/** Call to action above the footer. */
export function CtaBand({ title, accent, text, button }: Props) {
  return (
    <section className="bg-page py-16 lg:py-24">
      <div data-reveal="grow" className="mx-auto w-[92%] max-w-[1400px] rounded-xl border border-line bg-[radial-gradient(60%_120%_at_100%_100%,rgb(211_20_95/.5),transparent),radial-gradient(50%_120%_at_60%_0,rgb(90_40_220/.4),transparent)] px-[6%] py-14 lg:py-24">
        <h2 className="max-w-[900px] pb-4 text-[34px] sm:text-[52px]">
          {title} {accent && <span className="glow-text">{accent}</span>}
        </h2>
        <p className="max-w-[760px] pb-8 text-lg text-muted">{text}</p>
        <LineButton href={button.href} on="white">{button.label}</LineButton>
      </div>
    </section>
  );
}
