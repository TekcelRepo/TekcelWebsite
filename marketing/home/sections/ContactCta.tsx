import { Divider } from "@/marketing/components/Divider";
import { LineButton } from "@/marketing/components/LineButton";
import { contact } from "../content";

export function ContactCta() {
  return (
    <section className="relative bg-[#efefef] bg-[url(/images/brand/pattern-net.png)] bg-[position:right_bottom] bg-no-repeat pt-28 pb-16 text-center sm:pt-[90px]">
      <Divider shape="peak" flip fill="var(--color-blush)" className="top-0 h-[60px] sm:h-[100px]" />
      <div data-reveal="grow" className="relative mx-auto w-[80%] max-w-[800px]">
        <h2 className="pb-2.5 text-[34px] sm:text-[45px]">
          {contact.title} <span className="text-brand">{contact.accent}</span>
        </h2>
        <p className="pb-5">{contact.text}</p>
        <LineButton href={contact.button.href} on="white">{contact.button.label}</LineButton>
      </div>
    </section>
  );
}
