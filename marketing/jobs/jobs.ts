import { cacheLife } from "next/cache";

/** A row on /careers/ and /healthcare-jobs/. */
export type Job = {
  title: string;
  href: string;
  category: "it" | "healthcare";
  location: string;
  remote: boolean;
  type: string;
  department: string;
  openings: number;
  /** e.g. "$4,000–6,000", only when the company chose to show it. */
  salary: string;
  summary: string;
  postedAtISO: string;
};

/** One vacancy from the WeekFox job feed (Tekcel Consulting Inc's vacancies ticked "Publish on tekcelinc.com"). */
export type FeedJob = {
  slug: string;
  title: string;
  department: string | null;
  location: string | null;
  employmentType: string | null;
  openings: number;
  salary: { from: number | null; to: number | null; currency: string; text: string | null } | null;
  /** Plain semantic HTML, already sanitized by WeekFox — styled by .job-description. */
  descriptionHtml: string;
  summary: string;
  postedAtISO: string;
  company: { name: string; logoUrl: string | null };
  /** The application form is POSTed here (JSON) — see ApplyForm. */
  applyUrl: string;
};

/**
 * Vacancies come from WeekFox — Tekcel Consulting Inc's own, from this
 * site's feed (…/api/public/job-feed/tekcel). WEEKFOX_JOB_FEEDS holds it;
 * a second feed can be added, comma-separated. A vacancy opened or closed there shows up or goes
 * away here within a few minutes. A feed that fails is skipped, never the page.
 */
export async function getFeedJobs(): Promise<FeedJob[]> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 300, expire: 3600 });
  const feeds = (process.env.WEEKFOX_JOB_FEEDS ?? "").split(",").map((u) => u.trim()).filter((u) => u.startsWith("https://") || u.startsWith("http://localhost"));
  const lists = await Promise.all(
    feeds.map(async (url) => {
      try {
        const res = await fetch(url, { signal: AbortSignal.timeout(10_000) });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as { jobs?: FeedJob[] };
        return Array.isArray(data.jobs) ? data.jobs : [];
      } catch (e) {
        console.error(`[jobs] feed failed: ${url.replace(/[^/]+$/, "…")}`, e);
        return [];
      }
    })
  );
  // The same slug twice (a feed added twice) is shown once.
  const seen = new Set<string>();
  return lists
    .flat()
    .filter((j) => j && typeof j.slug === "string" && !seen.has(j.slug) && seen.add(j.slug))
    .sort((a, b) => b.postedAtISO.localeCompare(a.postedAtISO));
}

export async function getFeedJob(slug: string) {
  return (await getFeedJobs()).find((j) => j.slug === slug) ?? null;
}

const HEALTHCARE = /health|nurs|medic|clinic|patient|pharm|therap|hospital|dental|\bRN\b|\bLPN\b|\bCNA\b/i;

/** Healthcare jobs go to /healthcare-jobs/, the rest to /careers/ — by department, else title. */
export const categoryOf = (j: FeedJob): Job["category"] => (HEALTHCARE.test(j.department ?? "") || HEALTHCARE.test(j.title) ? "healthcare" : "it");

export async function getJobs(): Promise<Job[]> {
  return (await getFeedJobs()).map((j) => ({
    title: j.title,
    href: `/jobs/${j.slug}/`,
    category: categoryOf(j),
    location: j.location ?? "",
    remote: /remote/i.test(j.location ?? ""),
    type: j.employmentType ?? "",
    department: j.department ?? "",
    openings: j.openings,
    salary: j.salary?.text ?? "",
    summary: j.summary,
    postedAtISO: j.postedAtISO,
  }));
}
