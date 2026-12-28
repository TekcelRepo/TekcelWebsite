import { PageHero } from "../components/PageHero";

export type JobDescription = {
  title: string;
  facts: [string, string][];
  sections: { title: string; text?: string; list?: string[]; lines?: string[] }[];
};

/** Page of one vacancy; `children` is the way to apply. */
export function JobPage({ job, children }: { job: JobDescription; children: React.ReactNode }) {
  return (
    <>
      <PageHero background="/images/banners/squares.jpg" title={job.title} />
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto w-[80%] max-w-[1440px]">
          <h2 className="pb-3 text-[34px] sm:text-[45px]">Job Description:</h2>
          <p className="text-2xl font-bold sm:text-3xl">{job.title}</p>
          <dl className="pb-4">
            {job.facts.map(([name, value]) => (
              <div key={name}><dt className="inline font-bold">{name}</dt><dd className="inline">: {value}</dd></div>
            ))}
          </dl>
          {job.sections.map((s) => (
            <div key={s.title} className="pb-4">
              <h3 className="pb-2.5 text-[22px]">{s.title}</h3>
              {s.text && <p>{s.text}</p>}
              {s.list && <ul className="list-disc space-y-1 pl-4">{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
              {s.lines && <div className="space-y-4">{s.lines.map((l) => <p key={l}>{l}</p>)}</div>}
            </div>
          ))}
          <div className="pt-6">{children}</div>
        </div>
      </section>
    </>
  );
}
