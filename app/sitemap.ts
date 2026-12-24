import type { MetadataRoute } from "next";
import { SITE_URL } from "@/marketing/site";

// Add every new page here.
const PATHS = [
  "/",
  "/about-us/",
  "/cyber-strategy/",
  "/tekcel-digital/",
  "/erp-solutions-consulting/",
  "/ai-data-analytics/",
  "/tekcel-professional/",
  "/staff-augmentation/",
  "/healthcare-staffing/",
  "/other-industries-served/",
  "/careers/",
  "/healthcare-jobs/",
  "/java-developer/",
  "/ui-ux-designer/",
  "/request-talent/",
  "/contact-us/",
  "/recruitment-fraud-alert/",
  "/privacy-policy/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({ url: SITE_URL + path }));
}
