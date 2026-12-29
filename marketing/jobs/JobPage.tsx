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
      <section className="grid gap-x-20 gap-y-12 px-(--edge) py-16 lg:grid-cols-[4fr_8fr] lg:py-20">
        <div className="self-start lg:sticky lg:top-32">
          <h2 className="t2 pb-6">Job Description:</h2>
          <p className="t3 pb-6">{job.title}</p>
          <dl className="border-t border-ink/15">
            {job.facts.map(([name, value]) => (
              <div key={name} className="border-b border-ink/15 py-3"><dt className="inline font-bold">{name}</dt><dd className="inline">: {value}</dd></div>
            ))}
          </dl>
        </div>
        <div>
          {job.sections.map((s) => (
            <div key={s.title} className="pb-10">
              <h3 className="t3 pb-4">{s.title}</h3>
              {s.text && <p className="text-lg text-soft">{s.text}</p>}
              {s.list && <ul className="border-t border-ink/15">{s.list.map((l) => <li key={l} className="border-b border-ink/15 py-3.5">{l}</li>)}</ul>}
              {s.lines && <div className="border-t border-ink/15">{s.lines.map((l) => <p key={l} className="border-b border-ink/15 py-3.5">{l}</p>)}</div>}
            </div>
          ))}
          {children}
        </div>
      </section>
    </>
  );
}
