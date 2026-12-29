import Image from "next/image";
import { FaCommentDots, FaFlask, FaPrescriptionBottle, FaStethoscope } from "react-icons/fa6";
import { LineButton } from "@/marketing/components/LineButton";
import { healthcare } from "../content";

const ICONS = { nursing: FaStethoscope, allied: FaPrescriptionBottle, laboratory: FaFlask, therapy: FaCommentDots };

export function Healthcare() {
  return (
    <section className="bg-fog px-(--edge) py-14 lg:py-24">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div data-reveal="rise" className="order-last lg:order-first">
          <p className="pb-3 font-bold text-signal">{healthcare.eyebrow}</p>
          <h2 className="t2 pb-5">{healthcare.title}</h2>
          <p className="pb-8 text-lg text-soft">{healthcare.text}</p>
          <div className="flex flex-wrap gap-3.5">
            {healthcare.buttons.map((b) => (
              <LineButton key={b.href} href={b.href} on="white">{b.label}</LineButton>
            ))}
          </div>
        </div>
        <Image
          data-reveal="fade"
          src="/images/home/healthcare-staff.webp"
          alt="Tekcel Healthcare Staffing team - doctor, nurse and administrator in a hospital hallway"
          width={640}
          height={427}
          sizes="(min-width: 1024px) 46vw, 92vw"
          className="w-full"
        />
      </div>
      <ul className="grid gap-4 pt-10 sm:grid-cols-2 lg:gap-6 lg:pt-14 xl:grid-cols-4">
        {healthcare.specialties.map((s, i) => {
          const Icon = ICONS[s.icon];
          return (
            <li key={s.title} data-reveal="rise" data-reveal-delay={i * 80} className="bg-white p-6 lg:p-7">
              <Icon aria-hidden className="size-7 text-signal" />
              <h3 className="t3 pt-4 pb-2.5">{s.title}</h3>
              <p className="text-base text-soft">{s.text}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
