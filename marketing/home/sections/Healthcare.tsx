import Image from "next/image";
import { FaCommentDots, FaFlask, FaPrescriptionBottle, FaStethoscope } from "react-icons/fa6";
import { LineButton } from "@/marketing/components/LineButton";
import { healthcare } from "../content";

const ICONS = { nursing: FaStethoscope, allied: FaPrescriptionBottle, laboratory: FaFlask, therapy: FaCommentDots };

export function Healthcare() {
  return (
    <section className="bg-white py-16 lg:py-25">
      <div className="mx-auto w-[88.9%] max-w-[1600px]">
        <div className="grid gap-[38px] lg:grid-cols-[1fr_1.54fr]">
          <Image
            src="/images/home/healthcare-staff.webp"
            alt="Tekcel Healthcare Staffing team - doctor, nurse and administrator in a hospital hallway"
            width={640}
            height={427}
            sizes="(min-width: 1024px) 35vw, 89vw"
            className="h-[320px] w-full rounded-[20px] object-cover sm:h-[460px]"
          />
          <div>
            <p className="pb-2.5 text-[13px] font-bold tracking-[3px] text-brand">{healthcare.eyebrow}</p>
            <h2 className="pb-6 text-[26px]">{healthcare.title}</h2>
            <p className="pb-7 text-[17px] leading-[1.6] text-[#4a505c]">{healthcare.text}</p>
            <div className="flex flex-wrap gap-x-3.5 gap-y-5">
              {healthcare.buttons.map((b) => (
                <LineButton key={b.href} href={b.href} on="white">{b.label}</LineButton>
              ))}
            </div>
          </div>
        </div>
        <ul className="grid items-start gap-5 pt-12 sm:grid-cols-2 xl:grid-cols-4 xl:gap-[38px]">
          {healthcare.specialties.map((s) => {
            const Icon = ICONS[s.icon];
            return (
              <li key={s.title} className="flex gap-4 rounded-2xl border border-[#e7e9ee] bg-[#f6f5f3] px-[22px] py-7">
                <Icon aria-hidden className="icon-grow mt-1 size-[29px] shrink-0 text-brand" />
                <div>
                  <h3 className="pb-2 text-lg">{s.title}</h3>
                  <p className="text-[13px] leading-[1.8] text-[#4a505c]">{s.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
