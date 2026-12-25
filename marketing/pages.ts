// Facts about every page for search engines: sitemap, structured data and share images are built from this list.
// Add every new page here and put its 1200x630 share image into public/images/og/. Update "modified" when the content changes.
export type PageInfo = { name: string; published: string; modified: string };

export const pages = {
  "/": { name: "Home", published: "2025-04-30T12:38:23+00:00", modified: "2026-11-27T07:58:26+00:00" },
  "/about-us/": { name: "About Us", published: "2025-05-02T12:29:58+00:00", modified: "2026-09-22T06:47:42+00:00" },
  "/cyber-strategy/": { name: "Cyber Strategy", published: "2025-05-02T13:54:37+00:00", modified: "2026-09-22T06:49:19+00:00" },
  "/tekcel-digital/": { name: "Tekcel Digital", published: "2025-05-03T12:56:34+00:00", modified: "2026-09-22T06:50:58+00:00" },
  "/erp-solutions-consulting/": { name: "ERP Solutions & Consulting", published: "2025-05-08T12:19:05+00:00", modified: "2026-09-22T06:54:30+00:00" },
  "/ai-data-analytics/": { name: "AI & Data Analytics", published: "2026-09-21T18:24:47+00:00", modified: "2026-09-21T18:39:37+00:00" },
  "/tekcel-professional/": { name: "Tekcel Professional", published: "2025-05-03T12:53:19+00:00", modified: "2026-11-27T09:30:15+00:00" },
  "/staff-augmentation/": { name: "Staff Augmentation", published: "2025-05-02T11:27:20+00:00", modified: "2026-09-22T06:46:26+00:00" },
  "/healthcare-staffing/": { name: "Healthcare Staffing", published: "2026-09-21T12:39:22+00:00", modified: "2026-09-28T19:51:18+00:00" },
  "/other-industries-served/": { name: "Other Industries Served", published: "2026-09-21T18:27:00+00:00", modified: "2026-09-21T18:27:00+00:00" },
  "/careers/": { name: "Careers", published: "2025-05-09T08:59:29+00:00", modified: "2026-10-26T10:13:19+00:00" },
  "/healthcare-jobs/": { name: "Healthcare Jobs", published: "2026-09-21T14:12:24+00:00", modified: "2026-10-26T09:04:40+00:00" },
  "/request-talent/": { name: "Request Talent", published: "2026-09-21T12:39:07+00:00", modified: "2026-10-31T05:42:47+00:00" },
  "/contact-us/": { name: "Contact Us", published: "2025-05-09T08:14:51+00:00", modified: "2026-11-16T06:56:39+00:00" },
  "/recruitment-fraud-alert/": { name: "Recruitment Fraud Alert", published: "2026-09-21T14:10:53+00:00", modified: "2026-09-22T07:23:17+00:00" },
  "/privacy-policy/": { name: "Privacy Policy", published: "2026-11-16T06:54:25+00:00", modified: "2026-11-16T07:01:05+00:00" },
  "/java-developer/": { name: "Software Developer", published: "2025-06-04T06:27:01+00:00", modified: "2026-10-22T10:31:11+00:00" },
  "/ui-ux-designer/": { name: "UI / UX Designer", published: "2025-09-05T13:52:26+00:00", modified: "2025-09-05T13:52:26+00:00" },
} satisfies Record<string, PageInfo>;

export type PagePath = keyof typeof pages;

export const shareImage = (path: PagePath) => `/images/og/${path === "/" ? "home" : path.slice(1, -1)}.jpg`;
