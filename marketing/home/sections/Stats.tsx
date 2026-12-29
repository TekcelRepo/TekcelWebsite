import { SampleTag } from "@/marketing/components/SampleTag";
import { stats } from "@/marketing/sample";

export function Stats() {
  return (
    <section aria-label="Tekcel in numbers" className="bg-page pb-6 lg:pb-10">
      <SampleTag />
      <dl className="mx-auto grid w-[88%] max-w-[1320px] grid-cols-2 gap-x-6 gap-y-9 rounded-[36px] bg-deep px-6 py-10 text-center lg:grid-cols-4 lg:py-14">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse justify-end gap-2">
            <dt className="text-deep-muted">{s.label}</dt>
            <dd className="text-[38px] leading-none font-extrabold tracking-[-.03em] text-accent sm:text-[56px]">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
