import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/marketing/components/PageHero";
import { ApplyForm } from "@/marketing/jobs/ApplyForm";
import { getFeedJob, getFeedJobs } from "@/marketing/jobs/jobs";
import { SITE_URL } from "@/marketing/site";

/** One vacancy from a WeekFox feed (see marketing/jobs/jobs.ts), with its application form. */

const NONE = "__none__";

// The page reads its slug before rendering; with no shell worth streaming it
// renders in one go (cached), which also keeps a real 404 for unknown slugs.
export const instant = false;

// Cache Components needs at least one; with no open jobs a placeholder that 404s.
export async function generateStaticParams() {
  const jobs = await getFeedJobs();
  return jobs.length ? jobs.map((j) => ({ slug: j.slug })) : [{ slug: NONE }];
}

export async function generateMetadata({ params }: PageProps<"/jobs/[slug]">): Promise<Metadata> {
  const job = await getFeedJob((await params).slug);
  if (!job) return { title: "Job not found – Tekcel", robots: { index: false } };
  const title = `${job.title}${job.location ? ` – ${job.location}` : ""} – Tekcel Careers`;
  const description = job.summary || `Apply now for ${job.title} at Tekcel.`;
  const path = `/jobs/${job.slug}/`;
  return { title, description: description.slice(0, 160), alternates: { canonical: path }, openGraph: { title, description, url: path, type: "website" } };
}

const EMPLOYMENT: Record<string, string> = { "full-time": "FULL_TIME", "part-time": "PART_TIME", contract: "CONTRACTOR", internship: "INTERN" };

export default async function JobRoute({ params }: PageProps<"/jobs/[slug]">) {
  const { slug } = await params;
  const job = slug === NONE ? null : await getFeedJob(slug);
  if (!job) notFound();

  const facts = [
    job.department && ["Department", job.department],
    job.location && ["Location", job.location],
    job.employmentType && ["Job Type", job.employmentType],
    job.openings > 1 && ["Positions", `${job.openings} openings`],
    job.salary?.text && ["Salary", `${job.salary.text} / month`],
  ].filter(Boolean) as [string, string][];

  // Google for Jobs reads this.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.descriptionHtml || job.title,
    datePosted: job.postedAtISO.slice(0, 10),
    url: `${SITE_URL}/jobs/${job.slug}/`,
    hiringOrganization: { "@type": "Organization", name: job.company.name },
    ...(job.employmentType && EMPLOYMENT[job.employmentType.toLowerCase()] ? { employmentType: EMPLOYMENT[job.employmentType.toLowerCase()] } : {}),
    ...(job.location ? { jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: job.location } } } : {}),
    ...(job.location && /remote/i.test(job.location) ? { jobLocationType: "TELECOMMUTE" } : {}),
    ...(job.salary && (job.salary.from || job.salary.to)
      ? { baseSalary: { "@type": "MonetaryAmount", currency: job.salary.currency, value: { "@type": "QuantitativeValue", ...(job.salary.from ? { minValue: job.salary.from } : {}), ...(job.salary.to ? { maxValue: job.salary.to } : {}), unitText: "MONTH" } } }
      : {}),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero background="/images/banners/squares.jpg" title={job.title} />
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto grid w-[80%] max-w-[1440px] gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)]">
          <div>
            <h2 className="pb-3 text-[34px] sm:text-[45px]">Job Description:</h2>
            <p className="text-2xl font-bold sm:text-3xl">{job.title}</p>
            {facts.length > 0 && (
              <dl className="pb-4">
                {facts.map(([name, value]) => (
                  <div key={name}>
                    <dt className="inline font-bold">{name}</dt>
                    <dd className="inline">: {value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {/* Sanitized by WeekFox: only p, h2–h4, lists, quotes, strong/em/u/s/code and http(s)/mailto links. */}
            {job.descriptionHtml ? <div className="job-description" dangerouslySetInnerHTML={{ __html: job.descriptionHtml }} /> : <p>More details will be shared during the interview.</p>}
          </div>
          <div className="lg:sticky lg:top-28 lg:self-start">
            <ApplyForm applyUrl={job.applyUrl} jobTitle={job.title} companyName={job.company.name} />
          </div>
        </div>
      </section>
    </>
  );
}
