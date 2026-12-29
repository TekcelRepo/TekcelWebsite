import Image from "next/image";
import { FiMessageCircle } from "react-icons/fi";
import { LuFlaskConical, LuPill, LuStethoscope } from "react-icons/lu";
import { LineButton } from "@/marketing/components/LineButton";
import { healthcare } from "../content";

const ICONS = { nursing: LuStethoscope, allied: LuPill, laboratory: LuFlaskConical, therapy: FiMessageCircle };

export function Healthcare() {
  return (
    <section className="bg-deep py-16 text-deep-fg lg:py-25">
      <div className="mx-auto w-[90%] max-w-[1400px]">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Image
            src="/images/home/healthcare-staff.webp"
            alt="Tekcel Healthcare Staffing team - doctor, nurse and administrator in a hospital hallway"
            width={640}
            height={427}
            sizes="(min-width: 1024px) 35vw, 89vw"
            className="h-[320px] w-full rounded-[36px] object-cover sm:h-[500px]"
          />
          <div>
            <p className="pb-2.5 text-[13px] font-bold tracking-[.08em] text-accent">{healthcare.eyebrow}</p>
            <h2 className="pb-5 text-[34px] sm:text-[50px]">{healthcare.title}</h2>
            <p className="pb-7 text-lg text-deep-muted">{healthcare.text}</p>
            <div className="flex flex-wrap gap-x-3.5 gap-y-5">
              {healthcare.buttons.map((b) => (
                <LineButton key={b.href} href={b.href} on="black">{b.label}</LineButton>
              ))}
            </div>
          </div>
        </div>
        <ul data-stagger className="grid gap-5 pt-12 sm:grid-cols-2 xl:grid-cols-4 ">
          {healthcare.specialties.map((s) => {
            const Icon = ICONS[s.icon];
            return (
              <li key={s.title} className="card flex gap-4 p-7">
                <Icon aria-hidden className="icon-grow mt-1 size-[29px] shrink-0 text-brand" />
                <div>
                  <h3 className="pb-2 text-lg">{s.title}</h3>
                  <p className="text-[15px] leading-[1.7] text-deep-muted">{s.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
