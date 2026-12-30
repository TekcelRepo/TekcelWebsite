import type { MetadataRoute } from "next";
import { getFeedJobs } from "@/marketing/jobs/jobs";
import { type PagePath, pages, shareImage } from "@/marketing/pages";
import { SITE_URL } from "@/marketing/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages = (Object.keys(pages) as PagePath[]).map((path) => ({
    url: SITE_URL + path,
    lastModified: pages[path].modified,
    images: [SITE_URL + shareImage(path)],
  }));
  // Open vacancies from WeekFox (marketing/jobs/jobs.ts).
  const jobs = (await getFeedJobs()).map((j) => ({ url: `${SITE_URL}/jobs/${j.slug}/`, lastModified: j.postedAtISO }));
  return [...staticPages, ...jobs];
}
