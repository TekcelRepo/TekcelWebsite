import type { MetadataRoute } from "next";
import { type PagePath, pages, shareImage } from "@/marketing/pages";
import { SITE_URL } from "@/marketing/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(pages) as PagePath[]).map((path) => ({
    url: SITE_URL + path,
    lastModified: pages[path].modified,
    images: [SITE_URL + shareImage(path)],
  }));
}
