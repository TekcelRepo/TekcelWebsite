import Image from "next/image";
import { FaCommentDots, FaFlask, FaPrescriptionBottle, FaStethoscope } from "react-icons/fa6";
import { LineButton } from "@/marketing/components/LineButton";
import { healthcare } from "../content";

const ICONS = { nursing: FaStethoscope, allied: FaPrescriptionBottle, laboratory: FaFlask, therapy: FaCommentDots };

export function Healthcare() {
  return (
    <section className="bg-sky">
      <div className="grid lg:grid-cols-[5fr_6fr]">
      <div data-reveal="wipe" className="relative min-h-[360px] overflow-clip sm:min-h-[520px]">
        <Image
          src="/images/home/healthcare-staff.webp"
          alt="Tekcel Healthcare Staffing team - doctor, nurse and administrator in a hospital hallway"
          fill
          sizes="(min-width: 1024px) 46vw, 100vw"
          className="drift object-cover"
        />
      </div>
      <div className="px-(--edge) py-14 lg:pt-20 lg:pb-16 lg:pl-16">
        <p className="pb-4 text-lg font-bold">{healthcare.eyebrow}</p>
        <h2 className="t2 pb-6">{healthcare.title}</h2>
        <p className="max-w-[62ch] pb-8 text-lg">{healthcare.text}</p>
        <div className="flex flex-wrap gap-3.5">
          {healthcare.buttons.map((b) => (
            <LineButton key={b.href} href={b.href} on="white">{b.label}</LineButton>
          ))}
        </div>
      </div>
      </div>
        <ul className="mx-(--edge) grid gap-x-12 border-t-2 border-ink pb-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:pb-16">
          {healthcare.specialties.map((s) => {
            const Icon = ICONS[s.icon];
            return (
              <li key={s.title} data-reveal="fade" className="border-b border-ink/30 py-7 sm:border-b-0">
                <h3 className="t3 flex items-start gap-3 pb-3"><Icon aria-hidden className="mt-1 size-[.8em] shrink-0 text-signal" />{s.title}</h3>
                <p className="text-base">{s.text}</p>
              </li>
            );
          })}
        </ul>
    </section>
  );
}
